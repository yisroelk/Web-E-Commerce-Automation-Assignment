import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createAutomationRoutes } from './api/automationRoutes.js';
import { AutomationService } from './services/AutomationService.js';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables
dotenv.config();

// Create Express app
const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Create screenshots directory if it doesn't exist
const screenshotsDir = path.join(__dirname, '../screenshots');
if (!fs.existsSync(screenshotsDir)) {
  fs.mkdirSync(screenshotsDir, { recursive: true });
}

// Serve screenshots
app.use('/screenshots', express.static(screenshotsDir));

// Initialize services
const automationService = new AutomationService();

// Routes
app.use('/api/automation', createAutomationRoutes(automationService));

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`E-commerce URL: ${process.env.ECOMMERCE_URL}`);
});
