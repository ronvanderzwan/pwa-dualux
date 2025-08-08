// Dual-UX ModeSwitch module to handle display mode detection and PWA UX switching
// copyright © 2021, all rights reserved. Author: Ron J. van der Zwan Easywebapp Inc.

  // Global variable to track standalone status
  let is_standalone = false;

    // ModeSwitch module to handle display mode detection and UX switching
  const ModeSwitch = (() => {
    function getDisplayMode() {
        const isMediaStandalone = window.matchMedia('(display-mode: standalone)').matches;
        const isMediaFullscreen = window.matchMedia('(display-mode: fullscreen)').matches;
        const isMediaBrowser = window.matchMedia('(display-mode: browser)').matches;
        const isSafariStandalone = window.navigator.standalone === true;
        const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

        const isLikelyChromeStandalone =
            isMobile &&
            typeof window.navigator.standalone === 'undefined' &&
            !document.referrer &&
            Math.abs(window.innerHeight - screen.height) <= 1 &&
            window.innerWidth === screen.width;

        if (isMediaStandalone || isSafariStandalone || isLikelyChromeStandalone) return 'standalone';
        if (isMediaFullscreen) return 'fullscreen';
        if (isMediaBrowser) return 'browser';
  return 'browser';
}

    function init({ onModeChange, enableLogging = false } = {}) {
      const mode = getDisplayMode();
      localStorage.setItem('app-mode', mode);

      if (enableLogging) {
        console.log('DUAL-UX Mode Detected:', {
          mode,
          userAgent: navigator.userAgent,
          screenHeight: screen.height,
          innerHeight: window.innerHeight,
          referrer: document.referrer
        });
      }

      if (typeof onModeChange === 'function') {
        onModeChange(mode);
      }

      // Listen for display-mode changes
      const mqs = [
        window.matchMedia('(display-mode: standalone)'),
        window.matchMedia('(display-mode: fullscreen)'),
        window.matchMedia('(display-mode: browser)')
      ];
      mqs.forEach(mq =>
        mq.addEventListener('change', () => {
          const updatedMode = getDisplayMode();
          localStorage.setItem('app-mode', updatedMode);
          if (enableLogging) {
            console.log('Updated Mode:', updatedMode);
          }
          if (typeof onModeChange === 'function') {
            onModeChange(updatedMode);
          }
        })
      );
    }

    return {
      getDisplayMode,
      init
    };
  })();

  ModeSwitch.init({
    enableLogging: true,
    onModeChange: (mode) => {
      // All content sections
      const browserUX = document.getElementById('web-ux');
      const appUX = document.getElementById('app-ux');

      // Hide all by default
      if (browserUX) browserUX.style.display = 'none';
      if (appUX) appUX.style.display = 'none';

      // Show appropriate block based on mode
      if (mode === 'standalone') {
        is_standalone = true;
        if (appUX) appUX.style.display = 'block';

      } else if (mode === 'fullscreen' && is_standalone === false) {
        // Fullscreen in browser → use browser UX block
        if (browserUX) browserUX.style.display = 'block';

      } else if (mode === 'fullscreen') {
        // Installed app running fullscreen → use app UX block
        if (appUX) appUX.style.display = 'block';

      } else if (mode === 'browser') {
        is_standalone = false;
        if (browserUX) browserUX.style.display = 'block';
      }

      console.log('is_standalone:', is_standalone);
    }
  });
