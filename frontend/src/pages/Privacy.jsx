import React from 'react';

function Privacy() {
  return (
    <div className="container" style={{ padding: '3rem 0', maxWidth: '800px' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Privacy Policy</h1>
      <p style={{ color: '#6b7280', marginBottom: '2rem' }}>
        Last Updated: January 1, 2025
      </p>

      <section style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Introduction</h2>
        <p style={{ lineHeight: '1.8', color: '#374151' }}>
          At ATS Resume Analyzer, we take your privacy seriously. This Privacy Policy explains how we collect, 
          use, and protect your information when you use our resume analysis service.
        </p>
      </section>

      <section style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Information We Collect</h2>
        <p style={{ lineHeight: '1.8', color: '#374151', marginBottom: '1rem' }}>
          When you use our service, we collect:
        </p>
        <ul style={{ lineHeight: '1.8', color: '#374151', paddingLeft: '2rem' }}>
          <li>Resume content you upload or paste for analysis</li>
          <li>Job descriptions you provide (optional)</li>
          <li>Basic usage analytics (page views, session duration)</li>
          <li>Technical data (IP address, browser type, device information)</li>
        </ul>
      </section>

      <section style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>How We Use Your Information</h2>
        <p style={{ lineHeight: '1.8', color: '#374151', marginBottom: '1rem' }}>
          We use your information to:
        </p>
        <ul style={{ lineHeight: '1.8', color: '#374151', paddingLeft: '2rem' }}>
          <li>Analyze your resume and provide feedback</li>
          <li>Improve our analysis algorithms and service quality</li>
          <li>Display relevant advertisements (Google AdSense)</li>
          <li>Prevent abuse and maintain service security</li>
        </ul>
      </section>

      <section style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Data Storage and Security</h2>
        <p style={{ lineHeight: '1.8', color: '#374151' }}>
          <strong>Important:</strong> We do not permanently store your resume content. Uploaded files are:
        </p>
        <ul style={{ lineHeight: '1.8', color: '#374151', paddingLeft: '2rem', marginTop: '1rem' }}>
          <li>Processed immediately for analysis</li>
          <li>Automatically deleted from our servers after analysis is complete</li>
          <li>Never shared with third parties</li>
          <li>Never used to train AI models without explicit consent</li>
        </ul>
      </section>

      <section style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Cookies and Tracking</h2>
        <p style={{ lineHeight: '1.8', color: '#374151' }}>
          We use cookies and similar technologies for:
        </p>
        <ul style={{ lineHeight: '1.8', color: '#374151', paddingLeft: '2rem', marginTop: '1rem' }}>
          <li>Google Analytics to understand how visitors use our site</li>
          <li>Google AdSense to display relevant advertisements</li>
          <li>Essential cookies for site functionality</li>
        </ul>
        <p style={{ lineHeight: '1.8', color: '#374151', marginTop: '1rem' }}>
          You can control cookies through your browser settings.
        </p>
      </section>

      <section style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Third-Party Services</h2>
        <p style={{ lineHeight: '1.8', color: '#374151', marginBottom: '1rem' }}>
          We use the following third-party services:
        </p>
        <ul style={{ lineHeight: '1.8', color: '#374151', paddingLeft: '2rem' }}>
          <li><strong>Google AdSense:</strong> To display advertisements (subject to Google's Privacy Policy)</li>
          <li><strong>Google Analytics:</strong> To analyze website traffic</li>
          <li><strong>Anthropic Claude API:</strong> To power AI-based resume analysis</li>
        </ul>
      </section>

      <section style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Your Rights</h2>
        <p style={{ lineHeight: '1.8', color: '#374151' }}>
          You have the right to:
        </p>
        <ul style={{ lineHeight: '1.8', color: '#374151', paddingLeft: '2rem', marginTop: '1rem' }}>
          <li>Access your personal data (though we don't store resume content)</li>
          <li>Request deletion of any stored data</li>
          <li>Opt out of analytics tracking</li>
          <li>Disable cookies in your browser</li>
        </ul>
      </section>

      <section style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Children's Privacy</h2>
        <p style={{ lineHeight: '1.8', color: '#374151' }}>
          Our service is not intended for users under 18 years of age. We do not knowingly collect 
          information from children.
        </p>
      </section>

      <section style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Changes to This Policy</h2>
        <p style={{ lineHeight: '1.8', color: '#374151' }}>
          We may update this Privacy Policy from time to time. Changes will be posted on this page 
          with an updated "Last Updated" date.
        </p>
      </section>

      <section style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Contact Us</h2>
        <p style={{ lineHeight: '1.8', color: '#374151' }}>
          If you have any questions about this Privacy Policy, please contact us at:
        </p>
        <p style={{ lineHeight: '1.8', color: '#2563eb', marginTop: '1rem' }}>
          Email: <a href="mailto:rihanaar13@outlook.com" style={{ color: '#2563eb' }}>rihanaar13@outlook.com</a><br />
          Phone: <a href="tel:+923154437736" style={{ color: '#2563eb' }}>+92 315 4437736</a>
        </p>
      </section>
    </div>
  );
}

export default Privacy;