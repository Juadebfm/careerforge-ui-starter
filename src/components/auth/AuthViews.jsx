import AuthLayout from "../../layouts/AuthLayout.jsx";
import Icon, { GoogleIcon } from "../Icons.jsx";

const roles = [
  "Junior Full-Stack Developer",
  "Junior Frontend Developer",
  "Junior Backend Developer",
];

function Field({
  label,
  name,
  type = "text",
  icon,
  placeholder,
  autoComplete,
  value,
  onFieldChange,
  error,
  hint,
  right,
}) {
  return (
    <div className="form-field">
      <div className="field-label">
        <label htmlFor={name}>{label}</label>
        {hint && <span className="small-text">{hint}</span>}
      </div>
      <div className="input-wrap">
        {icon && <Icon name={icon} className="input-icon" />}
        <input
          id={name}
          name={name}
          type={type}
          placeholder={placeholder}
          autoComplete={autoComplete}
          value={value ?? ""}
          onChange={(event) => onFieldChange(name, event.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${name}-error` : undefined}
        />
        {right}
      </div>
      {error && (
        <p className="field-error" id={`${name}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}

function PasswordField({
  name = "password",
  label = "Password",
  showPassword,
  onTogglePassword,
  ...props
}) {
  return (
    <Field
      {...props}
      name={name}
      label={label}
      type={showPassword ? "text" : "password"}
      right={
        onTogglePassword && (
          <button
            type="button"
            className="input-action"
            onClick={onTogglePassword}
            aria-label={
              showPassword
                ? `Hide ${label.toLowerCase()}`
                : `Show ${label.toLowerCase()}`
            }
          >
            <Icon name={showPassword ? "eyeOff" : "eye"} />
          </button>
        )
      }
    />
  );
}

function Button({ children, disabled, icon = "arrow" }) {
  return (
    <button className="primary-button" disabled={disabled}>
      {children}
      <Icon name={icon} />
    </button>
  );
}

function NavButton({ children, onClick, back = false }) {
  return (
    <button
      type="button"
      className={back ? "back-link" : "text-link"}
      onClick={onClick}
    >
      {back && <Icon name="back" />}
      {children}
    </button>
  );
}

function Heading({ title, children }) {
  return (
    <div className="auth-heading">
      <h1>{title}</h1>
      {children && <p>{children}</p>}
    </div>
  );
}

function GoogleButton({ children }) {
  return (
    <button
      type="button"
      className="secondary-button"
      disabled
      title="Google sign-in is unavailable in the class demo"
    >
      <GoogleIcon />
      {children}
    </button>
  );
}

function Divider({ children }) {
  return (
    <div className="form-divider">
      <span>{children}</span>
    </div>
  );
}

function LegalNotice() {
  return (
    <>
      CareerForge’s <span className="legal-link">Terms of Service</span> and{" "}
      <span className="legal-link">Privacy Policy</span>.
    </>
  );
}

function Message({ message, type = "success" }) {
  if (!message) return null;
  return (
    <p
      className={`form-message ${type}`}
      role={type === "error" ? "alert" : "status"}
    >
      {message}
    </p>
  );
}

export function SignInView({
  values,
  errors = {},
  message,
  showPassword,
  onFieldChange,
  onTogglePassword,
  onSubmit,
  onSignup,
  onForgotPassword,
}) {
  return (
    <AuthLayout variant="login" title="Log In">
      <Heading title="Welcome back">
        Log in to continue your career journey.
      </Heading>
      <form className="auth-card" noValidate onSubmit={onSubmit}>
        <Message message={message} />
        <Field
          label="Email address"
          name="email"
          type="email"
          icon="mail"
          placeholder="daniel@example.com"
          autoComplete="email"
          value={values.email}
          onFieldChange={onFieldChange}
          error={errors.email}
        />
        <PasswordField
          icon="lock"
          placeholder="Enter your password"
          autoComplete="current-password"
          value={values.password}
          error={errors.password}
          onFieldChange={onFieldChange}
          showPassword={showPassword}
          onTogglePassword={onTogglePassword}
        />
        <div className="form-row">
          <label className="checkbox-label">
            <input
              type="checkbox"
              disabled
              title="Remember me is unavailable in the class demo"
            />
            Remember me
          </label>
          <NavButton onClick={onForgotPassword}>Forgot password?</NavButton>
        </div>
        <Button>Log In</Button>
        <Divider>OR CONTINUE WITH</Divider>
        <GoogleButton>Continue with Google</GoogleButton>
      </form>
      <div className="auth-switch">
        Don't have an account? <NavButton onClick={onSignup}>Sign up</NavButton>
      </div>
      <p className="auth-legal">
        By continuing, you agree to <LegalNotice />
      </p>
    </AuthLayout>
  );
}

export function SignUpView({
  values,
  errors = {},
  showPassword,
  showConfirmPassword,
  onFieldChange,
  onTogglePassword,
  onToggleConfirmPassword,
  onSubmit,
  onLogin,
}) {
  return (
    <AuthLayout variant="signup" title="Sign Up" onBack={onLogin}>
      <Heading title="Create your account">
        Start building your career in software development today.
      </Heading>
      <form className="auth-card" noValidate onSubmit={onSubmit}>
        <GoogleButton>Sign up with Google</GoogleButton>
        <Divider>or sign up with email</Divider>
        <Field
          label="Full Name"
          name="name"
          placeholder="Daniel Okafor"
          autoComplete="name"
          value={values.name}
          onFieldChange={onFieldChange}
          error={errors.name}
        />
        <Field
          label="Email address"
          name="email"
          type="email"
          placeholder="daniel@example.com"
          autoComplete="email"
          value={values.email}
          onFieldChange={onFieldChange}
          error={errors.email}
        />
        <div className="form-field">
          <label className="field-label" htmlFor="role">
            Target Role
          </label>
          <select
            id="role"
            value={values.role}
            onChange={(event) => onFieldChange("role", event.target.value)}
          >
            {roles.map((role) => (
              <option key={role}>{role}</option>
            ))}
          </select>
        </div>
        <PasswordField
          placeholder="Create a strong password"
          autoComplete="new-password"
          hint="Min. 8 characters"
          value={values.password}
          error={errors.password}
          onFieldChange={onFieldChange}
          showPassword={showPassword}
          onTogglePassword={onTogglePassword}
        />
        <PasswordField
          name="confirmPassword"
          label="Confirm Password"
          placeholder="Re-enter password"
          autoComplete="new-password"
          value={values.confirmPassword}
          error={errors.confirmPassword}
          onFieldChange={onFieldChange}
          showPassword={showConfirmPassword}
          onTogglePassword={onToggleConfirmPassword}
        />
        <div>
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={values.consent}
              onChange={(event) =>
                onFieldChange("consent", event.target.checked)
              }
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={errors.consent ? "consent-error" : undefined}
            />
            <span>
              I agree to <LegalNotice />
            </span>
          </label>
          {errors.consent && (
            <p className="field-error" id="consent-error">
              {errors.consent}
            </p>
          )}
        </div>
        <Button>Create Account</Button>
      </form>
      <div className="auth-switch">
        Already have an account? <NavButton onClick={onLogin}>Log in</NavButton>
      </div>
    </AuthLayout>
  );
}

export function ForgotPasswordView({
  email,
  error,
  onFieldChange,
  onSubmit,
  onLogin,
}) {
  return (
    <AuthLayout variant="recovery" title="Forgot Password" onBack={onLogin}>
      <NavButton onClick={onLogin} back>
        Back to log in
      </NavButton>
      <span className="recovery-mark">
        <Icon name="key" />
      </span>
      <Heading title="Forgot password?">
        Enter your registered email address and we'll send you a 6-digit
        verification code to reset your password.
      </Heading>
      <form className="auth-card recovery-card" noValidate onSubmit={onSubmit}>
        <Field
          label="Email address"
          name="email"
          type="email"
          icon="mail"
          placeholder="daniel@example.com"
          autoComplete="email"
          value={email}
          onFieldChange={onFieldChange}
          error={error}
        />
        <Button icon="external">Send Verification Code</Button>
      </form>
      <p className="recovery-help">
        <Icon name="info" />
        Didn't receive an email? Check your spam folder or contact support.
      </p>
    </AuthLayout>
  );
}

export function VerifyCodeView({
  email,
  digits,
  expiresIn,
  resendIn,
  canSubmit,
  error,
  message,
  onDigitChange,
  onDigitKeyDown,
  onPaste,
  onSubmit,
  onResend,
  onChangeEmail,
}) {
  const typed = digits.filter(Boolean).length;

  return (
    <AuthLayout
      variant="verify"
      title="Verification Code"
      onBack={onChangeEmail}
    >
      <NavButton onClick={onChangeEmail} back>
        Change email address
      </NavButton>
      <form className="auth-card verify-card" onSubmit={onSubmit}>
        <Heading title="Enter verification code">
          We sent a 6-digit code to <strong>{email}</strong>. Enter the code
          below to confirm your identity.
        </Heading>
        <div className="code-boxes" onPaste={onPaste}>
          {digits.map((digit, index) => (
            <input
              key={index}
              id={`code-${index}`}
              aria-label={`Digit ${index + 1} of 6`}
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(event) => onDigitChange(index, event.target.value)}
              onKeyDown={(event) => onDigitKeyDown?.(index, event)}
            />
          ))}
        </div>
        <div className="form-row code-details">
          <span>
            <Icon name="clock" />
            {expiresIn}
          </span>
          <span>{typed} of 6 digits typed</span>
        </div>
        <Message message={error} type="error" />
        <Message message={message} />
        <Button disabled={!canSubmit}>Verify &amp; Continue</Button>
        <div className="resend-box">
          <span>
            <Icon name="mail" />
            Didn't receive the code?
          </span>
          <button type="button" disabled={resendIn > 0} onClick={onResend}>
            {resendIn > 0 ? `Resend in ${resendIn}s` : "Resend code"}
          </button>
        </div>
      </form>
      <button
        className="preview-option"
        type="button"
        disabled
        title="SMS is unavailable in the class demo"
      >
        <Icon name="message" />
        Send verification code via SMS instead
      </button>
    </AuthLayout>
  );
}

export function ResetPasswordView({
  values,
  errors = {},
  showPassword,
  showConfirmPassword,
  onFieldChange,
  onTogglePassword,
  onToggleConfirmPassword,
  onSubmit,
  onLogin,
}) {
  return (
    <AuthLayout variant="recovery" title="Reset Password" onBack={onLogin}>
      <NavButton onClick={onLogin} back>
        Back to log in
      </NavButton>
      <span className="recovery-mark">
        <Icon name="key" />
      </span>
      <Heading title="Reset your password">
        Choose a new password for your CareerForge account.
      </Heading>
      <form className="auth-card recovery-card" noValidate onSubmit={onSubmit}>
        <PasswordField
          label="New password"
          placeholder="Create a new password"
          autoComplete="new-password"
          hint="Min. 8 characters"
          value={values.password}
          error={errors.password}
          onFieldChange={onFieldChange}
          showPassword={showPassword}
          onTogglePassword={onTogglePassword}
        />
        <PasswordField
          name="confirmPassword"
          label="Confirm password"
          placeholder="Re-enter password"
          autoComplete="new-password"
          value={values.confirmPassword}
          error={errors.confirmPassword}
          onFieldChange={onFieldChange}
          showPassword={showConfirmPassword}
          onTogglePassword={onToggleConfirmPassword}
        />
        <Button>Reset Password</Button>
      </form>
    </AuthLayout>
  );
}

export function AuthRestartView({ title, children, onRestart }) {
  return (
    <AuthLayout variant="recovery" title={title} onBack={onRestart}>
      <Heading title={title}>{children}</Heading>
      <button type="button" className="primary-button" onClick={onRestart}>
        Start again <Icon name="arrow" />
      </button>
    </AuthLayout>
  );
}
