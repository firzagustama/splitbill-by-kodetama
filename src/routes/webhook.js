const express = require('express');
const router = express.Router();
const n8nController = require('../controllers/n8nController');
const verifyWebhook = require('../middleware/verifyWebhook');

// Webhook endpoint for n8n to send processed invoice data
router.post('/process-invoice', verifyWebhook.verifyWebhook, n8nController.handleInvoiceWebhook);

module.exports = router;