import { useState } from "react";
import { BASE_URL } from "../utils/constants";
import UserCard from "./userCard";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";

const EditProfile = ({ user }) => {
  const [firstName, setFirstName] = useState(user.firstName);
  const [lastName, setLastName] = useState(user.lastName);
  const [age, setAge] = useState(user.age);
  const [gender, setGender] = useState(user.gender);
  const [about, setAbout] = useState(user.about);
  const [photoUrl, setPhotoUrl] = useState(user.photoUrl);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const dispatch = useDispatch();

  const saveProfile = async () => {
    setError("");
    try {
      const res = await axios.patch(
        BASE_URL + "/profile/edit",
        { firstName, lastName, photoUrl, age, gender, about },
        { withCredentials: true },
      );
      dispatch(addUser(res?.data?.data));
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="ep-wrapper">
      {/* ── FORM ── */}
      <div className="ep-form-panel">
        <h2 className="ep-title">Edit Profile</h2>

        <div className="ep-row">
          <div className="ep-field">
            <label className="ep-label">First Name</label>
            <input
              type="text"
              className="ep-input"
              placeholder={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
          </div>
          <div className="ep-field">
            <label className="ep-label">Last Name</label>
            <input
              type="text"
              className="ep-input"
              placeholder={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>
        </div>

        <div className="ep-field">
          <label className="ep-label">Photo URL</label>
          <input
            type="text"
            className="ep-input"
            placeholder={photoUrl}
            onChange={(e) => setPhotoUrl(e.target.value)}
          />
        </div>

        <div className="ep-row">
          <div className="ep-field">
            <label className="ep-label">Age</label>
            <input
              type="text"
              className="ep-input"
              placeholder={age}
              onChange={(e) => setAge(e.target.value)}
            />
          </div>
          <div className="ep-field">
            <label className="ep-label">Gender</label>
            <input
              type="text"
              className="ep-input"
              placeholder={gender}
              onChange={(e) => setGender(e.target.value)}
            />
          </div>
        </div>

        <div className="ep-field">
          <label className="ep-label">About</label>
          <textarea
            className="ep-textarea"
            placeholder={about}
            onChange={(e) => setAbout(e.target.value)}
          />
        </div>

        {error && <p className="ep-error">{error}</p>}

        <button className="ep-save-btn" onClick={saveProfile}>
          {saved ? "✓ Saved!" : "Save Changes"}
        </button>
      </div>

      {/* ── LIVE PREVIEW ── */}
      <div className="ep-preview-panel">
        <p className="ep-preview-label">Live Preview</p>
        <UserCard
          user={{ firstName, lastName, age, gender, about, photoUrl }}
        />
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');

        .ep-wrapper {
          font-family: 'DM Sans', sans-serif;
          display: flex;
          flex-direction: row;
          align-items: flex-start;
          justify-content: center;
          gap: 40px;
          /* Use fit-content height — no viewport height constraint causing scroll */
          padding: 32px;
          box-sizing: border-box;
          background: oklch(var(--b1)); /* DaisyUI dark base color */
        }

        /* ── Form Panel ── */
        .ep-form-panel {
          background: oklch(var(--b2));
          border: 1px solid oklch(var(--b3));
          border-radius: 20px;
          padding: 28px;
          width: 100%;
          max-width: 400px;
          box-shadow: 0 4px 24px rgba(0,0,0,0.3);
          box-sizing: border-box;
          flex-shrink: 0;
        }

        .ep-title {
          font-size: 20px;
          font-weight: 700;
          color: oklch(var(--bc));
          margin: 0 0 20px;
        }

        .ep-row {
          display: flex;
          gap: 12px;
        }

        .ep-row .ep-field {
          flex: 1;
        }

        .ep-field {
          display: flex;
          flex-direction: column;
          margin-bottom: 14px;
        }

        .ep-label {
          font-size: 12px;
          font-weight: 600;
          color: oklch(var(--bc) / 0.6);
          margin-bottom: 5px;
          letter-spacing: 0.3px;
          text-transform: uppercase;
        }

        .ep-input,
        .ep-textarea {
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          color: oklch(var(--bc));
          background: oklch(var(--b1));
          border: 1.5px solid oklch(var(--b3));
          border-radius: 10px;
          padding: 9px 13px;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
          box-sizing: border-box;
          width: 100%;
        }

        .ep-input::placeholder,
        .ep-textarea::placeholder {
          color: oklch(var(--bc) / 0.35);
        }

        .ep-input:focus,
        .ep-textarea:focus {
          border-color: #f43f5e;
          box-shadow: 0 0 0 3px rgba(244, 63, 94, 0.15);
        }

        .ep-textarea {
          resize: none;
          height: 88px;
        }

        .ep-error {
          font-size: 13px;
          color: #fb7185;
          background: rgba(244, 63, 94, 0.1);
          border: 1px solid rgba(244, 63, 94, 0.25);
          border-radius: 8px;
          padding: 8px 12px;
          margin-bottom: 12px;
        }

        .ep-save-btn {
          width: 100%;
          padding: 11px;
          border: none;
          border-radius: 12px;
          background: linear-gradient(135deg, #f43f5e, #e11d48);
          color: #fff;
          font-family: 'DM Sans', sans-serif;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          box-shadow: 0 4px 14px rgba(244, 63, 94, 0.3);
          transition: transform 0.15s ease, box-shadow 0.15s ease;
          margin-top: 4px;
        }

        .ep-save-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 6px 20px rgba(244, 63, 94, 0.45);
        }

        .ep-save-btn:active {
          transform: scale(0.98);
        }

        /* ── Preview Panel ── */
        .ep-preview-panel {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          flex-shrink: 0;
        }

        .ep-preview-label {
          font-size: 11px;
          font-weight: 600;
          color: oklch(var(--bc) / 0.4);
          letter-spacing: 1px;
          text-transform: uppercase;
          margin: 0;
        }

        /* ── Responsive ── */
        @media (max-width: 860px) {
          .ep-wrapper {
            flex-direction: column;
            align-items: center;
            padding: 20px 16px;
            gap: 24px;
          }

          .ep-form-panel {
            max-width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default EditProfile;
