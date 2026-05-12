const path = require('path');
const express = require('express');
const { Resend } = require('resend');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const app = express();
const port = process.env.PORT || 3000;
const siteEmail = process.env.ENQUIRY_TO_EMAIL || 'lovespapa121@gmail.com';
const resendApiKey = process.env.RESEND_API_KEY;
const resendFromEmail = process.env.RESEND_FROM_EMAIL || 'Vinayaka Institution <onboarding@resend.dev>';
const resend = resendApiKey ? new Resend(resendApiKey) : null;
const frontendDir = path.join(__dirname, '..', 'frontend');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use((req, res, next) => {
  const allowedOrigin = process.env.FRONTEND_ORIGIN || '*';
  res.setHeader('Access-Control-Allow-Origin', allowedOrigin);
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }
  next();
});
app.use(express.static(frontendDir));

app.post('/api/enquiry', async (req, res) => {
  try {
    const { name, parent, phone, course, message } = req.body || {};

    if (!name || !phone || !course) {
      return res.status(400).json({ error: 'Name, phone, and course are required.' });
    }

    if (!resend) {
      return res.status(500).json({
        error: 'Resend is not configured yet. Set RESEND_API_KEY in backend/.env and restart the server.',
      });
    }

    const textBody = [
      'New enquiry received from Vinayaka Institution website',
      '',
      `Student Name: ${name}`,
      `Parent Name: ${parent || 'N/A'}`,
      `Mobile Number: ${phone}`,
      `Course: ${course}`,
      `Message: ${message || 'N/A'}`,
      '',
      `Submitted At: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}`,
    ].join('\n');

    const { error } = await resend.emails.send({
      from: resendFromEmail,
      to: siteEmail,
      replyTo: process.env.MAIL_REPLY_TO || undefined,
      subject: `Vinayaka Institution enquiry: ${name}`,
      text: textBody,
    });

    if (error) {
      return res.status(500).json({ error: error.message || 'Failed to send enquiry email.' });
    }

    return res.json({ ok: true });
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Failed to send enquiry email.' });
  }
});

app.get('/health', (_req, res) => {
  res.json({ ok: true });
});

app.get('*', (_req, res) => {
  res.sendFile(path.join(frontendDir, 'index.html'));
});

app.listen(port, () => {
  console.log(`Vinayaka Institution server running on http://localhost:${port}`);
});