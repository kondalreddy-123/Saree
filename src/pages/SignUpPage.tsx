import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { HOUSE_NAME } from "../data/house";
import { signUpAccount } from "../lib/auth";
import AruviSubpageHeader from "../components/cloth/AruviSubpageHeader";
import ShineHeading from "../components/cloth/ShineHeading";
import BottomHouseRibbon from "../components/cloth/BottomHouseRibbon";

export default function SignUpPage() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `Sign Up — ${HOUSE_NAME}`;
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setSubmitting(true);
    try {
      const result = await signUpAccount({ fullName, email, mobile, password });
      if (!result.ok) {
        setError(result.error ?? "Unable to create account.");
        return;
      }
      navigate("/");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="aruvi-subpage">
      <AruviSubpageHeader />

      <main className="aruvi-auth-shell">
        <div className="aruvi-auth-card">
          <p className="aruvi-detail-eyebrow">— Join {HOUSE_NAME}</p>
          <ShineHeading lead="Create" shine="Account." as="h1" />

          {error && (
            <p className="aruvi-auth-error" role="alert">
              {error}
            </p>
          )}

          <form className="aruvi-contact-form" onSubmit={handleSubmit} noValidate>
            <label className="aruvi-field">
              <span>Full Name</span>
              <input
                type="text"
                required
                autoComplete="name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
              />
            </label>

            <label className="aruvi-field">
              <span>Email Address</span>
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </label>

            <label className="aruvi-field">
              <span>Mobile Number</span>
              <input
                type="tel"
                required
                autoComplete="tel"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="10-digit mobile number"
              />
            </label>

            <label className="aruvi-field">
              <span>Password</span>
              <input
                type="password"
                required
                minLength={6}
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
              />
            </label>

            <label className="aruvi-field">
              <span>Confirm Password</span>
              <input
                type="password"
                required
                minLength={6}
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter your password"
              />
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="cloth-pill-btn aruvi-auth-submit"
            >
              <span className="cloth-pill-label">
                {submitting ? "Creating Account..." : "Create Account"}
              </span>
            </button>
          </form>

          <p className="aruvi-auth-switch">
            Already have an account?{" "}
            <Link to="/signin" className="aruvi-auth-switch-link">
              Sign In
            </Link>
          </p>
        </div>
      </main>

      <BottomHouseRibbon />
    </div>
  );
}
