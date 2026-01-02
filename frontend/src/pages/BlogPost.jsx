import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, Calendar } from 'lucide-react';
import AdBanner from '../components/ads/AdBanner';
import AdInfeed from '../components/ads/AdInfeed';

function BlogPost() {
  const { slug } = useParams();

  // Static blog content (baad mein backend se fetch kar sakte ho)
  const blogContent = {
    'why-ats-rejects-resumes': {
      title: 'Why ATS Rejects 75% of Resumes (And How to Fix It)',
      date: 'January 1, 2025',
      readTime: '5 min read',
      content: `
        <h2>The Harsh Reality of ATS Systems</h2>
        <p>Did you know that 75% of resumes never reach human eyes? They're rejected by Applicant Tracking Systems (ATS) before a recruiter even sees them. This isn't because candidates lack qualifications—it's because their resumes aren't ATS-friendly.</p>

        <h2>Top 5 Reasons ATS Rejects Resumes</h2>
        
        <h3>1. Complex Formatting</h3>
        <p>ATS systems struggle with tables, text boxes, headers/footers, and multiple columns. What looks beautiful to humans is unreadable to ATS software.</p>
        <p><strong>Solution:</strong> Use simple, single-column layouts with clear section headings.</p>

        <h3>2. Missing Keywords</h3>
        <p>If your resume doesn't contain keywords from the job description, ATS will rank it low. Many systems use exact keyword matching.</p>
        <p><strong>Solution:</strong> Mirror language from the job posting naturally throughout your resume.</p>

        <h3>3. No Quantifiable Achievements</h3>
        <p>Vague phrases like "responsible for" or "worked on" don't score well. ATS looks for measurable results.</p>
        <p><strong>Solution:</strong> Use numbers, percentages, and concrete metrics (e.g., "Increased sales by 30%").</p>

        <h3>4. Weak Action Verbs</h3>
        <p>Starting bullet points with passive language signals weak impact to ATS algorithms.</p>
        <p><strong>Solution:</strong> Use strong action verbs like "Led," "Achieved," "Implemented," "Optimized."</p>

        <h3>5. Wrong File Format</h3>
        <p>Some ATS systems can't properly parse PDFs with embedded images or scanned documents.</p>
        <p><strong>Solution:</strong> Use text-based PDFs or DOCX files. Avoid image-heavy resumes.</p>

        <h2>How to Test Your Resume</h2>
        <p>The best way to know if your resume will pass ATS is to test it. Our free ATS Resume Analyzer checks all these factors and gives you a brutally honest score with specific fixes.</p>

        <h2>Quick Wins for ATS Optimization</h2>
        <ul>
          <li>Remove tables and text boxes</li>
          <li>Use standard section headings (Experience, Education, Skills)</li>
          <li>Include a Skills section with relevant keywords</li>
          <li>Quantify every achievement with numbers</li>
          <li>Keep resume to 1-2 pages maximum</li>
          <li>Use standard fonts (Arial, Calibri, Times New Roman)</li>
        </ul>

        <h2>The Bottom Line</h2>
        <p>ATS rejection isn't personal—it's technical. By understanding how these systems work and optimizing your resume accordingly, you can dramatically increase your chances of landing interviews. Don't let a poorly formatted resume kill your job search before it even starts.</p>

        <p><strong>Ready to fix your resume?</strong> Use our free analyzer to get your ATS score and specific improvement suggestions in seconds.</p>
      `
    },
    'top-action-verbs-2024': {
      title: 'Top 50 Action Verbs for Resumes (2025 Updated)',
      date: 'January 1, 2025',
      readTime: '4 min read',
      content: `
        <h2>Why Action Verbs Matter for ATS</h2>
        <p>Strong action verbs make your resume more compelling to both ATS systems and human recruiters. They demonstrate impact, leadership, and results-oriented thinking.</p>

        <h2>Leadership & Management</h2>
        <ul>
          <li><strong>Led</strong> - Use instead of "was in charge of"</li>
          <li><strong>Directed</strong> - Shows strategic oversight</li>
          <li><strong>Managed</strong> - Demonstrates responsibility</li>
          <li><strong>Supervised</strong> - Indicates team leadership</li>
          <li><strong>Coordinated</strong> - Shows organizational skills</li>
          <li><strong>Orchestrated</strong> - Implies complex project management</li>
        </ul>

        <h2>Achievement & Results</h2>
        <ul>
          <li><strong>Achieved</strong> - Demonstrates success</li>
          <li><strong>Exceeded</strong> - Shows going above and beyond</li>
          <li><strong>Surpassed</strong> - Indicates beating targets</li>
          <li><strong>Delivered</strong> - Proves completion</li>
          <li><strong>Accomplished</strong> - Shows goal attainment</li>
          <li><strong>Attained</strong> - Demonstrates reaching objectives</li>
        </ul>

        <h2>Growth & Improvement</h2>
        <ul>
          <li><strong>Increased</strong> - Shows positive change (always include %)</li>
          <li><strong>Improved</strong> - Demonstrates enhancement</li>
          <li><strong>Optimized</strong> - Technical improvement</li>
          <li><strong>Enhanced</strong> - Shows refinement</li>
          <li><strong>Boosted</strong> - Indicates significant growth</li>
          <li><strong>Elevated</strong> - Shows raising standards</li>
        </ul>

        <h2>Creation & Innovation</h2>
        <ul>
          <li><strong>Developed</strong> - Shows building from scratch</li>
          <li><strong>Created</strong> - Demonstrates innovation</li>
          <li><strong>Designed</strong> - Shows planning and execution</li>
          <li><strong>Implemented</strong> - Proves action taken</li>
          <li><strong>Established</strong> - Shows foundation-building</li>
          <li><strong>Launched</strong> - Indicates new initiatives</li>
        </ul>

        <h2>Technical & Analytical</h2>
        <ul>
          <li><strong>Analyzed</strong> - Shows critical thinking</li>
          <li><strong>Evaluated</strong> - Demonstrates assessment skills</li>
          <li><strong>Investigated</strong> - Shows research ability</li>
          <li><strong>Automated</strong> - Technical efficiency</li>
          <li><strong>Engineered</strong> - Technical creation</li>
          <li><strong>Architected</strong> - System design</li>
        </ul>

        <h2>Communication & Collaboration</h2>
        <ul>
          <li><strong>Communicated</strong> - Shows clarity</li>
          <li><strong>Presented</strong> - Demonstrates public speaking</li>
          <li><strong>Negotiated</strong> - Shows deal-making</li>
          <li><strong>Collaborated</strong> - Proves teamwork</li>
          <li><strong>Facilitated</strong> - Shows enabling others</li>
          <li><strong>Mentored</strong> - Demonstrates leadership development</li>
        </ul>

        <h2>Cost Savings & Efficiency</h2>
        <ul>
          <li><strong>Reduced</strong> - Shows cost cutting (include $ or %)</li>
          <li><strong>Streamlined</strong> - Process improvement</li>
          <li><strong>Eliminated</strong> - Shows problem-solving</li>
          <li><strong>Consolidated</strong> - Efficiency gains</li>
          <li><strong>Minimized</strong> - Risk or cost reduction</li>
        </ul>

        <h2>Before & After Examples</h2>
        <p><strong>Weak:</strong> "Responsible for managing a team"</p>
        <p><strong>Strong:</strong> "Led a team of 12 developers to deliver 5 projects 20% ahead of schedule"</p>

        <p><strong>Weak:</strong> "Worked on sales improvement"</p>
        <p><strong>Strong:</strong> "Increased regional sales by 45% ($2M) through strategic client acquisition"</p>

        <p><strong>Weak:</strong> "Helped with marketing campaigns"</p>
        <p><strong>Strong:</strong> "Orchestrated 15+ digital campaigns generating 250K leads and $5M revenue"</p>

        <h2>Pro Tips</h2>
        <ul>
          <li>Always pair action verbs with quantifiable results</li>
          <li>Use past tense for previous roles, present for current</li>
          <li>Vary your verbs—don't repeat the same one multiple times</li>
          <li>Front-load each bullet point with the action verb</li>
        </ul>
      `
    },
    'ats-keywords-software-engineers': {
      title: 'ATS Keywords for Software Engineers',
      date: 'January 1, 2025',
      readTime: '6 min read',
      content: `
        <h2>Why Keywords Matter for Tech Resumes</h2>
        <p>Software engineering roles are highly competitive, and ATS systems use keyword matching to filter candidates. Missing key technical terms can eliminate you from consideration, even if you have the skills.</p>

        <h2>Programming Languages (Must Include)</h2>
        <ul>
          <li>Python, Java, JavaScript, TypeScript, C++, C#, Go, Rust, Swift, Kotlin</li>
          <li>Ruby, PHP, Scala, R, MATLAB</li>
          <li>Include version numbers when relevant (Python 3.x, Java 11+)</li>
        </ul>

        <h2>Frameworks & Libraries</h2>
        <p><strong>Frontend:</strong></p>
        <ul>
          <li>React, Angular, Vue.js, Next.js, Svelte</li>
          <li>HTML5, CSS3, Sass, Tailwind CSS, Bootstrap</li>
          <li>jQuery, Redux, MobX</li>
        </ul>

        <p><strong>Backend:</strong></p>
        <ul>
          <li>Node.js, Express, Django, Flask, FastAPI</li>
          <li>Spring Boot, .NET, Ruby on Rails</li>
          <li>GraphQL, REST API, gRPC</li>
        </ul>

        <h2>Databases</h2>
        <ul>
          <li>PostgreSQL, MySQL, MongoDB, Redis</li>
          <li>SQL, NoSQL, DynamoDB, Cassandra</li>
          <li>Database design, Query optimization, Indexing</li>
        </ul>

        <h2>Cloud & DevOps</h2>
        <ul>
          <li>AWS, Azure, Google Cloud Platform (GCP)</li>
          <li>Docker, Kubernetes, Jenkins, GitLab CI/CD</li>
          <li>Terraform, Ansible, CloudFormation</li>
          <li>Microservices, Serverless, Lambda</li>
        </ul>

        <h2>Development Practices</h2>
        <ul>
          <li>Agile, Scrum, Kanban, Sprint Planning</li>
          <li>Git, GitHub, Version Control, Code Review</li>
          <li>Unit Testing, Integration Testing, TDD, Jest, Pytest</li>
          <li>CI/CD, Continuous Integration, Continuous Deployment</li>
        </ul>

        <h2>Soft Skills (Don't Forget These!)</h2>
        <ul>
          <li>Problem-solving, Debugging, Troubleshooting</li>
          <li>Team Collaboration, Cross-functional Teams</li>
          <li>Code Documentation, Technical Writing</li>
          <li>Mentoring, Code Reviews, Peer Programming</li>
        </ul>

        <h2>Specialized Areas</h2>
        <p><strong>Machine Learning/AI:</strong></p>
        <ul>
          <li>TensorFlow, PyTorch, Scikit-learn, Keras</li>
          <li>Neural Networks, Deep Learning, NLP</li>
          <li>Model Training, Feature Engineering</li>
        </ul>

        <p><strong>Security:</strong></p>
        <ul>
          <li>Cybersecurity, Penetration Testing, Vulnerability Assessment</li>
          <li>OAuth, JWT, Encryption, SSL/TLS</li>
        </ul>

        <p><strong>Mobile:</strong></p>
        <ul>
          <li>iOS Development, Android Development, React Native, Flutter</li>
          <li>SwiftUI, Jetpack Compose, Mobile UI/UX</li>
        </ul>

        <h2>How to Use Keywords Effectively</h2>
        <ol>
          <li><strong>Skills Section:</strong> List all relevant technologies</li>
          <li><strong>Experience Section:</strong> Weave keywords into project descriptions</li>
          <li><strong>Match Job Posting:</strong> Mirror exact phrases from the job description</li>
          <li><strong>Be Honest:</strong> Only include technologies you actually know</li>
        </ol>

        <h2>Example Resume Bullet</h2>
        <p><strong>Good:</strong> "Developed scalable REST APIs using Node.js and Express, deployed on AWS Lambda with Docker containerization, reducing response time by 40%"</p>
        <p>This includes: Node.js, Express, REST API, AWS Lambda, Docker, plus a quantified achievement.</p>

        <h2>Keyword Density Warning</h2>
        <p>Don't keyword stuff! ATS systems are smart enough to detect unnatural repetition. Use keywords organically within context.</p>
      `
    },
    'how-to-quantify-achievements': {
      title: 'How to Quantify Achievements (With Examples)',
      date: 'January 1, 2025',
      readTime: '5 min read',
      content: `
        <h2>Why Numbers Matter</h2>
        <p>ATS systems and recruiters prioritize quantified achievements. Numbers prove impact and make your contributions tangible. Resumes with metrics are 40% more likely to get interviews.</p>

        <h2>The Formula: Action Verb + Task + Result</h2>
        <p>Every bullet point should follow this structure:</p>
        <p><strong>[Action Verb] + [What You Did] + [Measurable Result]</strong></p>

        <h2>Types of Numbers to Include</h2>

        <h3>Revenue & Sales</h3>
        <ul>
          <li>Dollar amounts: "Generated $2M in new revenue"</li>
          <li>Percentages: "Increased sales by 35%"</li>
          <li>Client numbers: "Acquired 50+ enterprise clients"</li>
        </ul>

        <h3>Time & Efficiency</h3>
        <ul>
          <li>Time saved: "Reduced processing time from 5 hours to 30 minutes"</li>
          <li>Speed improvements: "Delivered projects 25% faster than deadline"</li>
          <li>Frequency: "Processed 200+ support tickets daily"</li>
        </ul>

        <h3>Team & Scale</h3>
        <ul>
          <li>Team size: "Led a team of 15 developers"</li>
          <li>Budget: "Managed $500K annual budget"</li>
          <li>Users: "Launched product serving 100K+ active users"</li>
        </ul>

        <h3>Cost Reduction</h3>
        <ul>
          <li>Savings: "Cut operational costs by $150K annually"</li>
          <li>Efficiency: "Reduced server costs by 40% through optimization"</li>
        </ul>

        <h2>Before & After Examples</h2>

        <h3>Example 1: Software Engineer</h3>
        <p><strong>Before:</strong> "Worked on improving application performance"</p>
        <p><strong>After:</strong> "Optimized database queries reducing page load time by 60% for 50K daily users"</p>

        <h3>Example 2: Marketing Manager</h3>
        <p><strong>Before:</strong> "Managed social media campaigns"</p>
        <p><strong>After:</strong> "Orchestrated 20+ social campaigns generating 500K impressions and 15% engagement rate, acquiring 10K new followers"</p>

        <h3>Example 3: Project Manager</h3>
        <p><strong>Before:</strong> "Led project teams to meet deadlines"</p>
        <p><strong>After:</strong> "Led 5 cross-functional teams (30 members) delivering 8 projects on time and 15% under budget ($200K savings)"</p>

        <h3>Example 4: Customer Service</h3>
        <p><strong>Before:</strong> "Helped customers with issues"</p>
        <p><strong>After:</strong> "Resolved 95% of customer issues on first contact, maintaining 4.8/5 satisfaction rating across 1,000+ interactions"</p>

        <h3>Example 5: Operations</h3>
        <p><strong>Before:</strong> "Improved warehouse processes"</p>
        <p><strong>After:</strong> "Streamlined inventory management system reducing errors by 45% and cutting fulfillment time from 48 to 24 hours"</p>

        <h2>What If You Don't Have Numbers?</h2>
        <p>You do—you just need to think differently:</p>

        <h3>Estimate Based on Data</h3>
        <p>If you handled customer calls, estimate daily volume. If you wrote code, count features shipped.</p>

        <h3>Use Ranges</h3>
        <p>"Managed 10-15 projects simultaneously"</p>

        <h3>Use Frequency</h3>
        <p>"Daily, Weekly, Monthly" shows consistency</p>

        <h3>Compare Before/After</h3>
        <p>"Reduced manual data entry from 2 hours to 15 minutes per task"</p>

        <h2>Common Metrics by Role</h2>

        <p><strong>Sales:</strong> Revenue, quotas, clients acquired, retention rate, deal size</p>
        <p><strong>Marketing:</strong> Impressions, engagement rate, leads generated, conversion rate, ROI</p>
        <p><strong>Engineering:</strong> Performance improvements (%), features shipped, bugs fixed, uptime %</p>
        <p><strong>Management:</strong> Team size, budget, projects delivered, timeline improvements</p>
        <p><strong>Operations:</strong> Cost savings, efficiency gains, error reduction, throughput increase</p>

        <h2>Pro Tips</h2>
        <ul>
          <li>Use specific numbers (47%) not round numbers (50%) - seems more accurate</li>
          <li>Include timeframes: "within 6 months" or "over 2 years"</li>
          <li>Show progression: "from X to Y" demonstrates growth</li>
          <li>Be honest—inflated numbers are easily caught in interviews</li>
        </ul>

        <h2>Action Item</h2>
        <p>Go through your current resume right now. For every bullet point without a number, ask yourself: "How much? How many? How often? How fast?" Then add those metrics.</p>
      `
    },
    'ats-friendly-resume-format': {
      title: 'ATS-Friendly Resume Format (Complete Guide)',
      date: 'January 1, 2025',
      readTime: '7 min read',
      content: `
        <h2>The ATS Formatting Problem</h2>
        <p>Your beautifully designed resume might look great to humans but be completely unreadable to ATS software. About 40% of resumes are rejected due to formatting issues alone.</p>

        <h2>The Golden Rule: Simple is Better</h2>
        <p>ATS systems parse text, not design. Your resume should be optimized for machines first, humans second.</p>

        <h2>Safe Formatting Guidelines</h2>

        <h3>✅ DO Use</h3>
        <ul>
          <li><strong>Standard fonts:</strong> Arial, Calibri, Georgia, Times New Roman, Verdana (10-12pt)</li>
          <li><strong>Single column layout:</strong> No sidebars or multiple columns</li>
          <li><strong>Standard section headings:</strong> Experience, Education, Skills, Certifications</li>
          <li><strong>Simple bullet points:</strong> Use standard • bullets</li>
          <li><strong>Bold and italics:</strong> For emphasis (sparingly)</li>
          <li><strong>White space:</strong> Makes it readable</li>
          <li><strong>Standard margins:</strong> 0.5" to 1" on all sides</li>
        </ul>

        <h3>❌ DON'T Use</h3>
        <ul>
          <li><strong>Tables:</strong> 70% of ATS can't parse them correctly</li>
          <li><strong>Text boxes:</strong> Text gets lost or misplaced</li>
          <li><strong>Headers/Footers:</strong> Often ignored by ATS</li>
          <li><strong>Images or graphics:</strong> Including your photo</li>
          <li><strong>Charts or graphs:</strong> ATS can't read visual data</li>
          <li><strong>Multiple columns:</strong> Text reads across columns incorrectly</li>
          <li><strong>Special characters:</strong> Symbols like ®, ™, ©</li>
          <li><strong>Unusual fonts:</strong> Decorative or script fonts</li>
          <li><strong>Lines or borders:</strong> Can confuse parsing</li>
        </ul>

        <h2>Correct Resume Structure</h2>

        <h3>1. Contact Information (Top)</h3>
        <p>Name (largest text, 16-20pt)</p>
        <p>Phone | Email | LinkedIn | Location</p>
        <p>⚠️ Don't put contact info in header/footer</p>

        <h3>2. Professional Summary (Optional)</h3>
        <p>2-3 sentences highlighting your value proposition with keywords</p>

        <h3>3. Skills Section</h3>
        <p>Use a simple list format:</p>
        <p><strong>Technical Skills:</strong> Python, Java, SQL, AWS, Docker, Kubernetes</p>
        <p><strong>Soft Skills:</strong> Team Leadership, Project Management, Agile</p>

        <h3>4. Experience</h3>
        <p><strong>Job Title</strong> | Company Name | Location | Dates</p>
        <ul>
          <li>Bullet point with action verb + quantified achievement</li>
          <li>Another bullet with specific impact</li>
          <li>3-5 bullets per role maximum</li>
        </ul>

        <h3>5. Education</h3>
        <p><strong>Degree</strong> | University Name | Location | Graduation Year</p>
        <p>GPA (if above 3.5), Honors, Relevant Coursework (optional)</p>

        <h3>6. Certifications (If Applicable)</h3>
        <p>List with issuing organization and date</p>

        <h2>File Format Recommendations</h2>

        <h3>Best: DOCX</h3>
        <ul>
          <li>Most compatible with ATS</li>
          <li>Easy to parse</li>
          <li>Maintains formatting</li>
        </ul>

        <h3>Good: PDF</h3>
        <ul>
          <li>Use only text-based PDFs (not scanned images)</li>
          <li>Some older ATS struggle with PDFs</li>
          <li>Check job posting—if it says "no PDFs," don't use PDF</li>
        </ul>

        <h3>Avoid: Pages, PNG, JPG</h3>
        <ul>
          <li>Images of resumes are completely unreadable to ATS</li>
        </ul>

        <h2>Section Heading Best Practices</h2>

        <h3>✅ Standard Headings (ATS Recognizes These)</h3>
        <ul>
          <li>Experience, Work Experience, Professional Experience</li>
          <li>Education</li>
          <li>Skills, Technical Skills, Core Competencies</li>
          <li>Certifications, Licenses</li>
          <li>Projects (for recent grads)</li>
        </ul>

        <h3>❌ Creative Headings (ATS Might Miss)</h3>
        <ul>
          <li>"My Journey" instead of Experience</li>
          <li>"What I Know" instead of Skills</li>
          <li>"Learning" instead of Education</li>
        </ul>

        <h2>Common ATS Parsing Errors</h2>

        <h3>Problem: Contact Info in Header</h3>
        <p><strong>Result:</strong> ATS can't find your email/phone</p>
        <p><strong>Fix:</strong> Put contact info in main body of document</p>

        <h3>Problem: Using Tables for Layout</h3>
        <p><strong>Result:</strong> Text reads in wrong order</p>
        <p><strong>Fix:</strong> Use simple paragraph and bullet format</p>

        <h3>Problem: Job Title and Company on Same Line</h3>
        <p><strong>Result:</strong> ATS can't separate them</p>
        <p><strong>Fix:</strong> Put on separate lines or use | separator</p>

        <h2>ATS Test: Copy-Paste Method</h2>
        <p>Want to see what ATS sees? Try this:</p>
        <ol>
          <li>Open your resume PDF/DOCX</li>
          <li>Select all text and copy</li>
          <li>Paste into plain Notepad</li>
          <li>If it's garbled or out of order, ATS will struggle too</li>
        </ol>

        <h2>One-Column vs Two-Column Layouts</h2>

        <h3>One-Column (Recommended):</h3>
        <ul>
          <li>✅ ATS reads top to bottom correctly</li>
          <li>✅ No parsing errors</li>
          <li>✅ Works with all ATS systems</li>
        </ul>

        <h3>Two-Column (Risky):</h3>
        <ul>
          <li>❌ ATS reads left to right, mixing content</li>
          <li>❌ Your skills might appear in wrong section</li>
          <li>❌ 30% of ATS systems fail with columns</li>
        </ul>

        <h2>Resume Length</h2>
        <ul>
          <li><strong>0-5 years experience:</strong> 1 page</li>
          <li><strong>5-10 years:</strong> 1-2 pages</li>
          <li><strong>10+ years:</strong> 2 pages maximum</li>
        </ul>
        <p>ATS doesn't care about page length, but recruiters do. Be concise.</p>

        <h2>Final Checklist</h2>
        <ul>
          <li>☐ Single column layout</li>
          <li>☐ Standard font (Arial, Calibri, Times New Roman)</li>
          <li>☐ No tables, text boxes, or images</li>
          <li>☐ Contact info in document body (not header)</li>
          <li>☐ Standard section headings</li>
          <li>☐ Simple bullet points</li>
          <li>☐ File saved as DOCX or text-based PDF</li>
          <li>☐ Tested with copy-paste method</li>
        </ul>

        <h2>Next Step</h2>
        <p>Upload your resume to our free ATS analyzer to get a detailed formatting check and specific issues flagged.</p>
      `
    }
  };

  const post = blogContent[slug];

  if (!post) {
    return (
      <div className="container" style={{ padding: '3rem 0', textAlign: 'center' }}>
        <h1>Blog Post Not Found</h1>
        <Link to="/blog" className="btn btn-primary" style={{ marginTop: '2rem' }}>
          ← Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <div>
      <AdBanner slot="blog-post-top" />

      <div className="container" style={{ padding: '3rem 0', maxWidth: '800px' }}>
        <Link 
          to="/blog" 
          style={{ 
            display: 'inline-flex', 
            alignItems: 'center', 
            gap: '0.5rem',
            color: '#2563eb',
            textDecoration: 'none',
            marginBottom: '2rem',
            fontWeight: '500'
          }}
        >
          <ArrowLeft size={20} />
          Back to Blog
        </Link>

        <article>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', lineHeight: '1.2' }}>
            {post.title}
          </h1>

          <div style={{ 
            display: 'flex', 
            gap: '1.5rem', 
            color: '#6b7280', 
            marginBottom: '2rem',
            fontSize: '0.875rem'
          }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Calendar size={16} />
              {post.date}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Clock size={16} />
              {post.readTime}
            </span>
          </div>

          <AdInfeed slot="blog-infeed-1" />

          <div 
            style={{ 
              lineHeight: '1.8', 
              color: '#374151',
              fontSize: '1.0625rem'
            }}
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          <AdInfeed slot="blog-infeed-2" />

          <div style={{
            background: '#f0f9ff',
            padding: '2rem',
            borderRadius: '12px',
            marginTop: '3rem',
            textAlign: 'center',
            border: '2px solid #bfdbfe'
          }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#1e40af' }}>
              Ready to Optimize Your Resume?
            </h3>
            <p style={{ color: '#1e3a8a', marginBottom: '1.5rem' }}>
              Use our free ATS analyzer to get instant feedback on your resume
            </p>
            <Link to="/" className="btn btn-primary">
              Analyze My Resume Now
            </Link>
          </div>
        </article>
      </div>

      <AdBanner slot="blog-post-bottom" />
    </div>
  );
}

export default BlogPost;