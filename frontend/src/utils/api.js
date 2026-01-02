import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000, // 30 seconds timeout
  headers: {
    'Content-Type': 'multipart/form-data',
  },
});

/**
 * Analyze resume file
 * @param {File} file - Resume file (PDF, DOCX, or TXT)
 * @param {string} jobDescription - Optional job description for keyword matching
 * @returns {Promise} Analysis results
 */
export const analyzeResume = async (file, jobDescription = '') => {
  try {
    // Create FormData
    const formData = new FormData();
    formData.append('resume', file);
    
    if (jobDescription && jobDescription.trim()) {
      formData.append('jobDescription', jobDescription);
    }

    // Send request to backend
    const response = await apiClient.post('/analyze', formData);

    return response.data;
  } catch (error) {
    console.error('API Error:', error);
    
    // Handle different error types
    if (error.response) {
      // Server responded with error
      throw new Error(error.response.data.message || 'Server error occurred');
    } else if (error.request) {
      // Request made but no response
      throw new Error('Network error - please check your connection');
    } else {
      // Something else happened
      throw new Error('Failed to analyze resume');
    }
  }
};

/**
 * Get blog posts
 * @returns {Promise} List of blog posts
 */
export const getBlogPosts = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/blog`);
    return response.data;
  } catch (error) {
    console.error('Failed to fetch blog posts:', error);
    return [];
  }
};

/**
 * Get single blog post by slug
 * @param {string} slug - Blog post slug
 * @returns {Promise} Blog post content
 */
export const getBlogPost = async (slug) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/blog/${slug}`);
    return response.data;
  } catch (error) {
    console.error('Failed to fetch blog post:', error);
    throw error;
  }
};

export default {
  analyzeResume,
  getBlogPosts,
  getBlogPost,
};