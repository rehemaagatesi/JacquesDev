const transporter = require('./email');
const { sendEmail } = require('../utils/sendEmail');
const {
  notifyStudent,
  notifyAdmissionDecision,
  notifyAdmissionRequestReceived,
  notifyStudentGeneral,
} = require('../utils/contactNotification');

function getMailerConfig() {
  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = Number(process.env.SMTP_PORT || 587);
  const smtpSecure = String(process.env.SMTP_SECURE || 'false').toLowerCase() === 'true';
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const smtpFrom = process.env.SMTP_FROM || smtpUser || 'no-reply@gskiyanzi.local';
  const appPortalUrl = process.env.APP_PORTAL_URL || 'http://localhost:5173/login';

  return {
    smtpHost,
    smtpPort,
    smtpSecure,
    smtpUser,
    smtpPass,
    smtpFrom,
    appPortalUrl,
  };
}

function hasValidMailerConfig() {
  const cfg = getMailerConfig();
  const missingCore = !(cfg.smtpHost && cfg.smtpUser && cfg.smtpPass);
  if (missingCore) return false;
  const placeholderUser = String(cfg.smtpUser).includes('your-email');
  const placeholderPass = String(cfg.smtpPass).includes('your-app-password');
  return !(placeholderUser || placeholderPass);
}

function getTransporter() {
  if (!hasValidMailerConfig()) return null;
  return transporter;
}

async function verifyMailerConnection() {
  const tx = getTransporter();
  if (!tx) {
    return { enabled: false, ok: false, message: 'Mailer disabled (SMTP config missing)' };
  }

  try {
    await tx.verify();
    return { enabled: true, ok: true, message: 'Mailer connected successfully' };
  } catch (err) {
    const isSelfSigned = String(err.message || '').toLowerCase().includes('self-signed certificate');
    const allowSelfSignedHint = isSelfSigned
      ? ' For local SMTP servers with self-signed certificates, set SMTP_REJECT_UNAUTHORIZED=false in server/.env.'
      : '';

    return {
      enabled: true,
      ok: false,
      message: `Mailer verification failed: ${err.message}.${allowSelfSignedHint}`.trim(),
    };
  }
}

async function sendAdmissionRequestReceivedEmail({ toEmail, fullName }) {
  if (!getTransporter()) return false;
  const html = `
    <p>Hello ${fullName},</p>
    <p>Your admission account request has been received and sent to Admin for review.</p>
    <p>We will send you another email once your request is approved or rejected.</p>
    <p>GS Kiyanzi TSS</p>
  `;

  await sendEmail(toEmail, 'Admission request received - GS Kiyanzi TSS', html);

  return true;
}

async function sendAdmissionReviewEmail({ toEmail, fullName, action, adminReply }) {
  if (!getTransporter()) return false;
  const { appPortalUrl } = getMailerConfig();

  const approved = action === 'approve';
  const subject = approved
    ? 'Admission approved - Start your account at GS Kiyanzi TSS'
    : 'Admission update - GS Kiyanzi TSS';

  const statusLine = approved
    ? 'Your admission request has been approved.'
    : 'Your admission request has been rejected.';

  const startLine = approved
    ? `You can now get started by logging in here: ${appPortalUrl}`
    : 'Please contact the school administration for further guidance.';

  const html = `
    <p>Hello ${fullName},</p>
    <p>${statusLine}</p>
    <p>${startLine}</p>
    ${adminReply ? `<p><strong>Admin message:</strong> ${adminReply}</p>` : ''}
    <p>GS Kiyanzi TSS</p>
  `;

  await sendEmail(toEmail, subject, html);

  return true;
}

module.exports = {
  getMailerConfig,
  hasValidMailerConfig,
  verifyMailerConnection,
  sendAdmissionRequestReceivedEmail,
  sendAdmissionReviewEmail,
  notifyStudent,
  notifyAdmissionDecision,
  notifyAdmissionRequestReceived,
  notifyStudentGeneral,
};
