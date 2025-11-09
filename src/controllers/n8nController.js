const { v4: uuidv4 } = require('uuid');

// In-memory store for processed invoices
const processedInvoices = new Map();

/**
 * Handle webhook response from n8n after invoice processing
 */
exports.handleInvoiceWebhook = async (req, res) => {
    try {
        const invoiceData = req.body;
        
        // Validate required fields
        if (!invoiceData.items || !Array.isArray(invoiceData.items) || !invoiceData.fee) {
            throw new Error('Invalid invoice data format');
        }

        // Generate a session ID for this invoice
        const sessionId = uuidv4();

        // Normalize the data structure
        const normalizedInvoice = {
            sessionId,
            items: invoiceData.items.map(item => ({
                name: item.name,
                price: Number(item.price || 0),
                qty: Number(item.qty || 1),
                shared: false, // will be set by users later
                splitCount: 1  // will be set by users later
            })),
            summary: {
                subTotal: Number(invoiceData.subTotal || 0),
                tax: Number(invoiceData.fee.tax || 0),
                service: Number(invoiceData.fee.service || 0),
                total: Number(invoiceData.total || 0)
            },
            metadata: {
                isInvoice: Boolean(invoiceData.isInvoice),
                reason: invoiceData.reason || '',
                createdAt: new Date().toISOString()
            },
            splits: [] // will store user split decisions
        };

        // Store in memory
        processedInvoices.set(sessionId, normalizedInvoice);

        // Send success response with session ID
        res.status(200).json({
            success: true,
            sessionId,
            message: 'Invoice processed successfully'
        });

    } catch (error) {
        console.error('Error processing n8n webhook:', error);
        res.status(400).json({
            success: false,
            error: error.message
        });
    }
};

/**
 * Get processed invoice data by session ID
 */
exports.getProcessedInvoice = (sessionId) => {
    return processedInvoices.get(sessionId);
};

/**
 * Update split information for an invoice
 */
exports.updateInvoiceSplit = (sessionId, itemUpdates) => {
    const invoice = processedInvoices.get(sessionId);
    if (!invoice) return false;

    // Update items with split information
    invoice.items = invoice.items.map(item => {
        const update = itemUpdates.find(u => u.name === item.name);
        if (update) {
            return {
                ...item,
                shared: update.shared,
                splitCount: update.splitCount
            };
        }
        return item;
    });

    processedInvoices.set(sessionId, invoice);
    return true;
};