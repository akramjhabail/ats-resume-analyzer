import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Loader from '../components/common/Loader';
import ScoreCard from '../components/results/ScoreCard';
import Mistakes from '../components/results/Mistakes';
import Suggestions from '../components/results/Suggestions';
import KeywordGap from '../components/results/KeywordGap';
import AdBanner from '../components/ads/AdBanner';
import AdInfeed from '../components/ads/AdInfeed';
import { analyzeResume } from '../utils/api';

function Analyze() {
  const location = useLocation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Check if file was passed from upload
    if (!location.state?.file) {
      navigate('/');
      return;
    }

    // Analyze the resume
    const performAnalysis = async () => {
      try {
        setLoading(true);
        const file = location.state.file;
        
        // Call backend API
        const analysisResults = await analyzeResume(file);
        setResults(analysisResults);
        setLoading(false);
      } catch (err) {
        console.error('Analysis error:', err);
        setError(err.message || 'Failed to analyze resume. Please try again.');
        setLoading(false);
      }
    };

    performAnalysis();
  }, [location.state, navigate]);

  const handleReanalyze = () => {
    navigate('/');
  };

  if (loading) {
    return (
      <div className="container" style={{ padding: '3rem 0' }}>
        <Loader message="Analyzing your resume..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container" style={{ padding: '3rem 0', textAlign: 'center' }}>
        <div style={{
          background: '#fee2e2',
          border: '2px solid #ef4444',
          borderRadius: '12px',
          padding: '2rem',
          maxWidth: '600px',
          margin: '0 auto'
        }}>
          <h2 style={{ color: '#dc2626', marginBottom: '1rem' }}>Analysis Failed</h2>
          <p style={{ color: '#991b1b', marginBottom: '2rem' }}>{error}</p>
          <button onClick={handleReanalyze} className="btn btn-primary">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!results) {
    return null;
  }

  return (
    <div>
      {/* Ad Banner - Top */}
      <AdBanner slot="results-top" />

      <div className="container" style={{ padding: '3rem 0' }}>
        {/* Score Card */}
        <ScoreCard 
          score={results.score}
          verdict={results.verdict}
          breakdown={results.breakdown}
        />

        {/* Ad - After Score */}
        <AdInfeed slot="results-infeed-1" />

        {/* Mistakes Section */}
        <Mistakes mistakes={results.mistakes} />

        {/* Keyword Gap Analysis */}
        {results.keywordGap && (
          <KeywordGap 
            missingKeywords={results.keywordGap.missing}
            matchedKeywords={results.keywordGap.matched}
            matchPercentage={results.keywordGap.percentage}
          />
        )}

        {/* Ad - Mid Content */}
        <AdInfeed slot="results-infeed-2" />

        {/* Suggestions Section */}
        <Suggestions suggestions={results.suggestions} />

        {/* Next Steps */}
        <div style={{
          background: 'white',
          padding: '2rem',
          borderRadius: '12px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          marginTop: '2rem',
          textAlign: 'center'
        }}>
          <h2 style={{ fontSize: '1.75rem', marginBottom: '1rem' }}>What's Next?</h2>
          <p style={{ color: '#6b7280', marginBottom: '2rem', fontSize: '1.125rem' }}>
            {results.score >= 75 
              ? "Your resume is ATS-friendly! Consider making the suggested improvements for even better results."
              : results.score >= 50
              ? "Your resume needs improvement. Focus on the high-priority issues first."
              : "Your resume needs significant work. Start with the critical issues highlighted above."}
          </p>
          
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button onClick={handleReanalyze} className="btn btn-primary">
              Analyze Another Resume
            </button>
            <button 
              onClick={() => window.print()} 
              className="btn btn-secondary"
            >
              Print Results
            </button>
          </div>
        </div>

        {/* Ad Banner - Bottom */}
        <div style={{ marginTop: '3rem' }}>
          <AdBanner slot="results-bottom" />
        </div>
      </div>
    </div>
  );
}

export default Analyze;