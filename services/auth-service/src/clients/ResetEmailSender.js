import nodemailer from 'nodemailer';

// Sends the password reset email over the same Gmail SMTP account as the Notification Service
// (SMTP_* in .env). Gmail delivers these to the inbox far more reliably than Firebase's own sender.
export class ResetEmailSender {
  constructor({ host, port, secure, user, pass, from }) {
    this.from = from;
    this.transporter = nodemailer.createTransport({ host, port, secure, auth: { user, pass } });
  }

  async send({ to, subject, text, html }) {
    await this.transporter.sendMail({ from: this.from, to, subject, text, html });
  }
}

// Returns a sender when every SMTP setting is present, otherwise null (the app then falls back to Firebase).
export function createResetEmailSender(config) {
  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, SMTP_FROM } = config;
  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS || !SMTP_FROM) return null;
  return new ResetEmailSender({
    host: SMTP_HOST,
    port: SMTP_PORT,
    secure: SMTP_SECURE ?? SMTP_PORT === 465,
    user: SMTP_USER,
    pass: SMTP_PASS,
    from: SMTP_FROM,
  });
}
