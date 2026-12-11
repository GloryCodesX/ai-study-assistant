// services/extract.service.js
const fs = require('fs/promises');
const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');

async function extractText(file) {
  const buffer = await fs.readFile(file.path);

  if (file.mimetype === 'application/pdf') {
    return (await pdfParse(buffer)).text;
  }
  if (file.mimetype.includes('wordprocessingml')) {
    return (await mammoth.extractRawText({ buffer })).value;
  }
  return buffer.toString('utf8'); // plain text
}

module.exports = { extractText };