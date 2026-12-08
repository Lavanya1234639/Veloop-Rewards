import React from 'react';
import ReactDOM from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap-reboot.min.css';
import './styles/variables.css';
import App from './App.jsx';

// Remove any edge-injected "Powered by Netlify" floating badge/drawer so bottom nav is never obscured
if (typeof window !== 'undefined' && typeof MutationObserver !== 'undefined') {
  const removeNetlifyOverlay = () => {
    const candidates = document.querySelectorAll(
      '[data-netlify-badge], #netlify-badge, .netlify-badge, #__netlify-drawer, [id*="netlify-drawer"], [class*="netlify-drawer"], iframe[src*="netlify"]'
    );
    candidates.forEach((el) => {
      if (!document.getElementById('root')?.contains(el)) el.remove();
    });

    document.querySelectorAll('body > div, body > aside, body > a').forEach((el) => {
      if (el.id === 'root') return;
      const text = (el.textContent || '').toLowerCase();
      if (!text.includes('powered by netlify')) return;
      const style = window.getComputedStyle(el);
      if (style.position === 'fixed') {
        el.remove();
      }
    });
  };

  removeNetlifyOverlay();
  const observer = new MutationObserver(removeNetlifyOverlay);
  observer.observe(document.documentElement, { childList: true, subtree: true });
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
