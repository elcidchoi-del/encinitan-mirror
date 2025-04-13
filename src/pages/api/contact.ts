import nodemailer from 'nodemailer';

type ContactFormData = {
  name: string;
  email: string;
  subject: string;
  phone?: string;
  message: string;
};

export async function submitContactForm(formData: ContactFormData) {
  try {
    const { name, email, subject, phone, message } = formData;

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return { 
        success: false, 
        message: 'Please provide all required fields' 
      };
    }

    // Create transporter
    const transporter = nodemailer.createTransport({
      host: import.meta.env.VITE_SMTP_HOST,
      port: parseInt(import.meta.env.VITE_SMTP_PORT || '587'),
      secure: import.meta.env.VITE_SMTP_SECURE === 'true',
      auth: {
        user: import.meta.env.VITE_SMTP_USER,
        pass: import.meta.env.VITE_SMTP_PASS,
      },
    });

    // Email content
    const mailOptions = {
      from: import.meta.env.VITE_SMTP_FROM,
      to: import.meta.env.VITE_CONTACT_EMAIL || 'frontdesk@encinitan.com',
      subject: `New Contact Form Submission: ${subject}`,
      text: `
        Name: ${name}
        Email: ${email}
        Subject: ${subject}
        Phone: ${phone || 'Not provided'}
        Message: ${message}
      `,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
      `,
    };

    // Send email
    await transporter.sendMail(mailOptions);

    // Send auto-reply to user
    const autoReplyOptions = {
      from: import.meta.env.VITE_SMTP_FROM,
      to: email,
      subject: `Thank you for contacting The Encinitan - Re: ${subject}`,
      text: `
        Dear ${name},

        Thank you for contacting The Encinitan regarding "${subject}". We have received your message and will get back to you as soon as possible.

        Best regards,
        The Encinitan Team
      `,
      html: `
        <h2>Thank you for contacting The Encinitan</h2>
        <p>Dear ${name},</p>
        <p>Thank you for contacting The Encinitan regarding "${subject}". We have received your message and will get back to you as soon as possible.</p>
        <p>Best regards,<br>The Encinitan Team</p>
      `,
    };

    await transporter.sendMail(autoReplyOptions);

    return { 
      success: true, 
      message: 'Message sent successfully' 
    };
  } catch (error) {
    console.error('Contact form error:', error);
    return { 
      success: false, 
      message: 'Failed to send message. Please try again later.' 
    };
  }
} 