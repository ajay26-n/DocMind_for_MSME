/**
 * DocMind Reminder & Dispatch Router
 */

const express = require('express');
const router = express.Router();
const whatsAppService = require('../services/whatsappService');
const emailService = require('../services/emailService');
const cronScheduler = require('../services/cronScheduler');

// Send WhatsApp Expiry Alert
router.post('/send-whatsapp', async (req, res) => {
    try {
        const { recipient, messageText } = req.body;

        if (!recipient) {
            return res.status(400).json({ success: false, error: 'Recipient phone number is required.' });
        }

        const defaultMessage = messageText || '⚠️ *DocMind MSME Expiry Alert*\n\nYour license renewal deadlines are approaching. Please review your DocMind Vault.';
        const result = await whatsAppService.sendAlert(recipient, defaultMessage);

        return res.json(result);
    } catch (err) {
        console.error('[Route POST /send-whatsapp Error]:', err.message);
        return res.status(500).json({ success: false, error: err.message });
    }
});

// Send Email Expiry Alert
router.post('/send-email', async (req, res) => {
    try {
        const { recipient, subject, messageText } = req.body;

        if (!recipient) {
            return res.status(400).json({ success: false, error: 'Recipient email address is required.' });
        }

        const defaultSubject = subject || 'DocMind MSME Compliance Expiry Summary Alert';
        const defaultMessage = messageText || 'Hello, here is your compliance & license renewal update from DocMind Intelligent Vault.';

        const result = await emailService.sendAlert(recipient, defaultSubject, defaultMessage);
        return res.json(result);
    } catch (err) {
        console.error('[Route POST /send-email Error]:', err.message);
        return res.status(500).json({ success: false, error: err.message });
    }
});

// Manually trigger Cron Document Expiry Audit
router.post('/trigger-cron', async (req, res) => {
    try {
        const { documents } = req.body;
        const result = await cronScheduler.runExpiryAudit(documents || []);
        return res.json({ success: true, audit: result });
    } catch (err) {
        console.error('[Route POST /trigger-cron Error]:', err.message);
        return res.status(500).json({ success: false, error: err.message });
    }
});

// Reminder Service Health & Config Status
router.get('/status', (req, res) => {
    res.json({
        service: 'DocMind Reminder & Dispatch Engine',
        status: 'online',
        whatsapp: {
            liveConfigured: whatsAppService.isLiveConfigured,
            mode: whatsAppService.isLiveConfigured ? 'Twilio Live API' : 'Click-to-Chat Demo Mode'
        },
        email: {
            liveConfigured: emailService.isConfigured,
            mode: emailService.isConfigured ? 'SMTP Live Transport' : 'Console Simulation Mode'
        },
        timestamp: new Date().toISOString()
    });
});

module.exports = router;
