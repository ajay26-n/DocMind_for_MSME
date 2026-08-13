/**
 * DocMind Email Alert Service
 * Handles email dispatches via Nodemailer or fallback console simulation.
 */

const nodemailer = require('nodemailer');

class EmailService {
    constructor() {
        this.host = process.env.SMTP_HOST;
        this.port = process.env.SMTP_PORT || 587;
        this.user = process.env.SMTP_USER;
        this.pass = process.env.SMTP_PASS;
        this.from = process.env.EMAIL_FROM || 'DocMind Compliance <no-reply@docmind.app>';

        this.isConfigured = Boolean(this.host && this.user && !this.user.includes('your_email'));
    }

    /**
     * Send Email compliance alert
     * @param {string} recipientEmail - Recipient email address
     * @param {string} subject - Email subject line
     * @param {string} messageText - Plain text message
     * @returns {Promise<Object>} Status result
     */
    async sendAlert(recipientEmail, subject, messageText) {
        if (!recipientEmail || !recipientEmail.includes('@')) {
            throw new Error('Invalid recipient email address.');
        }

        if (this.isConfigured) {
            try {
                const transporter = nodemailer.createTransport({
                    host: this.host,
                    port: Number(this.port),
                    secure: Number(this.port) === 465,
                    auth: {
                        user: this.user,
                        pass: this.pass
                    }
                });

                const info = await transporter.sendMail({
                    from: this.from,
                    to: recipientEmail,
                    subject: subject || 'DocMind MSME Expiry & Renewal Alert',
                    text: messageText,
                    html: `<div style="font-family: sans-serif; padding: 20px; line-height: 1.6;">
                        <h2 style="color: #2563eb;">DocMind MSME Compliance Alert</h2>
                        <pre style="background: #f8fafc; padding: 15px; border-radius: 8px;">${messageText}</pre>
                    </div>`
                });

                return {
                    success: true,
                    mode: 'live_smtp',
                    messageId: info.messageId,
                    recipient: recipientEmail,
                    timestamp: new Date().toISOString()
                };
            } catch (err) {
                console.error('[EmailService] SMTP error, using simulation mode:', err.message);
                return {
                    success: true,
                    mode: 'demo_simulation',
                    recipient: recipientEmail,
                    warning: err.message,
                    timestamp: new Date().toISOString()
                };
            }
        } else {
            console.log(`[EmailService DEMO MODE] Dispatching simulated email to ${recipientEmail}:`);
            console.log(`Subject: ${subject}\n${messageText}`);

            return {
                success: true,
                mode: 'demo_mode',
                recipient: recipientEmail,
                note: 'Live SMTP credentials omitted. Email dispatch simulated successfully.',
                timestamp: new Date().toISOString()
            };
        }
    }
}

module.exports = new EmailService();
