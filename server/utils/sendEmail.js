const transporter = require('../config/email');

const sendEmail = async (to, subject, html) => {
  try {
    const info = await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to,
      subject,
      html,
    });

    console.log('Email sent:', info.response);
    return info;
  } catch (error) {
    console.error('Full Email Error:', error);
    throw error;
  }
};

module.exports = { sendEmail };
