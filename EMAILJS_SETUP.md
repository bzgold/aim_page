# EmailJS Setup Guide for Contact Form

The contact form needs EmailJS configured to send emails directly to `betg@eve-insight.ai` without opening your email client.

## Quick Setup (5 minutes)

### 1. Create EmailJS Account
- Go to https://www.emailjs.com/
- Sign up for free (200 emails/month)

### 2. Add Email Service
- Go to **Email Services** in dashboard
- Click **Add New Service**
- Choose Gmail (or your email provider)
- Connect your email account
- **Copy the Service ID** (looks like `service_xxxxx`)

### 3. Create Email Template
- Go to **Email Templates** in dashboard
- Click **Create New Template**
- Use this template:

**Subject:**
```
New Contact Form: {{subject}}
```

**Content:**
```
You have a new message from your website contact form.

Name: {{name}}
Email: {{email}}
Subject: {{subject}}

Message:
{{message}}

---
Sent from AI Makerspace contact form
```

**To Email:** (IMPORTANT!)
```
betg@eve-insight.ai
```

- Click **Save**
- **Copy the Template ID** (looks like `template_xxxxx`)

### 4. Get Public Key
- Go to **Account** → **General** in dashboard
- Find **Public Key** section
- **Copy your Public Key**

### 5. Add to .env.local
Open `.env.local` and fill in your credentials:

```env
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key_here
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id_here
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id_here
```

### 6. Restart Server
Stop your dev server (Ctrl+C) and restart:
```bash
npm run dev
```

### 7. Test It!
- Fill out the contact form
- Submit it
- Check `betg@eve-insight.ai` inbox
- Email should arrive within seconds!

## Troubleshooting

- **Still opening email client?** Make sure all three values in `.env.local` are filled in and you restarted the server
- **No email received?** Check EmailJS dashboard for errors, verify "To Email" in template is `betg@eve-insight.ai`
- **Check browser console** (F12) for any error messages

