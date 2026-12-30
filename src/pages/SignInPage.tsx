import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { HOUSE_NAME } from "../data/house";
import { resetAccountPassword, signInAccount } from "../lib/auth";
import AruviSubpageHeader from "../components/cloth/AruviSubpageHeader";
import ShineHeading from "../components/cloth/ShineHeading";
import BottomHouseRibbon from "../components/cloth/BottomHouseRibbon";

export default function SignInPage() {
  const navigate = useNavigate();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Forgot Password inline reset state
  const [forgotOpen, setForgotOpen] = useState(false);
  const [resetIdentifier, setResetIdentifier] = useState("");
  const [newPassword, setNewPassword] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `Sign In — ${HOUSE_NAME}`;
  }, []);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setStatus("");
    setSubmitting(true);
    try {
      const result = await signInAccount({ identifier, password });
      if (!result.ok) {
        setError(result.error ?? "Unable to sign in.");
        return;
      }
      navigate("/");
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setStatus("");
    const result = await resetAccountPassword({
      identifier: resetIdentifier,
      newPassword,
    });
    if (!result.ok) {
      setError(result.error ?? "Unable to reset password.");
      return;
    }
    setStatus("Password updated. You can now sign in with your new password.");
    setIdentifier(resetIdentifier);
    setPassword("");
    setNewPassword("");
    setForgotOpen(false);
  };

  return (
    <div className="aruvi-subpage">
      <AruviSubpageHeader />

      <main className="aruvi-auth-shell">
        <div className="aruvi-auth-card">
          <p className="aruvi-detail-eyebrow">— Welcome Back</p>
          <ShineHeading lead="Sign" shine="In." as="h1" />

          {error && (
            <p className="aruvi-auth-error" role="alert">
              {error}
            </p>
          )}
          {status && (
            <p className="aruvi-form-confirm" role="status">
              {status}
            </p>
          )}

          {!forgotOpen ? (
            <form className="aruvi-contact-form" onSubmit={handleSignIn} noValidate>
              <label className="aruvi-field">
                <span>Email or Mobile Number</span>
                <input
                  type="text"
                  required
                  autoComplete="username"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="you@example.com or 10-digit mobile"
                />
              </label>

              <label className="aruvi-field">
                <span>Password</span>
                <div className="aruvi-password-wrap">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                  />
                  <button
                    type="button"
                    className="aruvi-password-toggle"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    onClick={() => setShowPassword((prev) => !prev)}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </label>

              <div className="aruvi-auth-meta-row">
                <button
                  type="button"
                  className="aruvi-forgot-btn"
                  onClick={() => {
                    setError("");
                    setStatus("");
                    setResetIdentifier(identifier);
                    setForgotOpen(true);
                  }}
                >
                  Forgot Password
                </button>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="cloth-pill-btn aruvi-auth-submit"
              >
                <span className="cloth-pill-label">
                  {submitting ? "Signing In..." : "Sign In"}
                </span>
              </button>
            </form>
          ) : (
            <form className="aruvi-contact-form" onSubmit={handleResetPassword} noValidate>
              <label className="aruvi-field">
                <span>Registered Email or Mobile Number</span>
                <input
                  type="text"
                  required
                  value={resetIdentifier}
                  onChange={(e) => setResetIdentifier(e.target.value)}
                  placeholder="you@example.com or 10-digit mobile"
                />
              </label>

              <label className="aruvi-field">
                <span>New Password</span>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="At least 6 characters"
                />
              </label>

              <div className="aruvi-auth-reset-actions">
                <button type="submit" className="cloth-pill-btn aruvi-auth-submit">
                  <span className="cloth-pill-label">Update Password</span>
                </button>
                <button
                  type="button"
                  className="aruvi-forgot-btn"
                  onClick={() => {
                    setError("");
                    setForgotOpen(false);
                  }}
                >
                  Back to Sign In
                </button>
              </div>
            </form>
          )}

          <p className="aruvi-auth-switch">
            Don&apos;t have an account?{" "}
            <Link to="/signup" className="aruvi-auth-switch-link">
              Sign Up
            </Link>
          </p>
        </div>
      </main>

      <BottomHouseRibbon />
    </div>
  );
}
