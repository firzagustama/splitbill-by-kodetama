const express = require('express');
const router = express.Router();
const invoiceController = require('../controllers/invoiceController');
const n8nController = require('../controllers/n8nController');

// Home route
router.get('/', (req, res) => {
    res.render('index');
});

// Invoice review route
router.get('/invoice', invoiceController.getInvoice);

// Upload invoice image
router.post('/upload', invoiceController.uploadInvoice);

// Add more routes as needed

module.exports = router;