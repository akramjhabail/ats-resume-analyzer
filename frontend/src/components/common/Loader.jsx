import React from 'react';

function Loader({ message = "Analyzing your resume..." }) {
  return (
    <div style={{ textAlign: 'center', padding: '3rem 0' }}>
      <div className="loader"></div>
      <p style={{ marginTop: '1rem', color: '#6b7280', fontSize: '1.125rem' }}>
        {message}
      </p>
      <p style={{ marginTop: '0.5rem', color: '#9ca3af', fontSize: '0.875rem' }}>
        This may take 10-15 seconds
      </p>
    </div>
  );
}

export default Loader;