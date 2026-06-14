const pdf = require('pdf-parse');
const fs = require('fs');
const path = require('path');

/**
 * Extract text content from PDF files
 * @param {string} filePath - Path to the PDF file
 * @returns {Promise<string>} - Extracted text content
 */
const extractTextFromPDF = async (filePath) => {
  try {
    const dataBuffer = fs.readFileSync(filePath);
    const data = await pdf(dataBuffer);
    return data.text;
  } catch (error) {
    throw new Error(`Error extracting text from PDF: ${error.message}`);
  }
};

/**
 * Extract text content from DOCX files
 * @param {string} filePath - Path to the DOCX file
 * @returns {Promise<string>} - Extracted text content
 */
const extractTextFromDOCX = async (filePath) => {
  // To enable DOCX support:
  // 1. Run: npm install mammoth
  // 2. Uncomment the following code:
  /*
  const mammoth = require('mammoth');
  const result = await mammoth.extractRawText({ path: filePath });
  return result.value;
  */
  
  throw new Error('DOCX support requires the "mammoth" package. Please install it or upload your resume as a PDF.');
};

/**
 * Extract text from uploaded resume file
 * @param {Object} file - Multer file object
 * @returns {Promise<string>} - Extracted text content
 */
const extractResumeText = async (file) => {
  const fileExtension = path.extname(file.originalname).toLowerCase();
  
  switch (fileExtension) {
    case '.pdf':
      return await extractTextFromPDF(file.path);
    case '.docx':
      return await extractTextFromDOCX(file.path);
    default:
      throw new Error(`Unsupported file format: ${fileExtension}. Please upload PDF or DOCX files.`);
  }
};

/**
 * Clean and normalize extracted text
 * @param {string} text - Raw extracted text
 * @returns {string} - Cleaned text
 */
const cleanText = (text) => {
  return text
    .replace(/\s+/g, ' ') // Replace multiple spaces with single space
    .replace(/\n+/g, '\n') // Replace multiple newlines with single newline
    .trim();
};

module.exports = {
  extractResumeText,
  cleanText
};
