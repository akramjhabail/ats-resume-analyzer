const fs = require('fs');

/**
 * Check for ATS-unfriendly formatting
 */
exports.check = async (resumeText, filePath) => {
  const issues = [];
  let score = 100;

  // Check 1: Detect tables (common pattern)
  if (detectTables(resumeText)) {
    issues.push({
      type: 'tables',
      severity: 'high',
      message: 'Detected table-like formatting. 70% of ATS systems cannot parse tables correctly.'
    });
    score -= 30;
  }

  // Check 2: Detect multiple columns
  if (detectMultipleColumns(resumeText)) {
    issues.push({
      type: 'columns',
      severity: 'high',
      message: 'Detected multi-column layout. ATS may read text in wrong order.'
    });
    score -= 25;
  }

  // Check 3: Check for special characters
  const specialChars = detectSpecialCharacters(resumeText);
  if (specialChars.length > 0) {
    issues.push({
      type: 'special_characters',
      severity: 'low',
      message: `Found special characters that ATS might not recognize: ${specialChars.join(', ')}`
    });
    score -= 5;
  }

  // Check 4: Excessive formatting (too many bullet types)
  if (detectExcessiveFormatting(resumeText)) {
    issues.push({
      type: 'formatting',
      severity: 'medium',
      message: 'Inconsistent bullet point styles detected. Use simple • bullets.'
    });
    score -= 10;
  }

  // Check 5: Very short lines (might indicate text boxes or graphics)
  if (detectShortLines(resumeText)) {
    issues.push({
      type: 'short_lines',
      severity: 'medium',
      message: 'Detected many short lines - possible text boxes or unusual formatting.'
    });
    score -= 15;
  }

  // Check 6: File size anomaly (might indicate images)
  if (filePath) {
    const stats = fs.statSync(filePath);
    const textLength = resumeText.length;
    const ratio = stats.size / textLength;
    
    if (ratio > 50) { // Large file size vs text length = images/graphics
      issues.push({
        type: 'images',
        severity: 'high',
        message: 'File size suggests embedded images or graphics. ATS cannot read images.'
      });
      score -= 20;
    }
  }

  return {
    issues,
    score: Math.max(0, score),
    hasIssues: issues.length > 0
  };
};

/**
 * Detect table-like patterns
 */
function detectTables(text) {
  // Look for multiple tabs or excessive spacing
  const tabCount = (text.match(/\t/g) || []).length;
  const multiSpaceCount = (text.match(/\s{4,}/g) || []).length;
  
  return tabCount > 10 || multiSpaceCount > 15;
}

/**
 * Detect multiple column layout
 */
function detectMultipleColumns(text) {
  const lines = text.split('\n');
  let shortLineCount = 0;
  
  lines.forEach(line => {
    if (line.trim().length > 0 && line.trim().length < 40) {
      shortLineCount++;
    }
  });
  
  // If >30% of lines are very short, likely multi-column
  return shortLineCount > lines.length * 0.3;
}

/**
 * Detect special characters that ATS might not handle
 */
function detectSpecialCharacters(text) {
  const problematicChars = [];
  const specialCharsRegex = /[®™©§¶†‡•◦▪▫]/g;
  
  const matches = text.match(specialCharsRegex);
  if (matches) {
    const uniqueChars = [...new Set(matches)];
    return uniqueChars.slice(0, 5); // Return up to 5 examples
  }
  
  return [];
}

/**
 * Detect excessive/inconsistent formatting
 */
function detectExcessiveFormatting(text) {
  const bulletTypes = [
    (text.match(/^\s*•/gm) || []).length,
    (text.match(/^\s*-/gm) || []).length,
    (text.match(/^\s*\*/gm) || []).length,
    (text.match(/^\s*◦/gm) || []).length,
    (text.match(/^\s*→/gm) || []).length
  ];
  
  // If using more than 2 different bullet styles
  const stylesUsed = bulletTypes.filter(count => count > 0).length;
  return stylesUsed > 2;
}

/**
 * Detect unusual short lines pattern
 */
function detectShortLines(text) {
  const lines = text.split('\n').filter(line => line.trim().length > 0);
  const veryShortLines = lines.filter(line => line.trim().length < 20);
  
  // If >40% lines are very short, unusual formatting
  return veryShortLines.length > lines.length * 0.4;
}