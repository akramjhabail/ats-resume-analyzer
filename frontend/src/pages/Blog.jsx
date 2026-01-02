import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ArrowRight } from 'lucide-react';
import AdBanner from '../components/ads/AdBanner';

function Blog() {
  // Static blog posts (later can fetch from backend/markdown files)
  const blogPosts = [
    {
      slug: 'why-ats-rejects-resumes',
      title: 'Why ATS Rejects 75% of Resumes (And How to Fix It)',
      excerpt: 'Learn the top reasons why Applicant Tracking Systems reject resumes and what you can do to avoid it.',
      date: 'January 1, 2025',
      readTime: '5 min read'
    },
    {
      slug: 'top-action-verbs-2024',
      title: 'Top 50 Action Verbs for Resumes (2025 Updated)',
      excerpt: 'Replace weak phrases with powerful action verbs that ATS systems love and recruiters notice.',
      date: 'January 1, 2025',
      readTime: '4 min read'
    },
    {
      slug: 'ats-keywords-software-engineers',
      title: 'ATS Keywords for Software Engineers',
      excerpt: 'Complete list of technical keywords that software engineer resumes must include for ATS optimization.',
      date: 'January 1, 2025',
      readTime: '6 min read'
    },
    {
      slug: 'how-to-quantify-achievements',
      title: 'How to Quantify Achievements (With Examples)',
      excerpt: 'Turn vague job descriptions into powerful, quantified achievements that impress both ATS and humans.',
      date: 'January 1, 2025',
      readTime: '5 min read'
    },
    {
      slug: 'ats-friendly-resume-format',
      title: 'ATS-Friendly Resume Format (Complete Guide)',
      excerpt: 'Step-by-step guide to formatting your resume so ATS systems can read it perfectly.',
      date: 'January 1, 2025',
      readTime: '7 min read'
    }
  ];

  return (
    <div>
      <AdBanner slot="blog-top" />

      <div className="container" style={{ padding: '3rem 0' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
            ATS Tips & Resume Guides
          </h1>
          <p style={{ fontSize: '1.125rem', color: '#6b7280' }}>
            Learn how to beat Applicant Tracking Systems and land more interviews
          </p>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', 
          gap: '2rem' 
        }}>
          {blogPosts.map((post) => (
            <BlogPostCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </div>
  );
}

function BlogPostCard({ post }) {
  return (
    <Link
      to={`/blog/${post.slug}`}
      style={{
        textDecoration: 'none',
        color: 'inherit'
      }}
    >
      <div style={{
        background: 'white',
        padding: '2rem',
        borderRadius: '12px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
        height: '100%',
        transition: 'transform 0.3s, box-shadow 0.3s',
        cursor: 'pointer'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.12)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)';
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
          <BookOpen size={20} color="#2563eb" />
          <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>{post.readTime}</span>
        </div>
        
        <h2 style={{ 
          fontSize: '1.5rem', 
          marginBottom: '1rem',
          color: '#1f2937'
        }}>
          {post.title}
        </h2>
        
        <p style={{ 
          color: '#6b7280', 
          lineHeight: '1.6',
          marginBottom: '1rem'
        }}>
          {post.excerpt}
        </p>
        
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginTop: 'auto'
        }}>
          <span style={{ fontSize: '0.875rem', color: '#9ca3af' }}>{post.date}</span>
          <span style={{ 
            color: '#2563eb', 
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            Read More <ArrowRight size={16} />
          </span>
        </div>
      </div>
    </Link>
  );
}

export default Blog;