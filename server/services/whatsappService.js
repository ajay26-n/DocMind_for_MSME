/**
 * DocMind WhatsApp Alert Service
 * Handles live WhatsApp message dispatches via Twilio or fallback click-to-chat url generation.
 */

class WhatsAppService {
    constructor() {
        this.accountSid = process.env.TWILIO_ACCOUNT_SID;
        this.authToken = process.env.TWILIO_AUTH_TOKEN;
        this.fromNumber = process.env.TWILIO_WHATSAPP_NUMBER || 'whatsapp:+14155238886';
        
        this.isLiveConfigured = Boolean(this.accountSid && this.authToken && !this.accountSid.includes('your_twilio'));
    }

    /**
     * Send WhatsApp compliance alert
     * @param {string} recipientPhone - Phone number with country code (e.g., +91 9876543210)
     * @param {string} messageText - Alert body text
     * @returns {Promise<Object>} Status result
     */
    async sendAlert(recipientPhone, messageText) {
        const cleanNumber = recipientPhone.replace(/\D/g, '');
        
        if (!cleanNumber || cleanNumber.length < 7) {
            throw new Error('Invalid phone number provided. Must include country code.');
        }

        const formattedTo = `whatsapp:+${cleanNumber}`;
        const waLink = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(messageText)}`;

        if (this.isLiveConfigured) {
            try {
                // Dynamic import of twilio if configured
                const twilio = require('twilio');
                const client = twilio(this.accountSid, this.authToken);

                const response = await client.messages.create({
                    from: this.fromNumber,
                    to: formattedTo,
                    body: messageText
                });

                return {
                    success: true,
                    mode: 'live_twilio',
                    messageId: response.sid,
                    recipient: formattedTo,
                    timestamp: new Date().toISOString()
                };
            } catch (err) {
                console.error('[WhatsAppService] Live API dispatch failed, falling back to simulated link:', err.message);
                return {
                    success: true,
                    mode: 'fallback_link',
                    waLink,
                    recipient: formattedTo,
                    warning: err.message,
                    timestamp: new Date().toISOString()
                };
            }
        } else {
            console.log(`[WhatsAppService DEMO MODE] Pre-formatted dispatch ready for +${cleanNumber}:`);
            console.log(messageText);

            return {
                success: true,
                mode: 'demo_mode',
                recipient: formattedTo,
                waLink,
                note: 'Live Twilio credentials not found. Returning ready-to-launch WhatsApp link.',
                timestamp: new Date().toISOString()
            };
        }
    }
}

module.exports = new WhatsAppService();
