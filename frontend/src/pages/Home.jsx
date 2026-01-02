import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, CheckCircle, AlertCircle, Target, Zap } from 'lucide-react';
import FileUpload from '../components/upload/FileUpload';
import AdBanner from '../components/ads/AdBanner';

function Home() {
  const navigate = useNavigate();
  const [uploadedFile, setUploadedFile] = useState(null);

  const handleFileSelect = (file) => {
    setUploadedFile(file);
    // Navigate to analyze page with file data
    navigate('/analyze', { state: { file } });
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>Find Out Why ATS Keeps Rejecting You</h1>
          <p>Get brutally honest feedback on your resume in seconds. No fluff, just real advice.</p>
        </div>
      </section>

      {/* Ad Banner - Top */}
      <AdBanner slot="top-banner" />

      {/* Upload Section */}
      <section className="container" style={{ marginTop: '3rem' }}>
        <FileUpload onFileSelect={handleFileSelect} />
      </section>

      {/* Features Section */}
      <section className="container" style={{ margin: '4rem auto' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '3rem' }}>
          Why This Tool Is Different
        </h2>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
          gap: '2rem' 
        }}>
          <FeatureCard 
            icon={<AlertCircle size={40} color="#ef4444" />}
            title="Brutally Honest"
            description="No fake positivity. If your resume is bad, we'll tell you exactly why."
          />
          <FeatureCard 
            icon={<Target size={40} color="#2563eb" />}
            title="ATS-Focused"
            description="Built specifically to catch what Applicant Tracking Systems reject."
          />
          <FeatureCard 
            icon={<Zap size={40} color="#f59e0b" />}
            title="Instant Results"
            description="Get your score and detailed feedback in 10-15 seconds."
          />
          <FeatureCard 
            icon={<CheckCircle size={40} color="#10b981" />}
            title="Actionable Tips"
            description="Not just problems—get specific solutions you can implement now."
          />
        </div>
      </section>

      {/* Ad - Mid Content */}
      <AdBanner slot="mid-content" />

      {/* How It Works */}
      <section className="container" style={{ margin: '4rem auto' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '3rem' }}>
          How It Works
        </h2>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '2rem',
          textAlign: 'center'
        }}>
          <StepCard 
            number="1"
            title="Upload Resume"
            description="Paste text or upload PDF/DOCX file"
          />
          <StepCard 
            number="2"
            title="Get Analysis"
            description="AI analyzes keywords, formatting, achievements"
          />
          <StepCard 
            number="3"
            title="Fix Issues"
            description="Follow specific suggestions to improve"
          />
          <StepCard 
            number="4"
            title="Re-check"
            description="Upload again to track improvements"
          />
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ background: '#f8f9fa', padding: '4rem 0' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '3rem' }}>
            Real Results
          </h2>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: '2rem' 
          }}>
            <TestimonialCard 
              score="42 → 87"
              text="Fixed the tables and added numbers. Got 3 interview calls in 2 weeks!"
              author="Software Engineer"
            />
            <TestimonialCard 
              score="38 → 79"
              text="I had no idea ATS couldn't read my fancy formatting. This tool saved me."
              author="Marketing Manager"
            />
            <TestimonialCard 
              score="55 → 91"
              text="The keyword gap analysis was eye-opening. Added missing skills and got noticed."
              author="Data Analyst"
            />
          </div>
        </div>
      </section>

      {/* Ad - Bottom */}
      <AdBanner slot="bottom-banner" />

      {/* CTA Section */}
      <section className="container" style={{ textAlign: 'center', margin: '4rem auto' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>
          Ready to Fix Your Resume?
        </h2>
        <p style={{ fontSize: '1.125rem', color: '#6b7280', marginBottom: '2rem' }}>
          Upload now and get instant feedback. Completely free, unlimited uses.
        </p>
        <button 
          className="btn btn-primary" 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          Analyze My Resume Now
        </button>
      </section>
    </div>
  );
}

// Feature Card Component
function FeatureCard({ icon, title, description }) {
  return (
    <div style={{
      background: 'white',
      padding: '2rem',
      borderRadius: '12px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
      textAlign: 'center'
    }}>
      <div style={{ marginBottom: '1rem' }}>{icon}</div>
      <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{title}</h3>
      <p style={{ color: '#6b7280' }}>{description}</p>
    </div>
  );
}

// Step Card Component
function StepCard({ number, title, description }) {
  return (
    <div>
      <div style={{
        width: '60px',
        height: '60px',
        background: '#2563eb',
        color: 'white',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '1.5rem',
        fontWeight: '700',
        margin: '0 auto 1rem'
      }}>
        {number}
      </div>
      <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{title}</h3>
      <p style={{ color: '#6b7280' }}>{description}</p>
    </div>
  );
}

// Testimonial Card Component
function TestimonialCard({ score, text, author }) {
  return (
    <div style={{
      background: 'white',
      padding: '2rem',
      borderRadius: '12px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
    }}>
      <div style={{
        fontSize: '2rem',
        fontWeight: '700',
        color: '#10b981',
        marginBottom: '1rem'
      }}>
        {score}
      </div>
      <p style={{ 
        fontSize: '1.125rem', 
        marginBottom: '1rem',
        fontStyle: 'italic',
        color: '#374151'
      }}>
        "{text}"
      </p>
      <p style={{ color: '#6b7280', fontWeight: '500' }}>— {author}</p>
    </div>
  );
}

export default Home;