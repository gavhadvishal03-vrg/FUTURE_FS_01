import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import nodemailer from 'nodemailer';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const DATA_DIR = path.join(__dirname, 'data');
const MESSAGES_FILE = path.join(DATA_DIR, 'messages.json');

const PORT = Number(process.env.PORT) || 5000;
const app = express();

app.use(cors());
app.use(express.json({ limit: '64kb' }));

// Lightweight in-memory rate limit (5 submissions per IP per 15 minutes)
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const rateBucket = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const entries = (rateBucket.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (entries.length >= RATE_LIMIT_MAX) {
    rateBucket.set(ip, entries);
    return true;
  }
  entries.push(now);
  rateBucket.set(ip, entries);
  return false;
}

function getTransporter() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    return null;
  }
  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 587,
    secure: Number(SMTP_PORT) === 465,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });
}

async function appendMessage(record) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  let list = [];
  try {
    const raw = await fs.readFile(MESSAGES_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) list = parsed;
  } catch {
    list = [];
  }
  list.unshift(record);
  await fs.writeFile(MESSAGES_FILE, JSON.stringify(list, null, 2), 'utf8');
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    emailConfigured: Boolean(getTransporter() && process.env.CONTACT_TO_EMAIL),
  });
});

app.post('/api/contact', async (req, res) => {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  if (isRateLimited(ip)) {
    return res.status(429).json({
      error: 'Too many messages sent recently. Please wait a few minutes and try again.',
    });
  }

  const { name = '', email = '', subject = '', message = '', website = '' } = req.body || {};

  // Honeypot check: silently acknowledge bots without storing or emailing
  if (String(website).trim().length > 0) {
    return res.status(200).json({ ok: true, emailSent: false });
  }

  const cleanName = String(name).trim().slice(0, 120);
  const cleanEmail = String(email).trim().slice(0, 180);
  const cleanSubject = String(subject).trim().slice(0, 180);
  const cleanMessage = String(message).trim().slice(0, 4000);

  if (cleanName.length < 2) {
    return res.status(400).json({ error: 'Please provide your name (at least 2 characters).' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }
  if (cleanSubject.length < 3) {
    return res.status(400).json({ error: 'Please provide a short subject line.' });
  }
  if (cleanMessage.length < 10) {
    return res.status(400).json({ error: 'Message must be at least 10 characters long.' });
  }

  const record = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name: cleanName,
    email: cleanEmail,
    subject: cleanSubject,
    message: cleanMessage,
    createdAt: new Date().toISOString(),
  };

  try {
    await appendMessage(record);
  } catch (err) {
    console.error('Failed to persist contact message:', err);
    return res.status(500).json({ error: 'Unable to save message right now.' });
  }

  let emailSent = false;
  const transporter = getTransporter();
  const recipient = process.env.CONTACT_TO_EMAIL;

  if (transporter && recipient) {
    try {
      await transporter.sendMail({
        from: process.env.CONTACT_FROM_EMAIL || process.env.SMTP_USER,
        to: recipient,
        replyTo: cleanEmail,
        subject: `[Portfolio] ${cleanSubject}`,
        text: `New message from ${cleanName} (${cleanEmail}):\n\n${cleanMessage}`,
      });
      emailSent = true;
    } catch (err) {
      console.error('Email notification failed (message still saved):', err.message);
    }
  }

  return res.status(201).json({
    ok: true,
    id: record.id,
    emailSent,
  });
});

// Serve static production build when dist/ exists
app.use(express.static(DIST_DIR));

// Safe Express 4/5 fallback for SPA routes (non-/api requests)
app.use(async (req, res, next) => {
  if (req.method !== 'GET' || req.path.startsWith('/api/')) {
    return next();
  }
  const indexHtml = path.join(DIST_DIR, 'index.html');
  try {
    await fs.access(indexHtml);
    return res.sendFile(indexHtml);
  } catch {
    return res.status(404).send('Run `npm run build` first to serve the production frontend.');
  }
});

app.listen(PORT, () => {
  console.log(`Portfolio API server running on http://localhost:${PORT}`);
});
