import { NextApiRequest, NextApiResponse } from 'next';
import nodemailer from 'nodemailer';

interface NewsletterRequest {
  email: string;
  name: string;
  consent: boolean;
}

interface NewsletterResponse {
  success: boolean;
  message?: string;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<NewsletterResponse>
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  const { email, name, consent } = req.body as NewsletterRequest;

  // Validate required fields
  if (!email || !name || !consent) {
    return res.status(400).json({
      success: false,
      message: 'Email, name and consent are required',
    });
  }

  try {
    // Create transporter
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // Admin notification email
    const adminMailOptions = {
      from: process.env.SMTP_FROM,
      to: process.env.ADMIN_EMAIL,
      subject: 'New Newsletter Subscription',
      text: `New newsletter subscription:
Name: ${name}
Email: ${email}
Marketing Consent: ${consent ? 'Yes' : 'No'}`,
      html: `
        <h2>New Newsletter Subscription</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Marketing Consent:</strong> ${consent ? 'Yes' : 'No'}</p>
      `,
    };

    // Welcome email to subscriber
    const subscriberMailOptions = {
      from: process.env.SMTP_FROM,
      to: email,
      subject: 'Welcome to The Encinitan Newsletter',
      text: `Dear ${name},

Thank you for subscribing to The Encinitan newsletter! We're excited to keep you updated with our latest news, special offers, and events.

Best regards,
The Encinitan Team`,
      html: `
        <h2>Welcome to The Encinitan Newsletter!</h2>
        <p>Dear ${name},</p>
        <p>Thank you for subscribing to The Encinitan newsletter! We're excited to keep you updated with our latest news, special offers, and events.</p>
        <p>Best regards,<br>The Encinitan Team</p>
      `,
    };

    // Send both emails
    await Promise.all([
      transporter.sendMail(adminMailOptions),
      transporter.sendMail(subscriberMailOptions),
    ]);

    return res.status(200).json({
      success: true,
      message: 'Successfully subscribed to newsletter',
    });
  } catch (error) {
    console.error('Newsletter subscription error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to subscribe to newsletter',
    });
  }
} 