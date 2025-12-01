const path = require('path');
const { getAllPdfs } = require('./pdfDiscovery');
const { getValidPdfPath } = require('./pdfValidation');

function setupRoutes(app) {
  // Homepage
  app.get('/', (req, res) => {
    res.render('index', {
      title: 'PDF Library',
      intro: 'Welcome to my PDF collection website!'
    });
  });

  // List of PDFs
  app.get('/pdfs', (req, res) => {
    const pdfs = getAllPdfs();
    res.render('pdfs', { pdfs });
  });

  // Individual PDF route - view/download
  app.get('/pdfs/:filename', (req, res) => {
    const filename = req.params.filename;

    const fullPath = getValidPdfPath(filename);

    if (!fullPath) {
      return res.status(404).send('PDF not found');
    }

    res.sendFile(fullPath);
  });
}

module.exports = setupRoutes;
