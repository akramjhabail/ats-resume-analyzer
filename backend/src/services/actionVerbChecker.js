const fs = require('fs');
const path = require('path');

/**
 * Check for strong action verbs vs weak phrases
 */
exports.check = async (resumeText) => {
  const resumeLower = resumeText.toLowerCase();
  
  // Load action verbs and weak phrases
  const strongVerbs = loadActionVerbs();
  const weakPhrases = loadWeakPhrases();

  // Count strong verbs
  let strongVerbCount = 0;
  const foundStrongVerbs = [];
  
  strongVerbs.forEach(verb => {
    const regex = new RegExp(`\\b${verb}\\b`, 'gi');
    const matches = resumeLower.match(regex);
    if (matches) {
      strongVerbCount += matches.length;
      foundStrongVerbs.push(verb);
    }
  });

  // Count weak phrases
  let weakPhraseCount = 0;
  const foundWeakPhrases = [];

  weakPhrases.forEach(phrase => {
    const regex = new RegExp(phrase.toLowerCase(), 'gi');
    const matches = resumeLower.match(regex);
    if (matches) {
      weakPhraseCount += matches.length;
      foundWeakPhrases.push(phrase);
    }
  });

  // Calculate ratio
  const totalVerbs = strongVerbCount + weakPhraseCount;
  const strongVerbPercentage = totalVerbs > 0 
    ? Math.round((strongVerbCount / totalVerbs) * 100)
    : 0;

  return {
    strongVerbCount,
    weakPhraseCount,
    strongVerbPercentage,
    foundStrongVerbs: foundStrongVerbs.slice(0, 10),
    foundWeakPhrases: foundWeakPhrases.slice(0, 10),
    score: calculateActionVerbScore(strongVerbPercentage, weakPhraseCount)
  };
};

/**
 * Load strong action verbs
 */
function loadActionVerbs() {
  try {
    const filePath = path.join(__dirname, '../data/actionVerbs.json');
    const data = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.warn('Could not load action verbs, using defaults');
    return getDefaultActionVerbs();
  }
}

/**
 * Load weak phrases
 */
function loadWeakPhrases() {
  try {
    const filePath = path.join(__dirname, '../data/weakPhrases.json');
    const data = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.warn('Could not load weak phrases, using defaults');
    return getDefaultWeakPhrases();
  }
}

/**
 * Default action verbs if file not found
 */
function getDefaultActionVerbs() {
  return [
    'achieved', 'improved', 'increased', 'reduced', 'managed', 'led', 'developed',
    'created', 'implemented', 'designed', 'launched', 'delivered', 'exceeded',
    'optimized', 'streamlined', 'coordinated', 'directed', 'established',
    'executed', 'generated', 'initiated', 'negotiated', 'orchestrated',
    'pioneered', 'transformed', 'accelerated', 'spearheaded', 'revamped',
    'enhanced', 'facilitated', 'automated', 'architected', 'engineered'
  ];
}

/**
 * Default weak phrases if file not found
 */
function getDefaultWeakPhrases() {
  return [
    'responsible for', 'duties included', 'worked on', 'helped with',
    'assisted with', 'was involved in', 'participated in', 'contributed to',
    'tasked with', 'in charge of', 'handled', 'dealt with'
  ];
}

/**
 * Calculate action verb score
 */
function calculateActionVerbScore(strongPercentage, weakCount) {
  let score = strongPercentage;
  
  // Penalize for excessive weak phrases
  if (weakCount > 10) score -= 20;
  else if (weakCount > 5) score -= 10;
  
  return Math.max(0, Math.min(100, score));
}