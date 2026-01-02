import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>ATS Resume Analyzer</h3>
            <p style={{ color: '#d1d5db', marginTop: '0.5rem' }}>
              Brutally honest resume analysis to help you beat Applicant Tracking Systems.
            </p>
          </div>
          
          <div className="footer-section">
            <h3>Quick Links</h3>
            <Link to="/">Home</Link>
            <Link to="/blog">Blog</Link>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
          </div>
          
          <div className="footer-section">
            <h3>Resources</h3>
            <Link to="/blog">ATS Tips & Guides</Link>
            <Link to="/blog">Resume Keywords</Link>
            <Link to="/blog">Common Mistakes</Link>
            <Link to="/contact">Contact Us</Link>
          </div>
          
          <div className="footer-section">
            <h3>Connect</h3>
            <p style={{ color: '#d1d5db' }}>Get help with your resume analysis</p>
            <Link to="/contact">Send Feedback</Link>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2025 ATS Resume Analyzer. All rights reserved.</p>
          <p style={{ marginTop: '0.5rem', fontSize: '0.875rem' }}>
            Made to help job seekers beat ATS systems
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;