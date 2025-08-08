// This script registers a service worker for a Progressive Web App (PWA)
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker
      .register('js/sw.js')
      .then(reg => console.log('✅ Service Worker registered:', reg.scope))
      .catch(err => console.error('❌ Service Worker registration failed:', err));
  }