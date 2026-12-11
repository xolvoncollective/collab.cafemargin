import { useState, useEffect, useRef } from 'react';
import './SimplePDFViewer.css';
import * as pdfjsLib from 'pdfjs-dist';

// Configure PDF.js worker globally
pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';

const SimplePDFViewer = ({ onLastPageReached }) => {
  const [pdf, setPdf] = useState(null);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [scale, setScale] = useState(1.0);
  const [renderedPages, setRenderedPages] = useState(new Set());
  const containerRef = useRef(null);
  const canvasRefs = useRef({});
  const observerRef = useRef(null);
  const lastPageNotifiedRef = useRef(false);

  // Load PDF document
  useEffect(() => {
    const loadPDF = async () => {
      try {
        setLoading(true);
        setError(null);
        const loadingTask = pdfjsLib.getDocument({ 
          url: '/cafemargin.pdf',
          cMapUrl: 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.0.379/cmaps/',
          cMapPacked: true
        });
        const pdfDoc = await loadingTask.promise;
        setPdf(pdfDoc);
        setTotalPages(pdfDoc.numPages);
        setLoading(false);
      } catch (err) {
        console.error('Error loading PDF:', err);
        setError('Gagal memuat PDF. Silakan refresh halaman.');
        setLoading(false);
      }
    };

    loadPDF();
  }, []);

  // Calculate optimal scale for container width
  const calculateScale = () => {
    if (!containerRef.current) return 1.0;
    const containerWidth = containerRef.current.clientWidth;
    const isMobile = window.innerWidth < 768;
    
    if (isMobile) {
      return (containerWidth - 32) / 612; // PDF standard width is 612pt
    } else {
      return Math.min(1.5, containerWidth / 612);
    }
  };

  // Render a single page
  const renderPage = async (pageNum) => {
    if (!pdf || renderedPages.has(pageNum)) return;
    
    try {
      const page = await pdf.getPage(pageNum);
      const canvas = canvasRefs.current[pageNum];
      if (!canvas) return;

      const context = canvas.getContext('2d', { alpha: false });
      const viewport = page.getViewport({ scale, rotation: 180 });
      
      canvas.width = viewport.width;
      canvas.height = viewport.height;

      await page.render({
        canvasContext: context,
        viewport: viewport,
      }).promise;

      setRenderedPages(prev => new Set([...prev, pageNum]));
    } catch (err) {
      console.error(`Error rendering page ${pageNum}:`, err);
    }
  };

  // Setup intersection observer for lazy loading
  useEffect(() => {
    if (!pdf || totalPages === 0) return;

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const pageNum = parseInt(entry.target.dataset.page);
            renderPage(pageNum);
            
            // Notify when last page is viewed
            if (pageNum === totalPages && !lastPageNotifiedRef.current) {
              lastPageNotifiedRef.current = true;
              if (onLastPageReached) {
                setTimeout(() => onLastPageReached(), 1000);
              }
            }
          }
        });
      },
      {
        root: containerRef.current,
        rootMargin: '100px',
        threshold: 0.1
      }
    );

    // Observe all page containers
    Object.values(canvasRefs.current).forEach(canvas => {
      if (canvas) observerRef.current.observe(canvas);
    });

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [pdf, totalPages, scale, onLastPageReached]);

  // Auto-calculate scale on window resize and initial load
  useEffect(() => {
    const updateScale = () => {
      const newScale = calculateScale();
      setScale(newScale);
      setRenderedPages(new Set()); // Re-render all pages with new scale
    };

    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  const zoomIn = () => {
    setScale(prev => {
      const newScale = Math.min(prev + 0.25, 3);
      setRenderedPages(new Set()); // Clear to re-render
      return newScale;
    });
  };

  const zoomOut = () => {
    setScale(prev => {
      const newScale = Math.max(prev - 0.25, 0.5);
      setRenderedPages(new Set()); // Clear to re-render
      return newScale;
    });
  };

  const resetZoom = () => {
    const newScale = calculateScale();
    setScale(newScale);
    setRenderedPages(new Set()); // Clear to re-render
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen().catch(err => {
        console.error('Fullscreen error:', err);
      });
    } else {
      document.exitFullscreen();
    }
  };

  // Listen to fullscreen changes
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  if (loading) {
    return (
      <div className="pdf-loading-overlay">
        <div className="loading-spinner"></div>
        <p>Memuat presentasi...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pdf-error">
        <p>{error}</p>
        <button onClick={() => window.location.reload()} className="retry-button">
          Coba Lagi
        </button>
      </div>
    );
  }

  return (
    <div className="simple-pdf-viewer">
      {/* Fixed controls at top */}
      <div className="pdf-controls">
        <div className="controls-left">
          <span className="page-counter">
            {totalPages} halaman
          </span>
        </div>

        <div className="zoom-controls">
          <button onClick={zoomOut} className="control-btn" aria-label="Perkecil" title="Zoom Out">
            −
          </button>
          <button onClick={resetZoom} className="control-btn reset" aria-label="Reset zoom" title="Reset Zoom">
            {Math.round(scale * 100)}%
          </button>
          <button onClick={zoomIn} className="control-btn" aria-label="Perbesar" title="Zoom In">
            +
          </button>
          <button onClick={toggleFullscreen} className="control-btn" aria-label="Layar penuh" title="Fullscreen">
            {isFullscreen ? '⛶' : '⛶'}
          </button>
        </div>
      </div>

      {/* Scrollable container with all pages */}
      <div className="pdf-scroll-container" ref={containerRef}>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map(pageNum => (
          <div key={pageNum} className="pdf-page-wrapper">
            <div className="page-number">Halaman {pageNum} / {totalPages}</div>
            <canvas
              ref={el => canvasRefs.current[pageNum] = el}
              data-page={pageNum}
              className="pdf-canvas"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default SimplePDFViewer;
