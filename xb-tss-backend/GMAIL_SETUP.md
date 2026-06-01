# Gmail Setup Guide for Password Reset Emails

This guide will help you configure Gmail SMTP to send password reset emails.

## Step-by-Step Setup

### 1. Enable 2-Factor Authentication (Required)

Gmail App Passwords only work with 2-Factor Authentication enabled.

1. Go to [Google Account Security](https://myaccount.google.com/security)
2. Look for "2-Step Verification" on the left sidebar
3. Click on it and follow the prompts to enable 2-Factor Authentication
4. You'll need to verify your phone number

### 2. Generate Gmail App Password

Once 2-Factor Authentication is enabled:

1. Go back to [Google Account Security](https://myaccount.google.com/security)
2. Scroll down to find "App passwords"
3. Select:
   - **App**: Mail
   - **Device**: Windows Computer (or your device type)
4. Click "Generate"
5. Google will show you a 16-character password
6. **Copy this password** (you'll only see it once)

### 3. Update .env File

In your `xb-tss-backend/.env` file, replace the placeholders:

```
EMAIL_USER = your-actual-gmail@gmail.com
EMAIL_PASSWORD = xyzw abcd efgh ijkl
EMAIL_DEV_MODE = false
```

**Important:**
- `EMAIL_USER`: Use your complete Gmail address (e.g., `john.doe@gmail.com`)
- `EMAIL_PASSWORD`: Paste the 16-character app password exactly as provided by Google
  - Include spaces if present (they'll be trimmed automatically)
- `EMAIL_DEV_MODE`: Set to `false` to enable actual Gmail sending

### 4. Restart Your Backend Server

After updating `.env`:

```bash
npm start
```

Or if using a development server:
```bash
npm run dev
```

## Testing

1. Go to the Login page
2. Click "Forgot Password"
3. Enter a registered email address
4. You should receive a password reset email in a few seconds
5. Click the reset link in the email
6. Enter and confirm your new password

## Troubleshooting

### "Username and Password not accepted" (Error 535)

This is the most common Gmail error. Follow these steps to fix it:

**Step 1: Verify 2-Factor Authentication**
- Go to [Google Account Security](https://myaccount.google.com/security)
- Look for "2-Step Verification"
- **It MUST be enabled** (Gmail App Passwords only work with 2FA)
- If not enabled, enable it first

**Step 2: Generate a NEW App Password**
- After enabling 2FA, go back to [Google Account Security](https://myaccount.google.com/security)
- Scroll down to "App passwords"
- Select: **Mail** + **Windows Computer**
- Click "Generate"
- **Copy the password immediately** (16 characters, with spaces)

**Step 3: Update .env Correctly**

Very important - copy the password exactly as shown:

```
EMAIL_USER = your-actual-gmail@gmail.com
EMAIL_PASSWORD = xyzw abcd efgh ijkl
EMAIL_DEV_MODE = false
```

**Key points:**
- Use your COMPLETE Gmail address (e.g., `john.doe@gmail.com`)
- Paste the 16-character password exactly (spaces included)
- No extra spaces before or after the entire password
- Do NOT use your regular Gmail password

**Step 4: Restart Backend**

```bash
# Stop the current process (Ctrl+C)
# Then restart:
npm start
```

**Step 5: Test Again**

Try the forgot-password feature again. You should see in the console:
```
📧 Testing Gmail credentials...
    Email: your-email@gmail.com
    Password length: 23
✅ Gmail connection successful!
✅ Email sent successfully!
```

### Common Mistakes

❌ **Using regular Gmail password instead of App Password**
- Gmail App Password is different from your login password
- You must generate it in Account Settings

❌ **2-Factor Authentication not enabled**
- Gmail App Passwords ONLY work if 2FA is enabled
- Enable it first, then generate App Password

❌ **Extra spaces in .env file**
- ❌ WRONG: `EMAIL_PASSWORD =  xyzw abcd efgh ijkl  `
- ✅ RIGHT: `EMAIL_PASSWORD = xyzw abcd efgh ijkl`

❌ **Wrong email format**
- ❌ WRONG: `EMAIL_USER = gmail`
- ✅ RIGHT: `EMAIL_USER = your.name@gmail.com`

### "Invalid credentials" error
- ✅ Verify 2-Factor Authentication is enabled
- ✅ Check that you're using an App Password (not your regular Gmail password)
- ✅ Ensure `EMAIL_USER` is your complete Gmail address
- ✅ Check for typos in the password
- ✅ Regenerate a new App Password if you're unsure

### "Connection timeout" error
- ✅ Ensure your internet connection is stable
- ✅ Check that port 587 is not blocked by your firewall
- ✅ Try disabling VPN if you have one

### Email doesn't arrive
- ✅ Check spam/junk folder
- ✅ Verify the recipient email address is correct
- ✅ Check server logs for any error messages

### Development Mode

If you don't want to set up Gmail yet, use development mode:

```
EMAIL_DEV_MODE = true
```

In dev mode:
- Emails are NOT sent
- Reset link is logged to the server console
- Copy the link from console and paste in browser

## Security Notes

⚠️ **Never commit `.env` file to version control!**
- Add `.env` to `.gitignore`
- Keep your App Password private

## Alternative: Using Less Secure Apps (Not Recommended)

If you can't or don't want to use App Passwords:

1. Go to [Less Secure App Access](https://myaccount.google.com/lesssecureapps)
2. Turn on "Allow less secure apps"
3. Use your regular Gmail password instead of an App Password

**Note:** This method is less secure and Google may block it. App Passwords are recommended.

## Need Help?

- [Gmail Security Help](https://support.google.com/accounts/answer/185833)
- [Nodemailer Gmail Configuration](https://nodemailer.com/smtp/gmail/)
