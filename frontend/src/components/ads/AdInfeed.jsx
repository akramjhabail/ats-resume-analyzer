import React, { useEffect } from 'react';

function AdInfeed({ slot = 'infeed' }) {
  useEffect(() => {
    try {
      if (window.adsbygoogle) {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      }
    } catch (err) {
      console.error('AdSense error:', err);
    }
  }, []);

  return (
    <div className="ad-container" style={{ margin: '3rem 0' }}>
      <div className="ad-label">Sponsored Content</div>
      {/* Placeholder for now */}
      <div style={{
        background: '#f9fafb',
        border: '1px solid #e5e7eb',
        padding: '2rem',
        textAlign: 'center',
        borderRadius: '8px',
        color: '#9ca3af'
      }}>
        <p style={{ fontSize: '0.875rem' }}>Native Ad Space</p>
        <p style={{ fontSize: '0.75rem', marginTop: '0.5rem' }}>
          (In-feed ad unit - activates after AdSense approval)
        </p>
      </div>
      {/*
      Actual AdSense In-feed ad (uncomment after approval):
      <ins className="adsbygoogle"
           style={{ display: 'block' }}
           data-ad-format="fluid"
           data-ad-layout-key="-your-layout-key"
           data-ad-client={process.env.REACT_APP_ADSENSE_CLIENT}
           data-ad-slot={slot}></ins>
      */}
    </div>
  );
}

export default AdInfeed;