import { useEffect } from "react";
import { BASE_URL } from "../utils/constants";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { addConnections } from "../utils/connectionSlice";

const Connections = () => {
  const connections = useSelector((store) => store.connections);
  const dispatch = useDispatch();

  const fetchConnections = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/connections", {
        withCredentials: true,
      });
      dispatch(addConnections(res.data.data));
    } catch (err) {
      console.log(err.message);
    }
  };

  useEffect(() => {
    fetchConnections();
  }, []);

  if (!connections) return null;

  return (
    <div className="cn-wrapper">
      <div className="cn-header">
        <div className="cn-title-row">
          <div className="cn-title-dot" />
          <h1 className="cn-title">My Connections</h1>
        </div>
        <span className="cn-count">{connections.length} people</span>
      </div>

      {connections.length === 0 ? (
        <div className="cn-empty">
          <div className="cn-empty-icon">🔍</div>
          <p className="cn-empty-title">No connections yet</p>
          <p className="cn-empty-sub">
            Start exploring and connect with developers!
          </p>
        </div>
      ) : (
        <div className="cn-grid">
          {connections.map((connection) => {
            const { _id, firstName, lastName, photoUrl, age, gender, about } =
              connection;
            return (
              <div key={_id} className="cn-card">
                <div className="cn-photo-wrapper">
                  <img
                    src={photoUrl}
                    alt={firstName}
                    className="cn-photo"
                    onError={(e) => {
                      e.target.src =
                        "https://api.dicebear.com/7.x/thumbs/svg?seed=" +
                        firstName;
                    }}
                  />
                </div>
                <div className="cn-info">
                  <h2 className="cn-name">
                    {firstName} {lastName}
                  </h2>
                  <div className="cn-badges">
                    {age && <span className="cn-badge">{age} yrs</span>}
                    {gender && <span className="cn-badge">{gender}</span>}
                  </div>
                  {about && <p className="cn-about">{about}</p>}
                  <button className="cn-msg-btn">Message</button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@600&display=swap');

        .cn-wrapper {
          font-family: 'DM Sans', sans-serif;
          min-height: 100vh;
          background: oklch(var(--b1));
          padding: 40px 32px;
          box-sizing: border-box;
        }

        /* ── Header ── */
        .cn-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          max-width: 900px;
          margin: 0 auto 32px;
        }

        .cn-title-row {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .cn-title-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: linear-gradient(135deg, #f43f5e, #e11d48);
          box-shadow: 0 0 10px rgba(244, 63, 94, 0.6);
          flex-shrink: 0;
        }

        .cn-title {
          font-family: 'Playfair Display', serif;
          font-size: 28px;
          color: oklch(var(--bc));
          margin: 0;
        }

        .cn-count {
          font-size: 13px;
          font-weight: 600;
          color: oklch(var(--bc) / 0.4);
          background: oklch(var(--b2));
          border: 1px solid oklch(var(--b3));
          padding: 5px 14px;
          border-radius: 100px;
          letter-spacing: 0.3px;
        }

        /* ── Grid ── */
        .cn-grid {
          display: flex;
          flex-direction: column;
          gap: 14px;
          max-width: 900px;
          margin: 0 auto;
        }

        /* ── Card ── */
        .cn-card {
          display: flex;
          align-items: center;
          gap: 20px;
          background: oklch(var(--b3));
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 18px;
          padding: 18px 20px;
          box-shadow: 0 4px 24px rgba(0,0,0,0.35);
          transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s;
        }

        .cn-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 32px rgba(0,0,0,0.3);
          border-color: rgba(244, 63, 94, 0.3);
        }

        /* ── Photo ── */
        .cn-photo-wrapper {
          flex-shrink: 0;
          width: 72px;
          height: 72px;
          border-radius: 50%;
          overflow: hidden;
          border: 2px solid oklch(var(--b3));
          box-shadow: 0 0 0 3px rgba(244, 63, 94, 0.15);
        }

        .cn-photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
        }

        /* ── Info ── */
        .cn-info {
          flex: 1;
          min-width: 0;
        }

        .cn-name {
          font-family: 'Playfair Display', serif;
          font-size: 18px;
          color: oklch(var(--bc));
          margin: 0 0 6px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .cn-badges {
          display: flex;
          gap: 6px;
          margin-bottom: 8px;
          flex-wrap: wrap;
        }

        .cn-badge {
          font-size: 11px;
          font-weight: 600;
          color: oklch(var(--bc) / 0.6);
          background: oklch(var(--b3));
          padding: 3px 10px;
          border-radius: 100px;
          letter-spacing: 0.3px;
        }

        .cn-about {
          font-size: 13px;
          color: oklch(var(--bc) / 0.5);
          margin: 0;
          line-height: 1.5;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        /* ── Message Button ── */
        .cn-msg-btn {
          margin-top: 12px;
          padding: 8px 20px;
          border: none;
          border-radius: 10px;
          background: linear-gradient(135deg, #f43f5e, #e11d48);
          color: #fff;
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          box-shadow: 0 3px 12px rgba(244, 63, 94, 0.35);
          transition: transform 0.15s, box-shadow 0.15s;
        }

        .cn-msg-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 5px 18px rgba(244, 63, 94, 0.5);
        }

        .cn-msg-btn:active {
          transform: scale(0.97);
        }

        /* ── Empty State ── */
        .cn-empty {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 80px 20px;
        }

        .cn-empty-icon {
          font-size: 48px;
          margin-bottom: 8px;
        }

        .cn-empty-title {
          font-family: 'Playfair Display', serif;
          font-size: 22px;
          color: oklch(var(--bc));
          margin: 0;
        }

        .cn-empty-sub {
          font-size: 14px;
          color: oklch(var(--bc) / 0.45);
          margin: 0;
        }

        /* ── Responsive ── */
        @media (max-width: 600px) {
          .cn-wrapper {
            padding: 24px 16px;
          }

          .cn-card {
            flex-direction: column;
            align-items: flex-start;
            text-align: left;
          }
        }
      `}</style>
    </div>
  );
};

export default Connections;
