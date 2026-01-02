/**
 * Detect quantifiable achievements in resume
 */
exports.detect = async (resumeText) => {
  const lines = resumeText.split('\n').filter(line => line.trim().length > 0);
  
  let totalBullets = 0;
  let quantifiedBullets = 0;
  const achievements = [];

  // Patterns for numbers, percentages, dollar amounts, time frames
  const numberPatterns = [
    /\d+%/g,                           // Percentages: 30%
    /\$[\d,]+/g,                       // Dollar amounts: $50,000
    /\d+[kKmMbB]/g,                    // Abbreviated numbers: 5K, 2M
    /\b\d+\s*(hours?|days?|weeks?|months?|years?)\b/gi,  // Time: 5 hours, 2 years
    /\b\d+[\s-]*(person|member|employee|client|customer|user)s?\b/gi, // People: 10 members
    /increased|improved|reduced|grew|boosted|achieved|delivered.*?\d+/gi, // Action + number
    /\b\d+\+?\b/g                      // Plain numbers: 15, 20+
  ];

  lines.forEach(line => {
    // Check if line is a bullet point
    const isBullet = /^[\s•\-\*\+◦]/.test(line) || 
                     line.match(/^\s*\d+\./) || 
                     line.length > 30; // Long lines likely job descriptions

    if (isBullet) {
      totalBullets++;

      // Check if contains quantifiable data
      let hasNumber = false;
      numberPatterns.forEach(pattern => {
        if (pattern.test(line)) {
          hasNumber = true;
        }
      });

      if (hasNumber) {
        quantifiedBullets++;
        // Extract the achievement
        const achievement = line.trim().substring(0, 150); // First 150 chars
        achievements.push(achievement);
      }
    }
  });

  const quantificationRate = totalBullets > 0 
    ? Math.round((quantifiedBullets / totalBullets) * 100)
    : 0;

  return {
    totalBullets,
    quantifiedBullets,
    quantificationRate,
    achievements: achievements.slice(0, 5), // Return top 5 examples
    score: calculateAchievementScore(quantificationRate)
  };
};

/**
 * Calculate achievement score based on quantification rate
 */
function calculateAchievementScore(quantificationRate) {
  if (quantificationRate >= 60) return 100;
  if (quantificationRate >= 40) return 75;
  if (quantificationRate >= 25) return 50;
  if (quantificationRate >= 10) return 25;
  return 0;
}