import { useState, useEffect, useRef } from 'react';
import './SimplePDFViewer.css';

const SimplePDFViewer = ({ onLastPageReached }) => {
  const [pdf, setPdf] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [scale, setScale] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [pdfjsLib, setPdfjsLib] = useState(null);
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const renderTaskRef = useRef(null);
  const lastPageNotifiedRef = useRef(false);

  // Dynamically import PDF.js for code splitting
  useEffect(() => {
    const loadPDFJS = async () => {
      try {
        const pdfjs = await import('pdfjs-dist');
        // Configure PDF.js worker - use local worker file
        pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';
        setPdfjsLib(pdfjs);
      } catch (err) {
        console.error('Error loading PDF.js library:', err);
        setError('Gagal memuat library PDF. Silakan refresh halaman.');
        setLoading(false);
      }
    };
    loadPDFJS();
  }, []);

  // Load PDF document
  useEffect(() => {
    if (!pdfjsLib) return;

    const loadPDF = async () => {
      try {
        setLoading(true);
        setError(null);
        const loadingTask = pdfjsLib.getDocument('/cafemargin.pdf');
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
  }, [pdfjsLib]);

  // Notify parent when user reaches last page
  useEffect(() => {
    if (currentPage === totalPages && totalPages > 0 && !lastPageNotifiedRef.current) {
      lastPageNotifiedRef.current = true;
      if (onLastPageReached) {
        // Delay to ensure user has viewed the page
        setTimeout(() => {
          onLastPageReached();
        }, 1000);
      }
    }
  }, [currentPage, totalPages, onLastPageReached]);

  // Calculate optimal scale for mobile
  const calculateScale = () => {
    if (!containerRef.current) return 1;
    const containerWidth = containerRef.current.clientWidth;
    const isMobile = window.innerWidth < 768;
    
    if (isMobile) {
      // For mobile portrait, fit to width with some padding
      return (containerWidth - 32) / 612; // PDF standard width is 612pt
    } else {
      // For desktop/landscape, allow larger scale
      return Math.min(1.5, containerWidth / 612);
    }
  };

  // Render current page
  useEffect(() => {
    if (!pdf || !canvasRef.current) return;

    const renderPage = async () => {
      try {
        // Cancel previous render task if exists
        if (renderTaskRef.current) {
          renderTaskRef.current.cancel();
        }

        const page = await pdf.getPage(currentPage);
        const canvas = canvasRef.current;
        const context = canvas.getContext('2d', { alpha: false });

        const viewport = page.getViewport({ scale });
        
        // Set canvas dimensions using requestAnimationFrame for smooth rendering
        requestAnimationFrame(() => {
          canvas.width = viewport.width;
          canvas.height = viewport.height;
        });

        const renderContext = {
          canvasContext: context,
          viewport: viewport,
        };

        renderTaskRef.current = page.render(renderContext);
        await renderTaskRef.current.promise;
        renderTaskRef.current = null;
      } catch (err) {
        if (err.name === 'RenderingCancelledException') {
          // Ignore cancellation errors
          return;
        }
        console.error('Error rendering page:', err);
      }
    };

    renderPage();
  }, [pdf, currentPage, scale]);

  // Auto-calculate scale on window resize and initial load
  useEffect(() => {
    const updateScale = () => {
      const newScale = calculateScale();
      setScale(newScale);
    };

    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  // Touch swipe handling for mobile
  useEffect(() => {
    if (!containerRef.current) return;

    let touchStartX = 0;
    let touchEndX = 0;

    const handleTouchStart = (e) => {
      touchStartX = e.changedTouches[0].screenX;
    };

    const handleTouchEnd = (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
    };

    const handleSwipe = () => {
      const swipeThreshold = 50;
      if (touchStartX - touchEndX > swipeThreshold) {
        // Swipe left - next page
        goToNextPage();
      } else if (touchEndX - touchStartX > swipeThreshold) {
        // Swipe right - previous page
        goToPreviousPage();
      }
    };

    const container = containerRef.current;
    container.addEventListener('touchstart', handleTouchStart);
    container.addEventListener('touchend', handleTouchEnd);

    return () => {
      container.removeEventListener('touchstart', handleTouchStart);
      container.removeEventListener('touchend', handleTouchEnd);
    };
  }, [currentPage, totalPages]);

  const goToPreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
      containerRef.current?.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
      containerRef.current?.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const zoomIn = () => {
    setScale(prevScale => Math.min(prevScale + 0.25, 3));
  };

  const zoomOut = () => {
    setScale(prevScale => Math.max(prevScale - 0.25, 0.5));
  };

  const resetZoom = () => {
    setScale(calculateScale());
  };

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

  const isLastPage = currentPage === totalPages;

  return (
    <div className="simple-pdf-viewer" ref={containerRef}>
      <div className="pdf-controls">
        <div className="page-controls">
          <button
            onClick={goToPreviousPage}
            disabled={currentPage === 1}
            className="control-btn"
            aria-label="Halaman sebelumnya"
          >
            ‹
          </button>
          <span className="page-indicator">
            {currentPage} / {totalPages}
          </span>
          <button
            onClick={goToNextPage}
            disabled={isLastPage}
            className="control-btn"
            aria-label="Halaman selanjutnya"
          >
            ›
          </button>
        </div>

        <div className="zoom-controls">
          <button onClick={zoomOut} className="control-btn" aria-label="Perkecil">
            −
          </button>
          <button onClick={resetZoom} className="control-btn reset" aria-label="Reset zoom">
            100%
          </button>
          <button onClick={zoomIn} className="control-btn" aria-label="Perbesar">
            +
          </button>
          <button onClick={toggleFullscreen} className="control-btn" aria-label="Layar penuh">
            ⛶
          </button>
        </div>
      </div>

      <div className="pdf-canvas-container">
        <canvas ref={canvasRef} className="pdf-canvas" />
      </div>

      {isLastPage && (
        <div className="end-of-presentation">
          <p>Anda telah mencapai akhir presentasi</p>
        </div>
      )}
    </div>
  );
};

export default SimplePDFViewer;
