
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';

// Placeholder Pages
const PlaceholderPage = ({ title }: { title: string }) => (
  <div style={{ paddingTop: '150px', minHeight: '60vh', textAlign: 'center' }}>
    <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }} className="text-gradient">{title}</h1>
    <p style={{ color: 'var(--text-secondary)' }}>This page is under construction. It will feature premium {title.toLowerCase()} content tailored for enterprise clients.</p>
  </div>
);

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/solutions" element={<PlaceholderPage title="Solutions" />} />
          <Route path="/industries" element={<PlaceholderPage title="Industries" />} />
          <Route path="/insights" element={<PlaceholderPage title="Insights" />} />
          <Route path="/about" element={<PlaceholderPage title="About Us" />} />
          <Route path="/contact" element={<PlaceholderPage title="Contact Us" />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
