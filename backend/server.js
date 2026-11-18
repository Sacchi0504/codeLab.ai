import 'dotenv/config';
import http from 'http';
import app from './app.js';

const port = process.env.PORT || 3000;
const server = http.createServer(app);

server.listen(port, () => {
  console.log(`[CodeLab AI Backend] Server running on http://localhost:${port}`);
  console.log(`[CodeLab AI Backend] Primary Persistence: Firebase Firestore`);
  console.log(`[CodeLab AI Backend] AI Inference Engine: Groq Cloud API`);
});
