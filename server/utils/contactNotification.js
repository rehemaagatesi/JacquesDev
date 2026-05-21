const { sendEmail } = require('./sendEmail');

/**
 * Send notification via preferred contact method (email or phone)
 * Attempts email first, then falls back to phone notification logging
 */
async function notifyStudent({
  toEmail,
  phone,
  mobile,
  fullName,
  subject,
  message,
  htmlContent,
}) {
  const notificationLog = {
    timestamp: new Date(),
    contactedVia: [],
    status: 'pending',
    errors: [],
  };

  // Try email first
  let emailSent = false;
  if (toEmail) {
    try {
      await sendEmail(
        toEmail,
        subject,
        htmlContent || `<p>${message}</p>`
      );
      emailSent = true;
      notificationLog.contactedVia.push({
        method: 'email',
        contact: toEmail,
        status: 'sent',
        timestamp: new Date(),
      });
      console.log(`[Notification] Email sent to ${toEmail}`);
    } catch (emailError) {
      notificationLog.errors.push({
        method: 'email',
        error: emailError.message,
      });
      console.error(
        `[Notification] Email failed for ${fullName} (${toEmail}):`,
        emailError.message
      );
    }
  }

  // Fallback to phone contact
  const contactPhone = mobile || phone;
  if (contactPhone && !emailSent) {
    // Log phone contact attempt (for future SMS integration)
    notificationLog.contactedVia.push({
      method: 'phone',
      contact: contactPhone,
      status: 'logged',
      timestamp: new Date(),
      note: 'Phone contact logged for manual follow-up',
    });
    console.log(
      `[Notification] Phone contact logged for ${fullName}: ${contactPhone}`
    );
    console.log(`[Notification] Message: ${message}`);
  }

  // Set overall status
  if (emailSent) {
    notificationLog.status = 'sent';
  } else if (notificationLog.contactedVia.length > 0) {
    notificationLog.status = 'logged_for_followup';
  } else {
    notificationLog.status = 'failed';
  }

  return notificationLog;
}

/**
 * Send admission approval/rejection notification
 */
async function notifyAdmissionDecision({
  toEmail,
  phone,
  mobile,
  fullName,
  action, // 'approve' or 'reject'
  adminReply,
  appPortalUrl = 'http://localhost:5173/login',
}) {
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

  const htmlContent = `
    <p>Hello ${fullName},</p>
    <p>${statusLine}</p>
    <p>${startLine}</p>
    ${adminReply ? `<p><strong>Admin message:</strong> ${adminReply}</p>` : ''}
    <p>GS Kiyanzi TSS</p>
  `;

  const message = `${statusLine} ${startLine}${adminReply ? ` Admin says: ${adminReply}` : ''}`;

  return notifyStudent({
    toEmail,
    phone,
    mobile,
    fullName,
    subject,
    message,
    htmlContent,
  });
}

/**
 * Send admission request received notification
 */
async function notifyAdmissionRequestReceived({
  toEmail,
  phone,
  mobile,
  fullName,
}) {
  const htmlContent = `
    <p>Hello ${fullName},</p>
    <p>Your admission account request has been received and sent to Admin for review.</p>
    <p>We will send you another email once your request is approved or rejected.</p>
    <p>GS Kiyanzi TSS</p>
  `;

  const message =
    'Your admission request has been received and is being reviewed by the administration.';

  return notifyStudent({
    toEmail,
    phone,
    mobile,
    fullName,
    subject: 'Admission request received - GS Kiyanzi TSS',
    message,
    htmlContent,
  });
}

/**
 * Send general student notification
 */
async function notifyStudentGeneral({
  toEmail,
  phone,
  mobile,
  fullName,
  subject,
  message,
  htmlContent,
}) {
  return notifyStudent({
    toEmail,
    phone,
    mobile,
    fullName,
    subject,
    message,
    htmlContent,
  });
}

module.exports = {
  notifyStudent,
  notifyAdmissionDecision,
  notifyAdmissionRequestReceived,
  notifyStudentGeneral,
};
