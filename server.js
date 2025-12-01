const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Set EJS as the view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files from public/ (CSS, images, etc.)
app.use(express.static(path.join(__dirname, 'public')));

// Bring in our routing module (we'll create it soon)
const setupRoutes = require('./modules/routing');
setupRoutes(app);

// 404 handler (for any route not matched above)
app.use((req, res) => {
  res.status(404).send('Page not found');
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
