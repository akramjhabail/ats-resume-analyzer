const fs = require('fs');
const path = require('path');

/**
 * Analyze keywords in resume
 */
exports.analyze = async (resumeText, jobDescription = '') => {
  const resumeLower = resumeText.toLowerCase();
  
  // Load general ATS keywords
  const generalKeywords = loadGeneralKeywords();
  
  // Count matched general keywords
  const matchedGeneral = generalKeywords.filter(keyword => 
    resumeLower.includes(keyword.toLowerCase())
  );

  let results = {
    generalKeywords: matchedGeneral,
    generalCount: matchedGeneral.length,
    totalGeneral: generalKeywords.length,
    generalPercentage: Math.round((matchedGeneral.length / generalKeywords.length) * 100)
  };

  // If job description provided, analyze against it
  if (jobDescription && jobDescription.trim().length > 50) {
    const jdAnalysis = analyzeAgainstJobDescription(resumeLower, jobDescription.toLowerCase());
    results = {
      ...results,
      jobDescription: true,
      matched: jdAnalysis.matched,
      missing: jdAnalysis.missing,
      matchPercentage: jdAnalysis.matchPercentage
    };
  } else {
    results.jobDescription = false;
  }

  return results;
};

/**
 * Load general ATS keywords (common across roles)
 */
function loadGeneralKeywords() {
  return [
    // Soft skills
    'leadership', 'teamwork', 'communication', 'problem-solving', 'analytical',
    'project management', 'collaboration', 'time management', 'adaptability',
    
    // Common technical
    'excel', 'powerpoint', 'microsoft office', 'data analysis', 'reporting',
    'budget', 'strategy', 'planning', 'execution', 'optimization',
    
    // Action-oriented
    'managed', 'led', 'developed', 'implemented', 'achieved', 'improved',
    'increased', 'reduced', 'streamlined', 'delivered', 'launched'
  ];
}

/**
 * Analyze resume against specific job description
 */
function analyzeAgainstJobDescription(resumeLower, jdLower) {
  // Extract potential keywords from job description
  const jdKeywords = extractKeywordsFromJD(jdLower);
  
  const matched = [];
  const missing = [];

  jdKeywords.forEach(keyword => {
    if (resumeLower.includes(keyword)) {
      matched.push(keyword);
    } else {
      missing.push(keyword);
    }
  });

  const matchPercentage = jdKeywords.length > 0 
    ? Math.round((matched.length / jdKeywords.length) * 100)
    : 0;

  return {
    matched,
    missing: missing.slice(0, 15), // Limit to top 15 missing keywords
    matchPercentage
  };
}

/**
 * Extract important keywords from job description
 */
function extractKeywordsFromJD(jdLower) {
  const keywords = new Set();
  
  // Common patterns in job descriptions
  const techPatterns = [
    /\b(python|java|javascript|react|angular|vue|node\.?js|aws|azure|docker|kubernetes|sql|nosql|mongodb|postgresql)\b/g,
    /\b(agile|scrum|ci\/cd|devops|api|rest|graphql|microservices)\b/g,
    /\b(machine learning|ai|data science|analytics|tableau|power bi)\b/g
  ];

  const skillPatterns = [
    /\b(project management|leadership|team lead|communication|collaboration)\b/g,
    /\b(budget|strategy|planning|execution|optimization)\b/g
  ];

  [...techPatterns, ...skillPatterns].forEach(pattern => {
    const matches = jdLower.match(pattern);
    if (matches) {
      matches.forEach(match => keywords.add(match.trim()));
    }
  });

  // Look for requirements section
  const requirementsMatch = jdLower.match(/requirements?:?(.*?)(?:responsibilities|qualifications|$)/s);
  if (requirementsMatch) {
    const requirements = requirementsMatch[1];
    // Extract words that appear multiple times (likely important)
    const words = requirements.match(/\b[a-z]{4,}\b/g) || [];
    const frequency = {};
    words.forEach(word => {
      if (!isCommonWord(word)) {
        frequency[word] = (frequency[word] || 0) + 1;
      }
    });
    
    Object.entries(frequency)
      .filter(([_, count]) => count >= 2)
      .forEach(([word]) => keywords.add(word));
  }

  return Array.from(keywords).slice(0, 30); // Top 30 keywords
}

/**
 * Filter out common English words
 */
function isCommonWord(word) {
  const commonWords = new Set([
    'this', 'that', 'with', 'from', 'will', 'have', 'been', 'were',
    'their', 'there', 'would', 'could', 'should', 'about', 'which',
    'other', 'these', 'those', 'such', 'into', 'through', 'during'
  ]);
  return commonWords.has(word);
}