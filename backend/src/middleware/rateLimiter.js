const rateLimit = require('express-rate-limit');

// Rate limiter: 5 requests per hour per IP
const limiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: process.env.MAX_REQUESTS_PER_HOUR || 5,
  message: {
    error: 'Too many resume uploads. Please try again in an hour.',
    limit: process.env.MAX_REQUESTS_PER_HOUR || 5,
    windowMs: 60 * 60 * 1000
  },
  standardHeaders: true, // Return rate limit info in headers
  legacyHeaders: false,
});

module.exports = limiter;