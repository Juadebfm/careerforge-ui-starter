import { SignUpView } from "../components/auth/AuthViews.jsx";
import { doNothing, keepPreviewOpen } from "../data/preview.js";

const sampleValues = {
  name: "",
  email: "",
  role: "Junior Full-Stack Developer",
  password: "",
  confirmPassword: "",
  consent: false,
};

export default function SignUp({ changeScreen }) {
  // Class exercise: collect and validate the form before opening verification.
  return (
    <SignUpView
      values={sampleValues}
      onFieldChange={doNothing}
      onTogglePassword={doNothing}
      onToggleConfirmPassword={doNothing}
      onSubmit={keepPreviewOpen}
      onLogin={() => changeScreen("/login")}
    />
  );
}
