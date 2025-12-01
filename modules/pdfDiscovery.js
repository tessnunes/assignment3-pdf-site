const path = require('path');
const fs = require('fs');

// Load the metadata JSON once
const metadataPath = path.join(__dirname, '..', 'pdfMetadata.json');

function getAllPdfs() {
  // Read and parse the metadata file
  const raw = fs.readFileSync(metadataPath, 'utf-8');
  const pdfs = JSON.parse(raw);

  // Optional: you could verify that files exist here
  return pdfs;
}

module.exports = {
  getAllPdfs
};
