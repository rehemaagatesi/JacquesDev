const nodemailer = require('nodemailer');

const smtpRejectUnauthorized = String(process.env.SMTP_REJECT_UNAUTHORIZED || 'true').toLowerCase() === 'true';

const transporter = nodemailer.createTransport({
  host: String(process.env.SMTP_HOST || '').trim(),
  port: Number(process.env.SMTP_PORT || 587),
  secure: String(process.env.SMTP_SECURE || 'false').toLowerCase() === 'true',
  auth: {
    user: String(process.env.SMTP_USER || '').trim(),
    pass: String(process.env.SMTP_PASS || '').trim(),
  },
  tls: {
    rejectUnauthorized: smtpRejectUnauthorized,
  },
});

module.exports = transporter;
