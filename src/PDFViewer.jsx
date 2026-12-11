import { useEffect, useRef, useState, useCallback } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import './PDFViewer.css';

// Configure PDF.js worker - use local worker for reliability
pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';

const PDFViewer = () => {
  const containerRef = useRef(null);
  const [pdf, setPdf] = useState(null);
  const [numPages, setNumPages] = useState(0);
  const [scale, setScale] = useState(1.0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [renderedPages, setRenderedPages] = useState(new Set());
  const renderTasksRef = useRef(new Map());
  const pageCanvasRefs = useRef(new Map());

  // Load PDF
  useEffect(() => {
    const loadPDF = async () => {
      try {
        setLoading(true);
        const loadingTask = pdfjsLib.getDocument('/cafemargin.pdf');
        const pdfDoc = await loadingTask.promise;
        setPdf(pdfDoc);
        setNumPages(pdfDoc.numPages);
        setLoading(false);
      } catch (err) {
        console.error('Error loading PDF:', err);
        setError('Gagal memuat PDF. Silakan coba lagi.');
        setLoading(false);
      }
    };

    loadPDF();
  }, []);

  // Calculate optimal scale based on viewport width
  const calculateFitToWidthScale = useCallback(() => {
    if (!pdf || !containerRef.current) return 1.0;
    
    const containerWidth = containerRef.current.offsetWidth;
    const maxWidth = Math.min(containerWidth * 0.95, 1200); // Max 1200px or 95% of container
    
    // Get first page to calculate original width
    pdf.getPage(1).then(page => {
      const viewport = page.getViewport({ scale: 1.0 });
      const newScale = maxWidth / viewport.width;
      setScale(newScale);
    });
  }, [pdf]);

  // Render a single page
  const renderPage = useCallback(async (pageNum) => {
    if (!pdf || renderedPages.has(pageNum)) return;
    
    try {
      // Cancel previous render task if exists
      if (renderTasksRef.current.has(pageNum)) {
        renderTasksRef.current.get(pageNum).cancel();
      }

      const page = await pdf.getPage(pageNum);
      const canvas = pageCanvasRefs.current.get(pageNum);
      
      if (!canvas) return;

      const context = canvas.getContext('2d');
      const devicePixelRatio = Math.min(window.devicePixelRatio || 1, 2); // Limit to 2x for performance
      const viewport = page.getViewport({ scale: scale * devicePixelRatio });

      canvas.width = viewport.width;
      canvas.height = viewport.height;
      canvas.style.width = `${viewport.width / devicePixelRatio}px`;
      canvas.style.height = `${viewport.height / devicePixelRatio}px`;

      const renderContext = {
        canvasContext: context,
        viewport: viewport
      };

      const renderTask = page.render(renderContext);
      renderTasksRef.current.set(pageNum, renderTask);

      await renderTask.promise;
      
      setRenderedPages(prev => new Set([...prev, pageNum]));
      renderTasksRef.current.delete(pageNum);
    } catch (err) {
      if (err.name !== 'RenderingCancelledException') {
        console.error(`Error rendering page ${pageNum}:`, err);
      }
      renderTasksRef.current.delete(pageNum);
    }
  }, [pdf, scale, renderedPages]);

  // Re-render all visible pages when scale changes
  useEffect(() => {
    if (!pdf) return;
    
    // Clear rendered pages to force re-render
    setRenderedPages(new Set());
    
    // Cancel all ongoing render tasks
    renderTasksRef.current.forEach(task => task.cancel());
    renderTasksRef.current.clear();
    
    // Render visible pages
    const startPage = Math.max(1, currentPage - 2);
    const endPage = Math.min(numPages, currentPage + 2);
    
    for (let i = startPage; i <= endPage; i++) {
      renderPage(i);
    }
  }, [scale, pdf, numPages, currentPage, renderPage]);

  // Intersection Observer for lazy loading
  useEffect(() => {
    if (!pdf || numPages === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const pageNum = parseInt(entry.target.dataset.pageNum);
            renderPage(pageNum);
          }
        });
      },
      {
        root: null,
        rootMargin: '500px', // Start loading 500px before page is visible
        threshold: 0.01
      }
    );

    pageCanvasRefs.current.forEach((canvas) => {
      if (canvas) observer.observe(canvas);
    });

    return () => observer.disconnect();
  }, [pdf, numPages, renderPage]);

  // Track current page on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const pageHeight = window.innerHeight;
      const estimatedPage = Math.min(
        numPages,
        Math.max(1, Math.floor(scrollTop / (pageHeight * 0.8)) + 1)
      );
      setCurrentPage(estimatedPage);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [numPages]);

  // Zoom controls
  const zoomIn = () => {
    setScale(prev => Math.min(prev + 0.25, 3.0));
  };

  const zoomOut = () => {
    setScale(prev => Math.max(prev - 0.25, 0.5));
  };

  const fitToWidth = () => {
    calculateFitToWidthScale();
  };

  // Initial fit to width
  useEffect(() => {
    if (pdf) {
      calculateFitToWidthScale();
    }
  }, [pdf, calculateFitToWidthScale]);

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      if (scale === 1.0) {
        calculateFitToWidthScale();
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [scale, calculateFitToWidthScale]);

  if (loading) {
    return (
      <div className="pdf-loading">
        <div className="loading-spinner"></div>
        <p>Memuat presentasi...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pdf-error">
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>Coba Lagi</button>
      </div>
    );
  }

  return (
    <div className="pdf-viewer-wrapper">
      <div className="pdf-toolbar">
        <button onClick={zoomOut} title="Zoom Out" aria-label="Zoom out">
          <span>−</span>
        </button>
        <button onClick={zoomIn} title="Zoom In" aria-label="Zoom in">
          <span>+</span>
        </button>
        <button onClick={fitToWidth} title="Fit to Width" aria-label="Fit to width">
          <span>⇔</span>
        </button>
        <div className="zoom-info">
          {Math.round(scale * 100)}%
        </div>
        <div className="page-info">
          Halaman {currentPage} / {numPages}
        </div>
      </div>

      <div className="pdf-container" ref={containerRef}>
        {Array.from({ length: numPages }, (_, i) => i + 1).map((pageNum) => (
          <div key={pageNum} className="pdf-page-wrapper">
            <canvas
              ref={(el) => {
                if (el) pageCanvasRefs.current.set(pageNum, el);
              }}
              data-page-num={pageNum}
              className="pdf-page-canvas"
            />
            {!renderedPages.has(pageNum) && (
              <div className="page-placeholder">
                <div className="placeholder-spinner"></div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default PDFViewer;
