import "./Welcome.css";
import logo from "./assets/Choppedify.png";

function Welcome({ onLogin, onSignup, onContinue }) {
  return (
    <div className="welcome-page">
      <div className="welcome-card">
        <img className="welcome-logo" src={logo} alt="Choppedify Logo" />
        <h1 className="welcome-title">Choppedify</h1>

        <button className="welcome-btn primary" onClick={onLogin}>
          Log in
        </button>
        <button className="welcome-btn secondary" onClick={onSignup}>
          Create account
        </button>

        <button className="welcome-guest" onClick={onContinue}>
          Continue without an account
        </button>
      </div>
    </div>
  );
}

export default Welcome;