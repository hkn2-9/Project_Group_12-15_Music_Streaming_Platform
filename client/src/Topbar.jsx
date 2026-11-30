import "./Topbar.css";
import logo from "./assets/Choppedify.png";

function Topbar({ searchQuery, onSearch, onLogin }) {
  return (
    <header className="topbar">
      <button
        type="button"
        className="topbar-logo"
        onClick={() => window.location.reload()}
        title="Home"
    >
        <img src={logo} alt="Choppedify Logo" className="topbar-logo-image" />
        <span className="topbar-logo-text">Choppedify</span>
    </button>
      <div className="topbar-search">
        <span>⌕</span>
        <input
          type="text"
          placeholder="Search songs, artists..."
          value={searchQuery}
          onChange={(e) => onSearch(e.target.value)}
        />
      </div>

      <div className="topbar-actions">
        <button className="login-button" onClick={onLogin}>
          Log In
        </button>

        <button className="settings-button" disabled title="Settings">
          ⚙
        </button>
      </div>
    </header>
  );
}

export default Topbar;
