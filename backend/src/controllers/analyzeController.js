const fs = require('fs');
const path = require('path');
const pdfParser = require('../services/pdfParser');
const keywordAnalyzer = require('../services/keywordAnalyzer');
const achievementDetector = require('../services/achievementDetector');
const actionVerbChecker = require('../services/actionVerbChecker');
const formattingChecker = require('../services/formattingChecker');
const scoringEngine = require('../services/scoringEngine');
const claudeAPI = require('../services/claudeAPI');

/**
 * Main controller for resume analysis
 */
exports.analyzeResume = async (req, res, next) => {
  let filePath = null;

  try {
    // Check if file was uploaded
    if (!req.file) {
      return res.status(400).json({
        error: 'No file uploaded',
        message: 'Please upload a resume file (PDF, DOCX, or TXT)'
      });
    }

    filePath = req.file.path;
    const jobDescription = req.body.jobDescription || '';

    console.log('📄 Analyzing resume:', req.file.originalname);

    // Step 1: Extract text from file
    const resumeText = await pdfParser.extractText(filePath, req.file.mimetype);

    if (!resumeText || resumeText.trim().length < 100) {
      throw new Error('Could not extract sufficient text from resume. Please ensure the file is readable.');
    }

    console.log('✅ Text extracted:', resumeText.length, 'characters');

    // Step 2: Run parallel analysis
    const [
      keywordResults,
      achievementResults,
      actionVerbResults,
      formattingResults
    ] = await Promise.all([
      keywordAnalyzer.analyze(resumeText, jobDescription),
      achievementDetector.detect(resumeText),
      actionVerbChecker.check(resumeText),
      formattingChecker.check(resumeText, filePath)
    ]);

    console.log('✅ Analysis components completed');

    // Step 3: Calculate score and generate feedback
    const scoreData = scoringEngine.calculateScore({
      keywords: keywordResults,
      achievements: achievementResults,
      actionVerbs: actionVerbResults,
      formatting: formattingResults,
      textLength: resumeText.length
    });

    console.log('✅ Score calculated:', scoreData.score);

    // Step 4: Generate detailed feedback using Claude API (optional)
    let detailedFeedback = null;
    try {
      detailedFeedback = await claudeAPI.generateFeedback(resumeText, scoreData, jobDescription);
      console.log('✅ Claude feedback generated');
    } catch (claudeError) {
      console.warn('⚠️ Claude API error (continuing without AI feedback):', claudeError.message);
      // Continue without AI feedback - use rule-based feedback only
    }

    // Step 5: Compile results
    const results = {
      score: scoreData.score,
      verdict: scoreData.verdict,
      breakdown: scoreData.breakdown,
      mistakes: compileMessages(scoreData),
      suggestions: compileSuggestions(scoreData),
      keywordGap: keywordResults.jobDescription ? {
        matched: keywordResults.matched,
        missing: keywordResults.missing,
        percentage: keywordResults.matchPercentage
      } : null,
      detailedFeedback: detailedFeedback,
      metadata: {
        fileName: req.file.originalname,
        fileSize: req.file.size,
        analyzedAt: new Date().toISOString(),
        textLength: resumeText.length
      }
    };

    console.log('✅ Analysis complete, sending results');

    // Step 6: Clean up uploaded file
    cleanupFile(filePath);

    // Send response
    res.json(results);

  } catch (error) {
    console.error('❌ Analysis error:', error);
    
    // Clean up file if exists
    if (filePath) {
      cleanupFile(filePath);
    }

    next(error);
  }
};

/**
 * Compile mistake messages from score data
 */
function compileMessages(scoreData) {
  const mistakes = [];

  // Keyword issues
  if (scoreData.breakdown.keywords.score < 60) {
    mistakes.push({
      severity: 'high',
      title: 'Missing Important Keywords',
      description: `Only ${scoreData.breakdown.keywords.score}% keyword coverage. Your resume may not match job requirements.`,
      impact: 'High - ATS systems heavily weight keyword matching'
    });
  }

  // Achievement issues
  if (scoreData.breakdown.achievements.score < 50) {
    mistakes.push({
      severity: 'high',
      title: 'Lack of Quantifiable Achievements',
      description: 'Most bullet points lack numbers, percentages, or measurable results.',
      impact: 'High - Recruiters want to see concrete impact'
    });
  }

  // Action verb issues
  if (scoreData.breakdown.actionVerbs.score < 60) {
    mistakes.push({
      severity: 'medium',
      title: 'Weak Action Verbs',
      description: 'Using passive language like "responsible for" or "worked on" instead of strong action verbs.',
      impact: 'Medium - Reduces perceived impact of your work'
    });
  }

  // Formatting issues
  if (scoreData.breakdown.formatting.score < 70) {
    mistakes.push({
      severity: 'high',
      title: 'ATS-Unfriendly Formatting',
      description: 'Detected formatting that ATS systems struggle to read (tables, graphics, complex layouts).',
      impact: 'High - 70% of ATS systems may reject this resume'
    });
  }

  // Length issues
  if (scoreData.breakdown.length.score < 80) {
    mistakes.push({
      severity: 'low',
      title: 'Resume Length Issue',
      description: scoreData.breakdown.length.score < 50 ? 'Resume is too long (3+ pages)' : 'Resume could be more concise',
      impact: 'Low - But may reduce readability'
    });
  }

  return mistakes;
}

/**
 * Compile improvement suggestions
 */
function compileSuggestions(scoreData) {
  const suggestions = [];

  // Keyword suggestions
  if (scoreData.breakdown.keywords.score < 75) {
    suggestions.push({
      title: 'Add Relevant Keywords',
      description: 'Review the job description and naturally incorporate missing keywords into your experience and skills sections.',
      example: 'Instead of: "Worked on software projects"\nTry: "Developed scalable Python applications using Django framework, deployed on AWS"'
    });
  }

  // Achievement suggestions
  if (scoreData.breakdown.achievements.score < 75) {
    suggestions.push({
      title: 'Quantify Your Achievements',
      description: 'Add specific numbers, percentages, dollar amounts, or time frames to demonstrate impact.',
      example: 'Instead of: "Improved team efficiency"\nTry: "Increased team efficiency by 35% by implementing automated testing, saving 15 hours/week"'
    });
  }

  // Action verb suggestions
  if (scoreData.breakdown.actionVerbs.score < 75) {
    suggestions.push({
      title: 'Use Strong Action Verbs',
      description: 'Replace weak phrases with powerful action verbs that demonstrate leadership and impact.',
      example: 'Instead of: "Was responsible for managing a team"\nTry: "Led a cross-functional team of 12 engineers to deliver 5 major features"'
    });
  }

  // Formatting suggestions
  if (scoreData.breakdown.formatting.score < 80) {
    suggestions.push({
      title: 'Simplify Formatting',
      description: 'Remove tables, text boxes, graphics, and use a simple single-column layout with standard fonts.',
      example: 'Use Arial or Calibri, 10-12pt font. Avoid headers/footers. Use simple bullet points.'
    });
  }

  // Section clarity
  suggestions.push({
    title: 'Use Standard Section Headings',
    description: 'Ensure sections are clearly labeled with standard headings that ATS recognizes.',
    example: 'Use: "Professional Experience", "Education", "Skills", "Certifications" (not creative alternatives)'
  });

  return suggestions;
}

/**
 * Delete temporary uploaded file
 */
function cleanupFile(filePath) {
  try {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      console.log('🗑️  Cleaned up file:', filePath);
    }
  } catch (err) {
    console.error('⚠️  Failed to delete file:', filePath, err);
  }
}