import { AppError } from '@mediassist/common';

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

// Forgot password: makes a Firebase reset code with the Admin SDK and emails a link to the app's own
// /auth/action page. The answer is the same whether or not the email has an account, so the form
// cannot be used to find out who is registered. The log says which case happened.
export class PasswordResetService {
  constructor({ firebaseClient, emailSender, appUrl, logger }) {
    this.firebaseClient = firebaseClient;
    this.emailSender = emailSender;
    this.appUrl = appUrl.replace(/\/+$/, '');
    this.logger = logger;
  }

  async requestReset(email) {
    if (!this.emailSender) {
      throw new AppError(503, 'EMAIL_UNAVAILABLE', 'Email is not set up on the server.');
    }

    const firebaseLink = await this.firebaseClient.passwordResetLink(email);
    if (!firebaseLink) {
      this.logger.info({ email }, 'Password reset asked for an email with no account. No email sent.');
      return;
    }

    // The link points to the app's /auth/action page (which checks the code and asks for the new
    // password), on the address from APP_URL in .env. The address never comes from the request.
    const oobCode = new URL(firebaseLink).searchParams.get('oobCode');
    const params = new URLSearchParams({ mode: 'resetPassword', oobCode, continueUrl: `${this.appUrl}/login` });
    const link = `${this.appUrl}/auth/action?${params}`;

    const text = [
      'Hello,',
      '',
      'We received a request to reset the password of your MediAssist AI account.',
      'Open this link to choose a new password (it works for 1 hour):',
      link,
      '',
      'If you did not ask for this, you can ignore this email. Your password stays the same.',
      '',
      'MediAssist AI',
    ].join('\n');
    const html = `<!doctype html><html><body style="margin:0;background:#f2f3f5;font-family:Inter,Segoe UI,Arial,sans-serif;color:#161b26">
<div style="max-width:520px;margin:32px auto;background:#ffffff;border-radius:24px;padding:36px">
<p style="margin:0 0 20px;font-weight:700;font-size:18px">MediAssist <span style="color:#5b67f0">AI</span></p>
<h1 style="margin:0 0 12px;font-size:24px;line-height:1.2">Reset your password</h1>
<p style="margin:0 0 24px;line-height:1.6;color:#4b5260">We received a request to reset the password of your MediAssist AI account. The link works for 1 hour.</p>
<a href="${escapeHtml(link)}" style="display:inline-block;background:#1a2130;color:#ffffff;text-decoration:none;font-weight:600;padding:14px 24px;border-radius:999px">Choose a new password</a>
<p style="margin:24px 0 0;font-size:13px;line-height:1.6;color:#6a7280">If you did not ask for this, ignore this email. Your password stays the same.</p>
</div></body></html>`;

    try {
      await this.emailSender.send({ to: email, subject: 'Reset your MediAssist AI password', text, html });
      this.logger.info({ email }, 'Password reset email sent');
    } catch (err) {
      this.logger.error({ err, email }, 'Password reset email could not be sent');
      throw new AppError(502, 'EMAIL_NOT_SENT', 'The email could not be sent. Please try again.');
    }
  }
}
