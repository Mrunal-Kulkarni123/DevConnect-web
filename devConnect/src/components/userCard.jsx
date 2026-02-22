import axios from "axios";
import { useDispatch } from "react-redux";
import { removeUserFromFeed } from "../utils/feedSlice";
import { BASE_URL } from "../utils/constants";
const UserCard = ({ user }) => {
  const { firstName, lastName, photoUrl, age, gender, about } = user;
  const dispatch = useDispatch();
  const handleSendRequest = async (status, userId) => {
    try {
      const res = await axios.post(
        BASE_URL + "/request/send/" + status + "/" + userId,
        {},
        { withCredentials: true },
      );
      dispatch(removeUserFromFeed(userId));
    } catch (err) {
      console.log(err.message);
    }
  };
  return (
    <div className="uc-card">
      <div className="uc-photo-wrapper">
        <img src={photoUrl} alt={firstName} className="uc-photo" />
        <div className="uc-gradient-overlay" />
        <div className="uc-name-overlay">
          <h2 className="uc-name">{firstName + " " + lastName}</h2>
          <div className="uc-badges">
            {age && <span className="uc-badge">{age} yrs</span>}
            {gender && <span className="uc-badge">{gender}</span>}
          </div>
        </div>
      </div>

      {about && (
        <div className="uc-body">
          <p className="uc-about">{about}</p>
        </div>
      )}

      <div className="uc-actions">
        <button
          className="uc-btn uc-btn-ignore"
          onClick={() => handleSendRequest("ignored", user._id)}
        >
          <span>✕</span> Ignore
        </button>
        <button
          className="uc-btn uc-btn-interested"
          onClick={() => handleSendRequest("interested", user._id)}
        >
          <span>♥</span> Interested
        </button>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Playfair+Display:wght@600&display=swap');

        .uc-card {
          font-family: 'DM Sans', sans-serif;
          width: 320px;
          border-radius: 24px;
          overflow: hidden;
          /* Use DaisyUI base color so it adapts to dark/light theme */
          background: oklch(var(--b2));
          border: 1px solid oklch(var(--b3));
          box-shadow:
            0 4px 6px -1px rgba(0,0,0,0.2),
            0 20px 40px -8px rgba(0,0,0,0.35);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .uc-card:hover {
          transform: translateY(-4px);
          box-shadow:
            0 8px 12px -2px rgba(0,0,0,0.25),
            0 30px 60px -10px rgba(0,0,0,0.4);
        }

        .uc-photo-wrapper {
          position: relative;
          width: 100%;
          height: 340px;
          overflow: hidden;
        }

        .uc-photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
          display: block;
        }

        .uc-gradient-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom,
            transparent 40%,
            rgba(10, 8, 20, 0.82) 100%
          );
        }

        .uc-name-overlay {
          position: absolute;
          bottom: 18px;
          left: 20px;
          right: 20px;
        }

        .uc-name {
          font-family: 'Playfair Display', serif;
          font-size: 24px;
          color: #fff;
          margin: 0 0 8px;
          line-height: 1.2;
          text-shadow: 0 1px 6px rgba(0,0,0,0.4);
        }

        .uc-badges {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }

        .uc-badge {
          background: rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255,255,255,0.25);
          color: #fff;
          font-size: 12px;
          font-weight: 500;
          padding: 4px 12px;
          border-radius: 100px;
          letter-spacing: 0.3px;
        }

        .uc-body {
          padding: 14px 18px 4px;
        }

        .uc-about {
          font-size: 13px;
          /* Adapts to theme text color, slightly muted */
          color: oklch(var(--bc) / 0.6);
          line-height: 1.6;
          margin: 0;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .uc-actions {
          display: flex;
          gap: 10px;
          padding: 14px 18px 18px;
        }

        .uc-btn {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 11px 14px;
          border-radius: 12px;
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          border: none;
          transition: transform 0.15s ease, box-shadow 0.15s ease, filter 0.15s ease;
          letter-spacing: 0.2px;
        }

        .uc-btn:hover {
          transform: scale(1.03);
          filter: brightness(1.08);
        }

        .uc-btn:active {
          transform: scale(0.97);
        }

        .uc-btn-ignore {
          /* Adapts to theme */
          background: oklch(var(--b3));
          color: oklch(var(--bc) / 0.7);
        }

        .uc-btn-ignore:hover {
          box-shadow: 0 2px 8px rgba(0,0,0,0.2);
        }

        .uc-btn-interested {
          background: linear-gradient(135deg, #f43f5e, #e11d48);
          color: #fff;
          box-shadow: 0 4px 14px rgba(244, 63, 94, 0.35);
        }

        .uc-btn-interested:hover {
          box-shadow: 0 6px 20px rgba(244, 63, 94, 0.5);
        }

        .uc-btn span {
          font-size: 15px;
          line-height: 1;
        }
      `}</style>
    </div>
  );
};

export default UserCard;
