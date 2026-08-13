/**
 * DocMind Server - Node.js Express Backend
 * Controls WhatsApp/Email Dispatches, Expiry Audit Cron Scheduling, and REST APIs.
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const reminderRoutes = require('./routes/reminderRoutes');
const cronScheduler = require('./services/cronScheduler');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({
        status: 'UP',
        app: 'DocMind Intelligent Compliance Vault Backend',
        version: '1.0.0',
        environment: process.env.NODE_ENV || 'development',
        uptime: process.uptime(),
        timestamp: new Date().toISOString()
    });
});

// Mount Routes
app.use('/api/reminders', reminderRoutes);

// 404 Handler
app.use((req, res) => {
    res.status(404).json({ error: 'Endpoint not found' });
});

// Start Server
app.listen(PORT, () => {
    console.log(`=======================================================`);
    console.log(`🚀 DocMind Backend Server running on http://localhost:${PORT}`);
    console.log(`📋 Health Check: http://localhost:${PORT}/api/health`);
    console.log(`📱 Reminder API: http://localhost:${PORT}/api/reminders/status`);
    console.log(`=======================================================`);

    // Initialize Cron Scheduler
    cronScheduler.init();
});
