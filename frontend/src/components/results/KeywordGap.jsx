import React from 'react';
import { Target, Check, X } from 'lucide-react';

function KeywordGap({ missingKeywords, matchedKeywords, matchPercentage }) {
  if (!missingKeywords && !matchedKeywords) {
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
        <Target size={28} color="#2563eb" />
        Keyword Analysis
      </h2>

      {/* Match Percentage */}
      {matchPercentage !== undefined && (
        <div style={{ marginBottom: '2rem' }}>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            marginBottom: '0.5rem' 
          }}>
            <span style={{ fontSize: '1.125rem', fontWeight: '600' }}>
              Keyword Match Score
            </span>
            <span style={{ 
              fontSize: '1.125rem',
              fontWeight: '700',
              color: matchPercentage >= 75 ? '#10b981' : matchPercentage >= 50 ? '#f59e0b' : '#ef4444'
            }}>
              {matchPercentage}%
            </span>
          </div>
          <div style={{
            background: '#e5e7eb',
            borderRadius: '8px',
            height: '12px',
            overflow: 'hidden'
          }}>
            <div style={{
              background: matchPercentage >= 75 ? '#10b981' : matchPercentage >= 50 ? '#f59e0b' : '#ef4444',
              height: '100%',
              width: `${matchPercentage}%`,
              transition: 'width 0.5s ease'
            }}></div>
          </div>
          <p style={{ marginTop: '0.5rem', color: '#6b7280', fontSize: '0.875rem' }}>
            {matchPercentage >= 75 
              ? "Excellent keyword coverage!"
              : matchPercentage >= 50
              ? "Good match, but room for improvement"
              : "Many important keywords are missing"}
          </p>
        </div>
      )}

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: '2rem' 
      }}>
        {/* Missing Keywords */}
        {missingKeywords && missingKeywords.length > 0 && (
          <div>
            <h3 style={{ 
              fontSize: '1.25rem', 
              marginBottom: '1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              color: '#ef4444'
            }}>
              <X size={24} />
              Missing Keywords ({missingKeywords.length})
            </h3>
            <div style={{ 
              background: '#fef2f2', 
              padding: '1rem', 
              borderRadius: '8px',
              border: '1px solid #fee2e2'
            }}>
              <p style={{ 
                color: '#7f1d1d', 
                marginBottom: '0.75rem',
                fontSize: '0.875rem'
              }}>
                Add these keywords to improve your match:
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {missingKeywords.map((keyword, index) => (
                  <span
                    key={index}
                    style={{
                      background: 'white',
                      padding: '0.5rem 0.75rem',
                      borderRadius: '6px',
                      fontSize: '0.875rem',
                      fontWeight: '500',
                      color: '#991b1b',
                      border: '1px solid #fecaca'
                    }}
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Matched Keywords */}
        {matchedKeywords && matchedKeywords.length > 0 && (
          <div>
            <h3 style={{ 
              fontSize: '1.25rem', 
              marginBottom: '1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              color: '#10b981'
            }}>
              <Check size={24} />
              Matched Keywords ({matchedKeywords.length})
            </h3>
            <div style={{ 
              background: '#f0fdf4', 
              padding: '1rem', 
              borderRadius: '8px',
              border: '1px solid #dcfce7'
            }}>
              <p style={{ 
                color: '#14532d', 
                marginBottom: '0.75rem',
                fontSize: '0.875rem'
              }}>
                Great! These keywords were found:
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {matchedKeywords.map((keyword, index) => (
                  <span
                    key={index}
                    style={{
                      background: 'white',
                      padding: '0.5rem 0.75rem',
                      borderRadius: '6px',
                      fontSize: '0.875rem',
                      fontWeight: '500',
                      color: '#15803d',
                      border: '1px solid #bbf7d0'
                    }}
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Tips */}
      <div style={{
        background: '#eff6ff',
        padding: '1.5rem',
        borderRadius: '8px',
        marginTop: '2rem',
        borderLeft: '4px solid #2563eb'
      }}>
        <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '0.5rem', color: '#1e40af' }}>
          How to Add Keywords Naturally:
        </h4>
        <ul style={{ color: '#1e3a8a', lineHeight: '1.8', paddingLeft: '1.5rem' }}>
          <li>Include them in your skills section</li>
          <li>Weave them into your job descriptions and achievements</li>
          <li>Use exact phrases from the job posting when relevant</li>
          <li>Don't keyword stuff - keep it natural and honest</li>
        </ul>
      </div>
    </div>
  );
}

export default KeywordGap;