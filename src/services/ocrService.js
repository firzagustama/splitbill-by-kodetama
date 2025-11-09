const axios = require('axios');
const FormData = require('form-data');
const n8nWebhookUrl = process.env.N8N_WEBHOOK_URL;

/**
 * Process invoice image through n8n webhook
 * @param {Buffer} imageBuffer - Raw image buffer
 * @param {string} filename - Original filename
 * @returns {Promise<Object>} Parsed invoice data
 */
async function processInvoiceImage(imageBuffer, filename) {
    try {
        // Create multipart form data
        const form = new FormData();
        form.append('file', imageBuffer, {
            filename: filename,
            contentType: 'image/jpeg', // Adjust based on actual file type
        });

        // Send multipart request to n8n
        const response = await axios.post(n8nWebhookUrl, form, {
            headers: {
                ...form.getHeaders(),
                'Accept': 'application/json',
            },
            maxContentLength: Infinity,
            maxBodyLength: Infinity
        });

        // Expected response format from n8n:
        // { success: true, data: { items: [], vendor: string, total: number } }
        if (response.data && response.data.success) {
            return response.data.data;
        }

        throw new Error('Invalid response format from OCR service');
    } catch (error) {
        console.error('Error processing invoice image:', error.response?.data || error.message);
        throw new Error('Failed to process invoice image');
    }
}

module.exports = {
    processInvoiceImage
};