# Birds PDF Library – Assignment 3

This project is a small Node.js / Express web application that serves as a PDF library focused on bird and wildlife documents. It was built for COS 498 – Assignment 3 to demonstrate:

- PDF discovery using metadata stored outside the code
- PDF validation before sending files
- A modular routing design
- Deployment to a public server with a custom domain and HTTPS

The live site is available at: https://tessnunes.com

---

## Features

- Home page describing the PDF collection
- “Available PDFs” page listing:
  - Title
  - Short description
  - Link to view/download each PDF
- Server-side validation to prevent invalid or unsafe file paths
- Clean, responsive layout with simple card-style design
- Deployed on a Linux server using:
  - pm2 to keep the Node app running
  - Nginx as a reverse proxy
  - Certbot / Let’s Encrypt for HTTPS



## Project Structure

assignment3/
├── server.js                
├── pdfMetadata.json         
├── modules/
│   ├── pdfDiscovery.js      
│   ├── pdfValidation.js     
│   └── routing.js           
├── views/
│   ├── index.ejs            
│   └── pdfs.ejs             
├── public/
│   └── style.css           
├── package.json             
└── README.md                
