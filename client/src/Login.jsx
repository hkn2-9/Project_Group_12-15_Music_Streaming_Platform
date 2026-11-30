import "./Login.css";
import logo from "./assets/Choppedify.png";

function Login({ onBack }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Authentication will be connected later.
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
            <h1>Welcome Back</h1>
            <p>Sign in to Choppedify.</p>
          </div>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            placeholder="Enter your username"
          />

          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            placeholder="Enter your password"
          />

          <button type="submit">Login</button>

          <p>
            Don't have an account? <a href="#">Sign Up</a>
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
