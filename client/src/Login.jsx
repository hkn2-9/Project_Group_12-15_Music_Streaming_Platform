import { useState } from "react";
import axios from "axios";
import "./Login.css";
import logo from "./assets/Choppedify.png";

const API = "http://localhost:8000";

function Login({ mode = "login", onBack, onSwitchMode, onAuth }) {
  const isSignup = mode === "signup";
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (isSignup && password !== confirm) {
      setError("Passwords don't match");
      return;
    }

    setBusy(true);
    try {
      const res = await axios.post(
        `${API}/api/${isSignup ? "signup" : "login"}`,
        { username, password },
        { withCredentials: true }
      );
      onAuth(res.data);
    } catch (err) {
      setError(err.response?.data?.error || "Could not reach the server");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="site-title">
          <h1>Choppedify</h1>
        </div>

        <div className="header">
          <div className="logo">
            <img src={logo} alt="Choppedify Logo" />
          </div>

          <div className="welcome">
            <h1>{isSignup ? "Create Account" : "Welcome Back"}</h1>
            <p>{isSignup ? "Join Choppedify." : "Sign in to Choppedify."}</p>
          </div>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            placeholder="Enter your username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {isSignup && (
            <>
              <label htmlFor="confirm">Confirm password</label>
              <input
                type="password"
                id="confirm"
                placeholder="Re-enter your password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
              />
            </>
          )}

          {error && <p className="login-error">{error}</p>}

          <button type="submit" disabled={busy}>
            {busy ? "Please wait..." : isSignup ? "Sign Up" : "Login"}
          </button>

          <p>
            {isSignup ? "Already have an account? " : "Don't have an account? "}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setError("");
                onSwitchMode(isSignup ? "login" : "signup");
              }}
            >
              {isSignup ? "Log in" : "Sign Up"}
            </a>
          </p>

          <button type="button" className="back-button" onClick={onBack}>
            Back to Choppedify
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;