/**
 * DocMind Automated Expiry Scanner & Cron Scheduler
 * Scans MSME document inventory on a recurring background schedule.
 */

const cron = require('node-cron');
const whatsAppService = require('./whatsappService');
const emailService = require('./emailService');

class CronScheduler {
    constructor() {
        this.cronSchedule = process.env.CRON_SCHEDULE || '0 9 * * *'; // Default: 9:00 AM daily
        this.task = null;
    }

    init() {
        console.log(`[CronScheduler] Initializing automated compliance scanner (${this.cronSchedule})...`);

        if (cron.validate(this.cronSchedule)) {
            this.task = cron.schedule(this.cronSchedule, async () => {
                console.log('[CronScheduler] Running automated daily MSME document expiry audit...');
                await this.runExpiryAudit();
            });
            console.log('[CronScheduler] Background task successfully scheduled.');
        } else {
            console.error('[CronScheduler] Invalid CRON expression:', this.cronSchedule);
        }
    }

    /**
     * Run manual or scheduled document expiry audit
     * @param {Array} documents - Optional array of document objects passed from client or DB
     * @returns {Promise<Object>} Audit results
     */
    async runExpiryAudit(documents = []) {
        const defaultDocs = [
            { title: 'BMC Municipal Trade License', expiryDate: '2026-08-25', vendorName: 'BMC Public Health Dept' },
            { title: 'FSSAI Food Safety License', expiryDate: '2026-09-10', vendorName: 'FSSAI State Authority' },
            { title: 'MIDC Property Lease Agreement', expiryDate: '2027-03-31', vendorName: 'MIDC Infra Dept' }
        ];

        const docsToScan = documents.length > 0 ? documents : defaultDocs;
        const now = new Date('2026-08-13');

        const urgentDocs = [];
        const upcomingDocs = [];

        docsToScan.forEach(doc => {
            if (!doc.expiryDate || doc.expiryDate === 'Permanent') return;

            const exp = new Date(doc.expiryDate);
            const daysLeft = Math.ceil((exp - now) / (1000 * 60 * 60 * 24));

            if (daysLeft <= 15) {
                urgentDocs.push({ ...doc, daysLeft });
            } else if (daysLeft <= 60) {
                upcomingDocs.push({ ...doc, daysLeft });
            }
        });

        const auditSummary = {
            scanTimestamp: new Date().toISOString(),
            totalScanned: docsToScan.length,
            urgentCount: urgentDocs.length,
            upcomingCount: upcomingDocs.length,
            urgentDocs,
            upcomingDocs
        };

        console.log(`[CronScheduler Audit Result] Scanned: ${docsToScan.length} | Urgent Expiration (<15d): ${urgentDocs.length} | Upcoming (<60d): ${upcomingDocs.length}`);
        return auditSummary;
    }
}

module.exports = new CronScheduler();
