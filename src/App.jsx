import SignIn from "./pages/SignIn.jsx";
import SignUp from "./pages/SignUp.jsx";
import ForgotPassword from "./pages/ForgotPassword.jsx";
import VerifyCode from "./pages/VerifyCode.jsx";
import ResetPassword from "./pages/ResetPassword.jsx";
import Dashboard from "./pages/Dashboard.jsx";



const screens = {
  "/login": SignIn,
  "/signup": SignUp,
  "/forgot-password": ForgotPassword,
  "/verify": VerifyCode,
  "/reset-password": ResetPassword,
  "/dashboard": Dashboard,
};

function changeScreen(path) {
  window.location.assign(path);
}

export default function App() {
  const Screen = screens[window.location.pathname] ?? SignIn;
  return <Screen changeScreen={changeScreen} />;
}
