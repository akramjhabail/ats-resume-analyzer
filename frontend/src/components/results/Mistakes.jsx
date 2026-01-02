import React from 'react';
import { AlertCircle, AlertTriangle, Info } from 'lucide-react';

function Mistakes({ mistakes }) {
  if (!mistakes || mistakes.length === 0) {
    return null;
  }

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'high':
        return <AlertCircle size={24} color="#ef4444" />;
      case 'medium':
        return <AlertTriangle size={24} color="#f59e0b" />;
      default:
        return <Info size={24} color="#6b7280" />;
    }
  };

  const getSeverityLabel = (severity) => {
    switch (severity) {
      case 'high':
        return 'High Priority';
      case 'medium':
        return 'Medium Priority';
      default:
        return 'Low Priority';
    }
  };

  // Group mistakes by severity
  const groupedMistakes = {
    high: mistakes.filter(m => m.severity === 'high'),
    medium: mistakes.filter(m => m.severity === 'medium'),
    low: mistakes.filter(m => m.severity === 'low')
  };

  return (
    <div style={{
      background: 'white',
      padding: '2rem',
      borderRadius: '12px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      marginTop: '2rem'
    }}>
      <h2 style={{ fontSize: '1.75rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <AlertCircle size={28} color="#ef4444" />
        Issues Found ({mistakes.length})
      </h2>

      {['high', 'medium', 'low'].map(severity => {
        const items = groupedMistakes[severity];
        if (items.length === 0) return null;

        return (
          <div key={severity} style={{ marginBottom: '2rem' }}>
            <h3 style={{ 
              fontSize: '1.25rem', 
              marginBottom: '1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              {getSeverityIcon(severity)}
              {getSeverityLabel(severity)}
            </h3>

            <ul className="mistake-list">
              {items.map((mistake, index) => (
                <li key={index} className="mistake-item">
                  <strong>{mistake.title || 'Issue'}</strong>
                  <p style={{ marginTop: '0.5rem', color: '#374151' }}>
                    {mistake.description}
                  </p>
                  {mistake.impact && (
                    <p style={{ 
                      marginTop: '0.5rem', 
                      fontSize: '0.875rem', 
                      color: '#6b7280',
                      fontStyle: 'italic'
                    }}>
                      Impact: {mistake.impact}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

export default Mistakes;