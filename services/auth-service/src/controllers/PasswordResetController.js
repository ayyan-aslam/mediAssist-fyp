// POST /auth/password-reset { email }. Always answers 202 when the request is valid (see PasswordResetService).
export class PasswordResetController {
  constructor({ requestValidator, passwordResetService }) {
    this.requestValidator = requestValidator;
    this.passwordResetService = passwordResetService;
  }

  request = async (req, res) => {
    const { email } = this.requestValidator.validatePasswordReset(req.body);
    await this.passwordResetService.requestReset(email);
    res.status(202).json({ message: 'If this email has an account, a reset link is on its way.' });
  };
}
