const fs = require('fs');
const path = require('path');

/**
 * Calculate overall ATS score based on all analysis components
 */
exports.calculateScore = (analysisData) => {
  // Load scoring weights
  const weights = loadScoringWeights();

  // Calculate individual component scores
  const scores = {
    keywords: calculateKeywordScore(analysisData.keywords),
    achievements: analysisData.achievements.score,
    actionVerbs: analysisData.actionVerbs.score,
    formatting: analysisData.formatting.score,
    length: calculateLengthScore(analysisData.textLength)
  };

  // Calculate weighted total score
  const totalScore = Math.round(
    (scores.keywords * weights.keywords) +
    (scores.achievements * weights.achievements) +
    (scores.actionVerbs * weights.actionVerbs) +
    (scores.formatting * weights.formatting) +
    (scores.length * weights.length)
  );

  // Generate verdict
  const verdict = generateVerdict(totalScore, scores);

  // Breakdown for transparency
  const breakdown = {
    keywords: { score: scores.keywords, weight: weights.keywords * 100 + '%' },
    achievements: { score: scores.achievements, weight: weights.achievements * 100 + '%' },
    actionVerbs: { score: scores.actionVerbs, weight: weights.actionVerbs * 100 + '%' },
    formatting: { score: scores.formatting, weight: weights.formatting * 100 + '%' },
    length: { score: scores.length, weight: weights.length * 100 + '%' }
  };

  return {
    score: totalScore,
    verdict,
    breakdown,
    componentScores: scores
  };
};

/**
 * Load scoring weights from config
 */
function loadScoringWeights() {
  try {
    const filePath = path.join(__dirname, '../data/scoringWeights.json');
    const data = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.warn('Could not load scoring weights, using defaults');
    return {
      keywords: 0.30,      // 30%
      achievements: 0.25,  // 25%
      actionVerbs: 0.15,   // 15%
      formatting: 0.20,    // 20%
      length: 0.10         // 10%
    };
  }
}

/**
 * Calculate keyword score
 */
function calculateKeywordScore(keywordData) {
  if (keywordData.jobDescription && keywordData.matchPercentage !== undefined) {
    // If job description provided, use match percentage
    return keywordData.matchPercentage;
  } else {
    // Use general keyword coverage
    return keywordData.generalPercentage || 50;
  }
}

/**
 * Calculate length score
 */
function calculateLengthScore(textLength) {
  // Ideal resume: 400-1200 words (roughly 2400-7200 characters)
  if (textLength >= 2400 && textLength <= 7200) {
    return 100;
  } else if (textLength >= 1800 && textLength < 2400) {
    return 80; // Bit short
  } else if (textLength > 7200 && textLength <= 10000) {
    return 70; // Bit long
  } else if (textLength > 10000) {
    return 50; // Too long (3+ pages)
  } else {
    return 40; // Too short
  }
}

/**
 * Generate verdict message based on score
 */
function generateVerdict(score, componentScores) {
  if (score >= 85) {
    return "Excellent! Your resume is highly ATS-friendly and well-optimized. Minor tweaks could make it perfect.";
  } else if (score >= 75) {
    return "Good job! Your resume is ATS-friendly with strong fundamentals. A few improvements will boost your chances significantly.";
  } else if (score >= 60) {
    return "Needs improvement. Your resume has potential but requires fixes in key areas to pass ATS filters consistently.";
  } else if (score >= 40) {
    return "High rejection risk. Your resume has multiple issues that will likely cause ATS systems to reject it. Immediate action needed.";
  } else {
    return "Critical issues detected. This resume will almost certainly be rejected by ATS systems. Complete restructuring recommended.";
  }
}