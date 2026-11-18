import express from 'express';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import cors from 'cors';

import aiRoutes from './routes/ai.routes.js';
import authRoutes from './routes/auth.routes.js';

const app = express();

const corsOrigin = process.env.CORS_ORIGIN || 'http://localhost:5173';
app.use(cors({
  origin: [corsOrigin, 'http://localhost:5173', 'http://127.0.0.1:5173'],
  credentials: true
}));

app.use(morgan('dev'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());

// Core API endpoints
app.use('/api/ai', aiRoutes);
app.use('/api/auth', authRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    service: 'codelab-ai-backend',
    firebase: 'configured',
    groq: 'configured',
    timestamp: new Date().toISOString()
  });
});

app.get('/', (req, res) => {
  res.json({
    name: 'CodeLab AI Trusted Backend API',
    version: '2.0.0-firebase',
    endpoints: ['/api/ai/models', '/api/ai/generate', '/api/ai/usage', '/api/auth/me', '/health']
  });
});

export default app;
