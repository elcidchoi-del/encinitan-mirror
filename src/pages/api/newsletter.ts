import nodemailer from 'nodemailer';

type NewsletterData = {
  email: string;
  name: string;
  consent: boolean;
};

export async function subscribeToNewsletter(formData: NewsletterData) {
  try {
    const { email, name, consent } = formData;

    // Validate required fields
    if (!email || !name || !consent) {
      return { 
        success: false, 
        message: 'Please provide all required fields and consent' 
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

    // Email content for admin notification
    const adminMailOptions = {
      from: import.meta.env.VITE_SMTP_FROM,
      to: import.meta.env.VITE_NEWSLETTER_EMAIL || 'frontdesk@encinitan.com',
      subject: 'New Newsletter Subscription - The Encinitan',
      text: `
        New Newsletter Subscription:
        Name: ${name}
        Email: ${email}
        Marketing Consent: Yes
      `,
      html: `
        <h2>New Newsletter Subscription</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Marketing Consent:</strong> Yes</p>
      `,
    };

    // Send admin notification
    await transporter.sendMail(adminMailOptions);

    // Send welcome email to subscriber
    const welcomeMailOptions = {
      from: import.meta.env.VITE_SMTP_FROM,
      to: email,
      subject: 'Welcome to The Encinitan Newsletter!',
      text: `
        Dear ${name},

        Thank you for subscribing to The Encinitan newsletter! We're excited to share our latest deals, experiences, and exclusives with you.

        You'll start receiving our updates soon. Stay tuned for exclusive offers and news about your favorite coastal getaway.

        Best regards,
        The Encinitan Team

        Note: You can unsubscribe at any time by clicking the unsubscribe link in our emails.
      `,
      html: `
        <h2>Welcome to The Encinitan Newsletter!</h2>
        <p>Dear ${name},</p>
        <p>Thank you for subscribing to The Encinitan newsletter! We're excited to share our latest deals, experiences, and exclusives with you.</p>
        <p>You'll start receiving our updates soon. Stay tuned for exclusive offers and news about your favorite coastal getaway.</p>
        <p>Best regards,<br>The Encinitan Team</p>
        <p><small>Note: You can unsubscribe at any time by clicking the unsubscribe link in our emails.</small></p>
      `,
    };

    // Send welcome email
    await transporter.sendMail(welcomeMailOptions);

    // Here you would typically also save the subscriber to your database
    // For now, we'll just return success

    return { 
      success: true, 
      message: 'Successfully subscribed to newsletter' 
    };
  } catch (error) {
    console.error('Newsletter subscription error:', error);
    return { 
      success: false, 
      message: 'Failed to subscribe to newsletter. Please try again later.' 
    };
  }
} 