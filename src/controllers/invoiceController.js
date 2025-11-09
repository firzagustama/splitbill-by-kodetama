const multer = require('multer');
const path = require('path');
const fs = require('fs');
const invoiceService = require('../services/invoiceService');
const ocrService = require('../services/ocrService');

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
}

// Set up multer for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadsDir);
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });

// Function to handle invoice image upload
exports.uploadInvoice = [
    upload.single('invoiceImage'),
    async (req, res) => {
        try {
            if (!req.file) {
                return res.status(400).render('index', { error: 'No file uploaded.' });
            }

            // Read uploaded file as buffer and send to OCR service
            const filePath = req.file.path;
            const imageBuffer = fs.readFileSync(filePath);
            const originalname = req.file.originalname;

            // Send raw buffer to OCR service
            let parsedData;
            try {
                parsedData = await ocrService.processInvoiceImage(imageBuffer, originalname);
        } catch (err) {
            console.error('OCR Error:', err);
            // If OCR fails, show friendly message
            return res.status(500).render('index', { 
                error: "Could not process invoice. Please retry later.",
                details: process.env.NODE_ENV === 'development' ? err.message : undefined
            });
        }
        
        // Cleanup uploaded file
        try {
            fs.unlinkSync(req.file.path);
        } catch (e) {
            console.error('Failed to cleanup uploaded file:', e);
        }            // Calculate total from items
            if (parsedData && Array.isArray(parsedData.items)) {
                parsedData.total = parsedData.items.reduce((sum, item) => 
                    sum + ((item.price || 0) * (item.qty || 1)), 0);
            }
            
            // Render invoice view with parsed data
            return res.render('invoice', { 
                parsedData,
                error: null
            });
        } catch (err) {
            console.error('Upload handling error:', err);
            return res.render('invoice', { 
                parsedData: null,
                error: 'Could not process invoice. Please try again.'
            });
        }
    }
];

// Function to display parsed invoice data
exports.displayInvoice = (req, res) => {
    const invoiceData = req.body; // Assuming invoice data is sent in the request body
    res.render('invoice', { parsedData: invoiceData });
};

/**
 * Invoice controller
 * Renders a simple invoice review page. If you later use an in-memory store,
 * replace the placeholder logic to load the parsed invoice by id.
 */
exports.getInvoice = (req, res) => {
    // try query or param id if you later switch to /invoice/:id or /review/:id
    const id = req.query.id || req.params.id || null;

    // For now render the invoice view with no parsed invoice (friendly message)
    return res.render('invoice', {
        invoice: null,
        error: "Hmm… that doesn’t look like an invoice 😅. Try again.",
        sessionId: id
    });
};