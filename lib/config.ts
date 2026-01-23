// Cal.com Configuration
export const calConfig = {
  username: process.env.NEXT_PUBLIC_CAL_USERNAME || 'eve.ai',
  eventSlug: process.env.NEXT_PUBLIC_CAL_EVENT_SLUG || 'consultation',
}

// EmailJS Configuration
// To set up EmailJS:
// 1. Create a free account at https://www.emailjs.com/
// 2. Create an email service (Gmail, Outlook, etc.)
// 3. Create an email template with variables: {{name}}, {{email}}, {{subject}}, {{message}}
// 4. Get your Public Key, Service ID, and Template ID
// 5. Add them to your .env.local file as:
//    NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
//    NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
//    NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id

export const emailConfig = {
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || '',
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || '',
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || '',
  recipients: {
    // Add your recipient emails here
    primary: 'betsy@aimakerspace.io',
  },
} as const

