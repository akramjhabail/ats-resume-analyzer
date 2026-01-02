import React, { useState } from 'react';
import { Briefcase, ChevronDown, ChevronUp } from 'lucide-react';

function JDInput({ onJDSubmit }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [jdText, setJdText] = useState('');

  const handleSubmit = () => {
    if (jdText.trim()) {
      onJDSubmit(jdText);
    }
  };

  return (
    <div style={{
      background: 'white',
      padding: '1.5rem',
      borderRadius: '12px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
      margin: '2rem 0'
    }}>
      <div
        onClick={() => setIsExpanded(!isExpanded)}
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          cursor: 'pointer'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Briefcase size={24} color="#2563eb" />
          <div>
            <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '0.25rem' }}>
              Add Job Description (Optional)
            </h3>
            <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>
              Get better keyword matching by comparing with the job posting
            </p>
          </div>
        </div>
        {isExpanded ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
      </div>

      {isExpanded && (
        <div style={{ marginTop: '1.5rem' }}>
          <textarea
            value={jdText}
            onChange={(e) => setJdText(e.target.value)}
            placeholder="Paste the job description here to get specific keyword recommendations..."
            style={{
              width: '100%',
              minHeight: '200px',
              padding: '1rem',
              border: '2px solid #e5e7eb',
              borderRadius: '8px',
              fontSize: '1rem',
              fontFamily: 'inherit',
              resize: 'vertical'
            }}
          />
          {jdText.trim() && (
            <button
              onClick={handleSubmit}
              className="btn btn-secondary"
              style={{ marginTop: '1rem' }}
            >
              Compare with Job Description
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default JDInput;