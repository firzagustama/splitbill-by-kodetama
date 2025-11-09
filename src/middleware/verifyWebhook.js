exports.verifyWebhook = (req, res, next) => {
    const signature = req.headers['x-n8n-signature'];
    const expectedSignature = process.env.N8N_WEBHOOK_SIGNATURE; // Ensure this is set in your .env file

    if (!signature || signature !== expectedSignature) {
        return res.status(403).json({ message: 'Forbidden: Invalid signature' });
    }

    next();
};