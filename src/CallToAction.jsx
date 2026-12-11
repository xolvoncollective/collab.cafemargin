import './CallToAction.css';

const CallToAction = () => {
  return (
    <section className="cta-section">
      <div className="cta-container">
        <h2>Ingin mengenal CafeMargin lebih jauh?</h2>
        <p>
          Jelajahi layanan, informasi, dan solusi CafeMargin 
          melalui website resmi kami.
        </p>
        <a 
          href="https://cafemargin.id" 
          target="_blank" 
          rel="noopener noreferrer"
          className="cta-button"
        >
          Lihat Website CafeMargin
        </a>
      </div>
    </section>
  );
};

export default CallToAction;
