# Contact Notification System

## Overview
The GS Kiyanzi TSS now supports multi-channel contact notifications with fallback mechanisms. Students can be contacted via email or phone, with automatic fallback to phone contact when email fails.

## Features Added

### 1. Phone/Mobile Field Support
Added phone and mobile contact fields to:
- `Student` model - for storing student phone contact
- `StudentRequest` model - for capturing phone during admission request
- `User` model - for general user phone contact

### 2. Contact Notification Utility
New module: `server/utils/contactNotification.js`

**Functions:**
- `notifyStudent()` - Send notifications via email with phone fallback
- `notifyAdmissionRequestReceived()` - Notify when admission request is received
- `notifyAdmissionDecision()` - Notify admission approval/rejection
- `notifyStudentGeneral()` - Generic student notification

**Notification Flow:**
1. Attempts to send notification via email
2. If email fails or not available, logs phone contact for manual follow-up
3. Returns notification status and contact methods used

### 3. API Updates

#### POST /api/students/requests
**New Fields in Request Body:**
```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "password": "secure_password",
  "parentName": "Jane Doe",
  "parentContact": "0700000000",
  "phone": "0700000001",          // NEW: Student phone
  "mobile": "0711111111",         // NEW: Student mobile
  "address": "123 Main St",
  "program": "Form 1",
  "year": 2026
}
```

**Response:**
```json
{
  "message": "Request submitted to Admin. You will be contacted on the number provided.",
  "requestId": "...",
  "notification": {
    "timestamp": "2026-03-04T10:30:00Z",
    "contactedVia": [
      {
        "method": "email",
        "contact": "john@example.com",
        "status": "sent"
      }
    ],
    "status": "sent"
  }
}
```

#### PATCH /api/students/requests/:id/review
**Updated Response:**
```json
{
  "message": "Request approved. Contact student via 0711111111.",
  "notification": {
    "contactedVia": [
      {
        "method": "email|phone",
        "contact": "...",
        "status": "sent|logged"
      }
    ],
    "status": "sent|logged_for_followup"
  },
  "request": {
    "fullName": "John Doe",
    "email": "john@example.com",
    "parentContact": "0700000000",
    "phone": "0700000001",         // NEW
    "mobile": "0711111111",        // NEW
    "status": "approved|rejected"
  }
}
```

#### POST /api/students (Create student directly)
**New Fields:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "secure_password",
  "studentId": "STD001",
  "class": "Form 1",
  "phone": "0700000001",           // NEW
  "mobile": "0711111111",          // NEW
  "parentName": "Jane Doe",
  "parentContact": "0700000000",
  "address": "123 Main St",
  "enrollmentYear": 2026
}
```

## How It Works

### Email Sending
1. When a notification is triggered, system attempts to send email
2. Requires valid SMTP configuration in `.env`:
   - `SMTP_HOST` - SMTP server address
   - `SMTP_PORT` - SMTP port (usually 587)
   - `SMTP_USER` - Email address
   - `SMTP_PASS` - App-specific password (for Gmail)
   - `SMTP_FROM` - Sender display name and email
   - `SMTP_REJECT_UNAUTHORIZED` - Leave as `true` for normal providers; set to `false` only for local/self-signed SMTP in development

### Phone Fallback
1. If email sending fails, system logs phone contact
2. Contact details are logged to console with notification details
3. Admin can manually follow up via the logged phone number

### Gmail Setup (Recommended)
1. Enable 2-Factor Authentication on Gmail account
2. Generate App Password:
   - Go to https://myaccount.google.com/apppasswords
   - Select Mail and Windows Computer
   - Copy the generated password
3. Update `.env`:
   ```
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-app-password-here
   ```

## Current Configuration

### .env Settings
```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=nkinzingabo3322@gmail.com
SMTP_PASS=ABCD123!
SMTP_FROM="GS Kiyanzi TSS <nkinzingabo3322@gmail.com>"
SMTP_REJECT_UNAUTHORIZED=true
```

**Note:** The current password `ABCD123!` may need to be updated with a valid Gmail App Password if emails are not being sent.

## Troubleshooting

### Emails Not Sending
1. Check SMTP credentials in `.env`
2. For Gmail, ensure App Password is used (not regular password)
3. Check server logs for specific error messages
4. Verify SMTP_USER and SMTP_PASS are not placeholders
5. If you are testing against a local SMTP server with a self-signed certificate, set `SMTP_REJECT_UNAUTHORIZED=false`

### Phone Contact Fallback
1. Phone numbers are logged to console automatically
2. Check server console output for logged contacts
3. Use the logged phone number to manually contact student

## Future Enhancements
- SMS integration (Twilio, Nexmo, etc.)
- WhatsApp notifications
- Push notifications
- Notification delivery tracking and status
