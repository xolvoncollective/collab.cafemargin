import { useState } from 'react';
import './SimplePDFViewer.css';

const SimplePDFViewer = () => {
  const [loading, setLoading] = useState(true);

  return (
    <div className="simple-pdf-viewer">
      {loading && (
        <div className="pdf-loading-overlay">
          <div className="loading-spinner"></div>
          <p>Memuat PDF...</p>
        </div>
      )}
      <iframe
        src="/cafemargin.pdf"
        className="pdf-iframe"
        onLoad={() => setLoading(false)}
        title="CafeMargin Presentation"
      />
    </div>
  );
};

export default SimplePDFViewer;
