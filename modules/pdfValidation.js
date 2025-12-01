const path = require('path');
const fs = require('fs');

function getValidPdfPath(filename) {
  // Only allow basic filenames, no slashes
  if (filename.includes('/') || filename.includes('\\')) {
    return null;
  }

  // Build the full path inside the pdfs folder
  const pdfsDir = path.join(__dirname, '..', 'pdfs');
  const fullPath = path.join(pdfsDir, filename);

  // Make sure the fullPath is still within pdfsDir (no path traversal)
  if (!fullPath.startsWith(pdfsDir)) {
    return null;
  }

  // Check if the file exists
  if (!fs.existsSync(fullPath)) {
    return null;
  }

  return fullPath;
}

module.exports = {
  getValidPdfPath
};
