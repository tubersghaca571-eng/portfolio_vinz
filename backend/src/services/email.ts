import nodemailer from 'nodemailer';
import { ContactMessage } from '@prisma/client';

interface EmailConfig {
  provider: 'resend' | 'smtp';
  resendApiKey?: string;
  smtpHost?: string;
  smtpPort?: number;
  smtpUser?: string;
  smtpPass?: string;
  from: string;
}

const config: EmailConfig = {
  provider: (process.env.EMAIL_PROVIDER as 'resend' | 'smtp') || 'smtp',
  resendApiKey: process.env.RESEND_API_KEY,
  smtpHost: process.env.SMTP_HOST,
  smtpPort: parseInt(process.env.SMTP_PORT || '587'),
  smtpUser: process.env.SMTP_USER,
  smtpPass: process.env.SMTP_PASS,
  from: process.env.EMAIL_FROM || 'noreply@portfolio.local',
};

let transporter: nodemailer.Transporter | null = null;

function getTransporter(): nodemailer.Transporter {
  if (transporter) return transporter;

  if (config.provider === 'resend' && config.resendApiKey) {
    transporter = nodemailer.createTransport({
      host: 'smtp.resend.com',
      port: 465,
      secure: true,
      auth: { user: 'resend', pass: config.resendApiKey },
    });
  } else if (config.smtpHost && config.smtpUser && config.smtpPass) {
    transporter = nodemailer.createTransport({
      host: config.smtpHost,
      port: config.smtpPort,
      secure: config.smtpPort === 465,
      auth: { user: config.smtpUser, pass: config.smtpPass },
    });
  } else {
    transporter = nodemailer.createTransport({
      host: 'localhost',
      port: 1025,
      ignoreTLS: true,
    });
    console.warn('⚠️  Using test email transporter. Configure EMAIL_PROVIDER for production.');
  }

  return transporter;
}

export async function sendContactEmail(message: ContactMessage): Promise<void> {
  const transporter = getTransporter();

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; border-radius: 8px 8px 0 0; }
        .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
        .field { margin-bottom: 20px; }
        .label { font-weight: 600; color: #666; font-size: 14px; text-transform: uppercase; letter-spacing: 0.5px; }
        .value { margin-top: 5px; }
        .message-box { background: white; padding: 20px; border-radius: 8px; border-left: 4px solid #667eea; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1 style="margin: 0;">New Contact Message</h1>
          <p style="margin: 10px 0 0; opacity: 0.9;">Received from your portfolio website</p>
        </div>
        <div class="content">
          <div class="field">
            <div class="label">Name</div>
            <div class="value">${message.name}</div>
          </div>
          <div class="field">
            <div class="label">Email</div>
            <div class="value"><a href="mailto:${message.email}">${message.email}</a></div>
          </div>
          <div class="field">
            <div class="label">Subject</div>
            <div class="value">${message.subject}</div>
          </div>
          <div class="field">
            <div class="label">Message</div>
            <div class="message-box">${message.message.replace(/\n/g, '<br>')}</div>
          </div>
          <hr style="margin: 30px 0; border: none; border-top: 1px solid #ddd;">
          <p style="color: #999; font-size: 12px;">Received at ${new Date(message.createdAt).toLocaleString()}</p>
        </div>
      </div>
    </body>
    </html>
  `;

  await transporter.sendMail({
    from: config.from,
    to: config.smtpUser || 'admin@portfolio.local',
    subject: `Portfolio Contact: ${message.subject}`,
    html,
    replyTo: message.email,
  });
}

export async function sendNotificationEmail(to: string, subject: string, html: string): Promise<void> {
  const transporter = getTransporter();
  await transporter.sendMail({
    from: config.from,
    to,
    subject,
    html,
  });
}