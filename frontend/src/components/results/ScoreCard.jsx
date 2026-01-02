import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

function ScoreCard({ score, verdict, breakdown }) {
  // Determine score color and icon
  const getScoreClass = () => {
    if (score >= 75) return 'score-green';
    if (score >= 50) return 'score-yellow';
    return 'score-red';
  };

  const getScoreIcon = () => {
    if (score >= 75) return <TrendingUp size={40} />;
    if (score >= 50) return <Minus size={40} />;
    return <TrendingDown size={40} />;
  };

  const getScoreLabel = () => {
    if (score >= 75) return 'ATS-Friendly';
    if (score >= 50) return 'Needs Improvement';
    return 'High Rejection Risk';
  };

  return (
    <div className="score-card">
      <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Your ATS Score</h1>
      
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
        <div className={getScoreClass()}>
          {getScoreIcon()}
        </div>
        <div className={`score-display ${getScoreClass()}`}>
          {score}/100
        </div>
      </div>

      <h2 style={{ 
        fontSize: '1.5rem', 
        marginTop: '1rem',
        color: score >= 75 ? '#10b981' : score >= 50 ? '#f59e0b' : '#ef4444'
      }}>
        {getScoreLabel()}
      </h2>

      <p style={{ 
        fontSize: '1.125rem', 
        color: '#6b7280', 
        marginTop: '1rem',
        maxWidth: '600px',
        margin: '1rem auto'
      }}>
        {verdict}
      </p>

      {/* Score Breakdown */}
      {breakdown && (
        <div style={{ marginTop: '2rem', textAlign: 'left', maxWidth: '600px', margin: '2rem auto' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', textAlign: 'center' }}>
            Score Breakdown
          </h3>
          
          {Object.entries(breakdown).map(([category, data]) => (
            <div key={category} style={{ marginBottom: '1rem' }}>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                marginBottom: '0.5rem' 
              }}>
                <span style={{ fontWeight: '500', textTransform: 'capitalize' }}>
                  {category.replace(/([A-Z])/g, ' $1').trim()}
                </span>
                <span style={{ 
                  fontWeight: '600',
                  color: data.score >= 75 ? '#10b981' : data.score >= 50 ? '#f59e0b' : '#ef4444'
                }}>
                  {data.score}%
                </span>
              </div>
              <div style={{
                background: '#e5e7eb',
                borderRadius: '8px',
                height: '10px',
                overflow: 'hidden'
              }}>
                <div style={{
                  background: data.score >= 75 ? '#10b981' : data.score >= 50 ? '#f59e0b' : '#ef4444',
                  height: '100%',
                  width: `${data.score}%`,
                  transition: 'width 0.5s ease'
                }}></div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ScoreCard;