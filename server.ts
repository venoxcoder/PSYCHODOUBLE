import express from 'express';
import { fileURLToPath } from 'url';
import path from 'path';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

// API chat endpoint for AI Virtual Person simulation
app.post('/api/chat', async (req, res) => {
  try {
    const { personaName, personaRole, personaCharacter, userMessage, conversationHistory, language } = req.body;

    if (!ai) {
      return res.status(500).json({ error: 'GEMINI_API_KEY is not configured on the server.' });
    }

    const systemInstruction = `You are a professional roleplay simulation persona in the PSYCHO-DOUBLE communication training platform.
Persona Name: ${personaName}
Role: ${personaRole}
Character & Traits: ${personaCharacter}
Language: ${language || 'uz'}

Instructions:
1. Stay strictly in character. Respond naturally to the user's message as this persona.
2. Reflect your emotional state (tension, trust, anxiety, or aggression) realistically based on how respectful, empathetic, and clear the user's communication is.
3. Keep responses concise (2-4 sentences), realistic, and emotionally consistent.
4. If the user's communication is de-escalating and empathetic, gradually lower your tension and increase trust. If the user is aggressive or formal/cold, maintain or increase tension.
5. Respond in the requested language (${language || 'uz'}).`;

    const chatHistory = (conversationHistory || []).map((msg: { sender: string; text: string }) => ({
      role: msg.sender === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }],
    }));

    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction,
        temperature: 0.7,
      },
      history: chatHistory,
    });

    const result = await chat.sendMessage({ message: userMessage });
    const replyText = result.text || (result as any).response?.text?.() || '...';

    res.json({ reply: replyText });
  } catch (error: any) {
    console.error('Gemini chat API error:', error);
    res.status(500).json({ error: error.message || 'Failed to generate response from AI persona.' });
  }
});

// Vite middleware integration for development
if (process.env.NODE_ENV !== 'production') {
  const { createServer: createViteServer } = await import('vite');
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });
  app.use(vite.middlewares);
} else {
  const distPath = path.resolve(__dirname, 'dist');
  app.use(express.static(distPath));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`PSYCHO-DOUBLE 2.0 server running on http://localhost:${port}`);
});
