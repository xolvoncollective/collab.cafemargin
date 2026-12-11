import { useState } from 'react';
import SimplePDFViewer from './SimplePDFViewer';
import CallToAction from './CallToAction';
import './App.css';

function App() {
  const [showCTA, setShowCTA] = useState(false);

  return (
    <div className="app">
      <SimplePDFViewer onLastPageReached={() => setShowCTA(true)} />
      {showCTA && <CallToAction />}
    </div>
  );
}

export default App;
