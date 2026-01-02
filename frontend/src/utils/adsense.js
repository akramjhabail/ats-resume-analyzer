/**
 * Initialize Google AdSense
 * Call this in your main App component
 */
export const initializeAdSense = () => {
  const adsenseClientId = process.env.REACT_APP_ADSENSE_CLIENT;
  
  if (!adsenseClientId) {
    console.warn('AdSense client ID not configured');
    return;
  }

  // Check if AdSense script already loaded
  if (document.querySelector('script[src*="adsbygoogle.js"]')) {
    return;
  }

  // Create and inject AdSense script
  const script = document.createElement('script');
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClientId}`;
  script.async = true;
  script.crossOrigin = 'anonymous';
  
  script.onerror = () => {
    console.error('Failed to load AdSense script');
  };

  document.head.appendChild(script);
};

/**
 * Load ads on page
 * Call this after route changes or new content loads
 */
export const loadAds = () => {
  try {
    if (window.adsbygoogle && window.adsbygoogle.loaded) {
      // Push ads to display
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    }
  } catch (err) {
    console.error('AdSense error:', err);
  }
};

/**
 * Initialize Google Analytics (optional)
 */
export const initializeAnalytics = () => {
  const gaId = process.env.REACT_APP_GA_ID;
  
  if (!gaId) {
    return;
  }

  // Check if GA script already loaded
  if (document.querySelector('script[src*="googletagmanager"]')) {
    return;
  }

  // Create GA script
  const script = document.createElement('script');
  script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
  script.async = true;
  document.head.appendChild(script);

  // Initialize dataLayer
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  gtag('js', new Date());
  gtag('config', gaId);
};

/**
 * Track page view (for analytics)
 */
export const trackPageView = (path) => {
  if (window.gtag) {
    window.gtag('config', process.env.REACT_APP_GA_ID, {
      page_path: path,
    });
  }
};

export default {
  initializeAdSense,
  loadAds,
  initializeAnalytics,
  trackPageView,
};