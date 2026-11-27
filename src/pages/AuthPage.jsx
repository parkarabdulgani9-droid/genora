import React, { useState } from "react";
import { supabase } from "../supabaseClient";
import { useNavigate } from "react-router-dom";

export default function AuthPage() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  const navigate = useNavigate();

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: "", text: "" });

    try {
      if (isSignUp) {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: fullName },
          },
        });
        if (error) throw error;
        setMessage({
          type: "success",
          text: "Account created successfully! Check your email to confirm.",
        });
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        setMessage({ type: "success", text: "Logged in successfully!" });
        setTimeout(() => navigate("/dashboard"), 1200);
      }
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        {/* Header Branding */}
        <div style={styles.header}>
          <h1 style={styles.logoText}>
            GEN<span style={{ color: "#38bdf8" }}>ORA</span>
          </h1>
          <p style={styles.subTitle}>
            {isSignUp ? "Create your gateway to the future" : "Welcome back, Pioneer"}
          </p>
        </div>

        {/* Custom Toggle Switch */}
        <div style={styles.toggleBox}>
          <button
            type="button"
            style={{
              ...styles.toggleBtn,
              ...(isSignUp ? {} : styles.activeToggle),
            }}
            onClick={() => {
              setIsSignUp(false);
              setMessage({ type: "", text: "" });
            }}
          >
            Login
          </button>
          <button
            type="button"
            style={{
              ...styles.toggleBtn,
              ...(isSignUp ? styles.activeToggle : {}),
            }}
            onClick={() => {
              setIsSignUp(true);
              setMessage({ type: "", text: "" });
            }}
          >
            Sign Up
          </button>
        </div>

        {/* Dynamic Auth Form */}
        <form onSubmit={handleAuth} style={styles.form}>
          {isSignUp && (
            <div style={styles.inputGroup}>
              <label style={styles.label}>Full Name</label>
              <input
                type="text"
                placeholder="AbdulGani Parkar"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                style={styles.input}
              />
            </div>
          )}

          <div style={styles.inputGroup}>
            <label style={styles.label}>Email Address</label>
            <input
              type="email"
              placeholder="you@genora.org"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={styles.input}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <div style={styles.passwordWrapper}>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{ ...styles.input, width: "100%", paddingRight: "45px" }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={styles.eyeBtn}
                title={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  /* Eye Open SVG */
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                  </svg>
                ) : (
                  /* Eye Closed SVG */
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                    <line x1="1" y1="1" x2="23" y2="23"></line>
                  </svg>
                )}
              </button>
            </div>
          </div>

          {message.text && (
            <div
              style={{
                ...styles.badge,
                backgroundColor:
                  message.type === "error"
                    ? "rgba(239, 68, 68, 0.15)"
                    : "rgba(34, 197, 94, 0.15)",
                borderColor:
                  message.type === "error" ? "#ef4444" : "#22c55e",
                color: message.type === "error" ? "#fca5a5" : "#86efac",
              }}
            >
              {message.text}
            </div>
          )}

          <button type="submit" disabled={loading} style={styles.submitBtn}>
            {loading
              ? "Connecting..."
              : isSignUp
              ? "Join GENORA →"
              : "Access Platform →"}
          </button>
        </form>
      </div>
    </div>
  );
}

// Inline Styles
const styles = {
  container: {
    minHeight: "85vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
  },
  card: {
    width: "100%",
    maxWidth: "420px",
    background: "rgba(15, 23, 42, 0.75)",
    backdropFilter: "blur(16px)",
    borderRadius: "20px",
    border: "1px solid rgba(56, 189, 248, 0.2)",
    boxShadow: "0 20px 50px rgba(0, 0, 0, 0.5), 0 0 20px rgba(56, 189, 248, 0.1)",
    padding: "35px 30px",
  },
  header: {
    textAlign: "center",
    marginBottom: "25px",
  },
  logoText: {
    fontSize: "2.2rem",
    fontWeight: "800",
    letterSpacing: "2px",
    margin: "0 0 5px 0",
    color: "#ffffff",
  },
  subTitle: {
    fontSize: "0.9rem",
    color: "#94a3b8",
    margin: 0,
  },
  toggleBox: {
    display: "flex",
    background: "rgba(30, 41, 59, 0.7)",
    borderRadius: "12px",
    padding: "4px",
    marginBottom: "25px",
    border: "1px solid rgba(255, 255, 255, 0.05)",
  },
  toggleBtn: {
    flex: 1,
    padding: "10px 0",
    border: "none",
    background: "transparent",
    color: "#64748b",
    fontSize: "0.95rem",
    fontWeight: "600",
    borderRadius: "9px",
    cursor: "pointer",
    transition: "all 0.3s ease",
  },
  activeToggle: {
    background: "#38bdf8",
    color: "#0c1425",
    boxShadow: "0 0 12px rgba(56, 189, 248, 0.4)",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },
  label: {
    fontSize: "0.85rem",
    fontWeight: "600",
    color: "#cbd5e1",
    letterSpacing: "0.5px",
  },
  input: {
    padding: "12px 14px",
    borderRadius: "10px",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    background: "rgba(15, 23, 42, 0.6)",
    color: "#ffffff",
    fontSize: "0.95rem",
    outline: "none",
    boxSizing: "border-box",
  },
  passwordWrapper: {
    position: "relative",
    display: "flex",
    alignItems: "center",
  },
  eyeBtn: {
    position: "absolute",
    right: "12px",
    background: "transparent",
    border: "none",
    cursor: "pointer",
    padding: "4px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  submitBtn: {
    marginTop: "10px",
    padding: "14px",
    borderRadius: "10px",
    border: "none",
    background: "linear-gradient(135deg, #38bdf8 0%, #0284c7 100%)",
    color: "#0c1425",
    fontSize: "1rem",
    fontWeight: "700",
    cursor: "pointer",
    boxShadow: "0 4px 15px rgba(56, 189, 248, 0.3)",
  },
    badge: {
    padding: "10px 12px",
    borderRadius: "8px",
    border: "1px solid",
    fontSize: "0.85rem",
    textAlign: "center",
  },
};