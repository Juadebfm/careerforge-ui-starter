import { SignInView } from "../components/auth/AuthViews.jsx";
import { doNothing, keepPreviewOpen } from "../data/preview.js";

export default function SignIn({ changeScreen }) {
  // Class exercise: add state for the fields and password visibility here.
  return (
    <SignInView
      values={{ email: "daniel@example.com", password: "preview-only" }}
      showPassword={false}
      onFieldChange={doNothing}
      onTogglePassword={doNothing}
      onSubmit={keepPreviewOpen}
      onSignup={() => changeScreen("/signup")}
      onForgotPassword={() => changeScreen("/forgot-password")}
    />
  );
}
