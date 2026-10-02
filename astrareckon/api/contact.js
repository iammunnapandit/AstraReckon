import nodemailer from 'nodemailer'
import process from 'node:process'

const SERVICES = new Set([
  'Custom Software',
  'ERP / CRM',
  'System Integration',
  'Business Automation',
  'Website',
  'Mobile Application',
  'AI Chatbot',
  'WhatsApp Automation',
  'Other',
])

const cleanLine = (value) => String(value ?? '').replace(/[\r\n]+/g, ' ').trim()
const cleanText = (value) => String(value ?? '').trim()

function reply(res, status, data) {
  return res.status(status).json(data)
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return reply(res, 405, { error: 'Method not allowed.' })
  }

  if (!req.headers['content-type']?.toLowerCase().includes('application/json')) {
    return reply(res, 415, { error: 'Send the enquiry as JSON.' })
  }

  const body = req.body && typeof req.body === 'object' ? req.body : {}

  // Quietly accept bot submissions caught by the hidden form field.
  if (body.website) return reply(res, 200, { ok: true })

  const name = cleanLine(body.name)
  const company = cleanLine(body.company)
  const email = cleanLine(body.email)
  const phone = cleanLine(body.phone)
  const service = cleanLine(body.service)
  const message = cleanText(body.message)

  if (
    !name || name.length > 120 ||
    !email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !phone || phone.length > 40 ||
    !SERVICES.has(service) ||
    !message || message.length > 5000 ||
    company.length > 160
  ) {
    return reply(res, 400, { error: 'Please check the form fields and try again.' })
  }

  const gmailUser = process.env.GMAIL_USER
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, '')

  if (!gmailUser || !gmailAppPassword) {
    return reply(res, 503, { error: 'The contact form is being set up. Please email us directly for now.' })
  }

  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: { user: gmailUser, pass: gmailAppPassword },
    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 20000,
  })

  try {
    await transporter.sendMail({
      from: { name: 'AstraReckon Website', address: gmailUser },
      to: 'astrareckon@gmail.com',
      replyTo: { name, address: email },
      subject: `Website enquiry: ${service}`,
      text: [
        'A new enquiry was submitted through the AstraReckon website.',
        '',
        `Name: ${name}`,
        `Company: ${company || 'Not provided'}`,
        `Email: ${email}`,
        `Phone / WhatsApp: ${phone}`,
        `Service: ${service}`,
        '',
        'Message:',
        message,
      ].join('\n'),
    })

    return reply(res, 200, { ok: true })
  } catch (error) {
    console.error('Contact email delivery failed:', error?.message || 'Unknown SMTP error')
    return reply(res, 502, { error: 'We could not send your enquiry right now. Please try again or email us directly.' })
  }
}
