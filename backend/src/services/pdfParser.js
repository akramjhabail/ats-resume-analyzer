const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');
const fs = require('fs');

/**
 * Extract text from uploaded file based on type
 */
exports.extractText = async (filePath, mimeType) => {
  try {
    if (mimeType === 'application/pdf') {
      return await extractFromPDF(filePath);
    } else if (mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
      return await extractFromDOCX(filePath);
    } else if (mimeType === 'text/plain') {
      return await extractFromTXT(filePath);
    } else {
      throw new Error('Unsupported file type');
    }
  } catch (error) {
    console.error('Text extraction error:', error);
    throw new Error('Failed to extract text from file. Please ensure it is a valid, readable document.');
  }
};

/**
 * Extract text from PDF
 */
async function extractFromPDF(filePath) {
  const dataBuffer = fs.readFileSync(filePath);
  const data = await pdfParse(dataBuffer);
  return data.text;
}

/**
 * Extract text from DOCX
 */
async function extractFromDOCX(filePath) {
  const result = await mammoth.extractRawText({ path: filePath });
  return result.value;
}

/**
 * Extract text from TXT
 */
async function extractFromTXT(filePath) {
  return fs.readFileSync(filePath, 'utf8');
}