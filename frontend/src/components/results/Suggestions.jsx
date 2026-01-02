import React from 'react';
import { CheckCircle, Lightbulb } from 'lucide-react';

function Suggestions({ suggestions }) {
  if (!suggestions || suggestions.length === 0) {
    return null;
  }

  return (
    <div style={{
      background: 'white',
      padding: '2rem',
      borderRadius: '12px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      marginTop: '2rem'
    }}>
      <h2 style={{ 
        fontSize: '1.75rem', 
        marginBottom: '1.5rem',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem'
      }}>
        <Lightbulb size={28} color="#10b981" />
        How to Improve ({suggestions.length})
      </h2>

      <ul className="suggestion-list">
        {suggestions.map((suggestion, index) => (
          <li key={index} className="suggestion-item">
            <div style={{ display: 'flex', alignItems: 'start', gap: '0.75rem' }}>
              <CheckCircle size={24} color="#10b981" style={{ flexShrink: 0, marginTop: '0.25rem' }} />
              <div>
                <strong>{suggestion.title || `Suggestion ${index + 1}`}</strong>
                <p style={{ marginTop: '0.5rem', color: '#374151' }}>
                  {suggestion.description}
                </p>
                {suggestion.example && (
                  <div style={{
                    background: '#f3f4f6',
                    padding: '0.75rem',
                    borderRadius: '6px',
                    marginTop: '0.75rem',
                    fontSize: '0.875rem',
                    fontFamily: 'monospace'
                  }}>
                    <strong style={{ color: '#374151' }}>Example:</strong>
                    <p style={{ marginTop: '0.25rem', color: '#6b7280' }}>
                      {suggestion.example}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div style={{
        background: '#e0f2fe',
        padding: '1.5rem',
        borderRadius: '8px',
        marginTop: '2rem',
        borderLeft: '4px solid #0284c7'
      }}>
        <p style={{ color: '#0c4a6e', lineHeight: '1.6' }}>
          <strong>Pro Tip:</strong> Focus on fixing high-priority issues first. They have the biggest 
          impact on your ATS score. After making changes, upload your resume again to see your improved score!
        </p>
      </div>
    </div>
  );
}

export default Suggestions;