import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constants";
import { removeUser } from "../utils/userSlice";
import axios from "axios";

const NavBar = () => {
  const user = useSelector((store) => store.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await axios.post(BASE_URL + "/logout", {}, { withCredentials: true });
      dispatch(removeUser());
      return navigate("/login");
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <>
      <nav className="nb-nav">
        {/* ── Logo ── */}
        <Link to="/" className="nb-logo">
          <div className="nb-logo-icon">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              {/* Code brackets */}
              <text
                x="1"
                y="20"
                fontSize="16"
                fontWeight="700"
                fill="#f43f5e"
                fontFamily="monospace"
              >
                &lt;/&gt;
              </text>
              {/* Heart overlay */}
              <path
                d="M20 9.5c1.2-1.2 3.1-1.2 4.2 0 1.2 1.2 1.2 3.1 0 4.2l-4.7 4.7-4.7-4.7c-1.2-1.2-1.2-3.1 0-4.2 1.1-1.2 3-1.2 4.2 0l.5.5.5-.5z"
                fill="#f43f5e"
                opacity="0.9"
              />
            </svg>
          </div>
          <div className="nb-logo-text">
            <span className="nb-logo-dev">Dev</span>
            <span className="nb-logo-tinder">Tinder</span>
          </div>
        </Link>

        {/* ── Right side ── */}
        {user && (
          <div className="nb-right">
            <span className="nb-welcome">
              Welcome, <strong>{user.firstName}</strong>
            </span>

            {/* Dropdown */}
            <div className="nb-dropdown-wrapper">
              <div className="nb-avatar-btn" tabIndex={0} role="button">
                <img
                  src={user.photoUrl}
                  alt="profile"
                  className="nb-avatar"
                  onError={(e) => {
                    e.target.src =
                      "https://api.dicebear.com/7.x/thumbs/svg?seed=" +
                      user.firstName;
                  }}
                />
                <span className="nb-chevron">▾</span>
              </div>

              <ul className="nb-menu">
                <li>
                  <Link to="/profile" className="nb-menu-item">
                    <span className="nb-menu-icon">👤</span>
                    Profile
                    <span className="nb-new-badge">New</span>
                  </Link>
                </li>
                <li>
                  <Link to="/connections" className="nb-menu-item">
                    <span className="nb-menu-icon">🔗</span>
                    Connections
                  </Link>
                </li>
                <li>
                  <Link to="/requests" className="nb-menu-item">
                    <span className="nb-menu-icon">👥</span>
                    Requests
                  </Link>
                </li>
                <li className="nb-menu-divider" />
                <li>
                  <button
                    onClick={handleLogout}
                    className="nb-menu-item nb-logout"
                  >
                    <span className="nb-menu-icon">🚪</span>
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          </div>
        )}
      </nav>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@700&display=swap');

        .nb-nav {
          font-family: 'DM Sans', sans-serif;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 28px;
          height: 62px;
          background: oklch(var(--b2));
          border-bottom: 1px solid oklch(var(--b3));
          box-shadow: 0 2px 16px rgba(0,0,0,0.25);
          position: sticky;
          top: 0;
          z-index: 50;
          box-sizing: border-box;
        }

        /* ── Logo ── */
        .nb-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          transition: opacity 0.2s;
        }

        .nb-logo:hover {
          opacity: 0.85;
        }

        .nb-logo-icon {
          width: 38px;
          height: 38px;
          background: oklch(var(--b3));
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(244, 63, 94, 0.25);
          box-shadow: 0 0 12px rgba(244, 63, 94, 0.15);
        }

        .nb-logo-text {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 20px;
          font-weight: 700;
          letter-spacing: -0.5px;
          line-height: 1;
        }

        .nb-logo-dev {
          color: oklch(var(--bc));
        }

        .nb-logo-tinder {
          color: #f43f5e;
        }

        /* ── Right ── */
        .nb-right {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .nb-welcome {
          font-size: 14px;
          color: oklch(var(--bc) / 0.55);
        }

        .nb-welcome strong {
          color: oklch(var(--bc));
          font-weight: 600;
        }

        /* ── Avatar + Dropdown ── */
        .nb-dropdown-wrapper {
          position: relative;
        }

        .nb-avatar-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          cursor: pointer;
          padding: 4px;
          border-radius: 100px;
          transition: background 0.2s;
        }

        .nb-avatar-btn:hover {
          background: oklch(var(--b3));
        }

        .nb-avatar {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          object-fit: cover;
          object-position: top;
          border: 2px solid oklch(var(--b3));
          box-shadow: 0 0 0 2px rgba(244, 63, 94, 0.3);
        }

        .nb-chevron {
          font-size: 11px;
          color: oklch(var(--bc) / 0.4);
          margin-right: 4px;
        }

        /* Dropdown menu — hidden by default, shown on focus-within */
        .nb-menu {
          display: none;
          position: absolute;
          top: calc(100% + 10px);
          right: 0;
          background: oklch(var(--b2));
          border: 1px solid oklch(var(--b3));
          border-radius: 14px;
          padding: 6px;
          min-width: 180px;
          box-shadow: 0 8px 32px rgba(0,0,0,0.35);
          list-style: none;
          margin: 0;
          z-index: 100;
          animation: nb-fadein 0.15s ease;
        }

        @keyframes nb-fadein {
          from { opacity: 0; transform: translateY(-6px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .nb-dropdown-wrapper:focus-within .nb-menu,
        .nb-dropdown-wrapper:hover .nb-menu {
          display: block;
        }

        .nb-menu-item {
          display: flex;
          align-items: center;
          gap: 10px;
          width: 100%;
          padding: 9px 12px;
          border-radius: 9px;
          font-size: 14px;
          font-weight: 500;
          color: oklch(var(--bc));
          text-decoration: none;
          background: none;
          border: none;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          transition: background 0.15s;
          box-sizing: border-box;
        }

        .nb-menu-item:hover {
          background: oklch(var(--b3));
        }

        .nb-menu-icon {
          font-size: 15px;
          width: 20px;
          text-align: center;
        }

        .nb-new-badge {
          margin-left: auto;
          font-size: 10px;
          font-weight: 700;
          background: rgba(244, 63, 94, 0.15);
          color: #f43f5e;
          padding: 2px 7px;
          border-radius: 100px;
          letter-spacing: 0.3px;
        }

        .nb-menu-divider {
          height: 1px;
          background: oklch(var(--b3));
          margin: 4px 6px;
        }

        .nb-logout {
          color: #f43f5e;
        }

        .nb-logout:hover {
          background: rgba(244, 63, 94, 0.1);
        }
      `}</style>
    </>
  );
};

export default NavBar;
