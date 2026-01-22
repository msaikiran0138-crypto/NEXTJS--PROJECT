"use client";

import { useState, useEffect } from "react";

export default function ForgotPage() {
  const [email, setEmail] = useState("");
  const [captchaWord, setCaptchaWord] = useState("");
  const [captchaInput, setCaptchaInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  function generateCaptcha() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";
    let word = "";
    const length = Math.floor(Math.random() * 3) + 5;

    for (let i = 0; i < length; i++) {
      word += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    setCaptchaWord(word);
  }

  useEffect(() => {
    generateCaptcha();
  }, []);

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  async function handleReset(e) {
    e.preventDefault();

    if (!isValidEmail(email)) {
      return alert("Please enter a valid email.");
    }

    if (captchaInput.trim() !== captchaWord) {
      alert("Incorrect CAPTCHA. Try again.");
      generateCaptcha();
      setCaptchaInput("");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1200);
  }

  return (
    <div className="auth-container">

      <h2 className="auth-title">Forgot password</h2>

      {!sent ? (
        <form onSubmit={handleReset}>

          <input
            className="input-field"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          {/* Random Word CAPTCHA */}
          <div style={{ marginTop: "15px" }}>
            <label style={{ fontWeight: "bold", fontSize: "15px" }}>
              Enter the text below:
            </label>

            <div style={{ display: "flex", alignItems: "center", marginTop: "8px" }}>
              
              {/* CAPTCHA Box */}
              <div
                style={{
                  background: "#f0f0f0",
                  padding: "12px 18px",
                  fontSize: "22px",
                  letterSpacing: "4px",
                  fontFamily: "monospace",
                  borderRadius: "6px",
                  userSelect: "none"
                }}
              >
                {captchaWord}
              </div>

              {/* Symbol Refresh Button */}
              <button
                type="button"
                onClick={generateCaptcha}
                style={{
                  marginLeft: "12px",
                  background: "#eee",
                  border: "none",
                  padding: "8px 12px",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontSize: "20px",
                  fontWeight: "bold",
                }}
                title="Refresh CAPTCHA"
              >
                ↻
              </button>

            </div>

            <input
              className="input-field"
              placeholder="Type the text above"
              value={captchaInput}
              onChange={(e) => setCaptchaInput(e.target.value)}
              required
              style={{ marginTop: "12px" }}
            />

          </div>

          <button className="auth-button" disabled={loading}>
            {loading ? "Sending..." : "Send Reset Link"}
          </button>

        </form>
      ) : (
        <div className="success-box">
          <p className="success-message">
            ✔ A reset link has been sent to <b>{email}</b>.
          </p>
        </div>
      )}

      <p className="auth-link">
        <a href="/auth/login">Back to Login</a>
      </p>

    </div>
  );
}
