import { useState } from "react";
import styles from "@/styles/Login.module.css";

export default function Login({
  onClose,
  onContinue,
  onSignup,
  showOffer = false,   // ✅ new prop
}: {
  onClose: () => void;
  onContinue: () => void;
  onSignup?: () => void;
  showOffer?: boolean;
}) {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem("isLoggedIn", "true");

    if (mode === "signup") {
      alert(`Account created for ${name}! 🎉`);
    } else {
      alert("Logged in successfully! 🎉");
    }
    onContinue();
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <button className={styles.closeBtn} onClick={onClose}>
          ×
        </button>

        <h2 className={styles.title}>
          {mode === "login" ? "Login" : "Create Account"}
        </h2>

        <p className={styles.subtitle}>
          {mode === "login" ? (
            showOffer ? ( // ✅ only show when checkout
              <>
                🎉 Login to avail <strong>10% OFF</strong> on your order! <br />
                Use coupon code: <span className={styles.coupon}>WELCOME10</span>
              </>
            ) : (
              <>Sign in to continue exploring <strong>Small Stories</strong></>
            )
          ) : (
            <>Join <strong>Small Stories</strong> and start exploring today!</>
          )}
        </p>

        <form onSubmit={handleSubmit}>
          {mode === "signup" && (
            <div className={styles.formGroup}>
              <label htmlFor="name">Name</label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          )}

          <div className={styles.formGroup}>
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className={styles.loginBtn}>
            {mode === "login" ? "Login" : "Sign Up"}
          </button>
        </form>

        {mode === "login" && (
          <>
            <div className={styles.divider}>OR</div>
            <div className={styles.socialButtons}>
              <button className={styles.socialBtn}>Login with Google</button>
              <button className={styles.socialBtn}>Login with Facebook</button>
            </div>
            <button className={styles.skipBtn} onClick={onContinue}>
              Continue without login
            </button>
          </>
        )}

        <p className={styles.signupText}>
          {mode === "login" ? (
            <>
              New here?{" "}
              <span
                className={styles.signupLink}
                onClick={() => (onSignup ? onSignup() : setMode("signup"))}
              >
                Create an account
              </span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span
                className={styles.signupLink}
                onClick={() => setMode("login")}
              >
                Login
              </span>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
