import { useDispatch, useSelector } from "react-redux";
import { BASE_URL } from "../utils/constants";
import { addRequests, removeRequest } from "../utils/requestsSlice";
import { useEffect } from "react";
import axios from "axios";

const Requests = () => {
  const dispatch = useDispatch();
  const requests = useSelector((store) => store.requests);

  const reviewRequest = async (status, _id) => {
    try {
      const res = axios.post(
        BASE_URL + "/request/review/" + status + "/" + _id,
        {},
        { withCredentials: true },
      );
      dispatch(removeRequest(_id));
    } catch (err) {
      console.log(err.message);
    }
  };
  const fetchRequests = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/requests", {
        withCredentials: true,
      });
      dispatch(addRequests(res.data.data));
    } catch (err) {
      console.log(err.message);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  if (!requests) return null;

  return (
    <div className="rq-wrapper">
      <div className="rq-header">
        <div className="rq-title-row">
          <div className="rq-title-dot" />
          <h1 className="rq-title">Connection Requests</h1>
        </div>
        <span className="rq-count">{requests.length} pending</span>
      </div>

      {requests.length === 0 ? (
        <div className="rq-empty">
          <div className="rq-empty-icon">📭</div>
          <p className="rq-empty-title">No pending requests</p>
          <p className="rq-empty-sub">
            When someone sends you a request, it'll show up here.
          </p>
        </div>
      ) : (
        <div className="rq-list">
          {requests.map((request) => {
            const { _id, firstName, lastName, photoUrl, age, gender, about } =
              request.fromUserId;
            return (
              <div key={_id} className="rq-card">
                <div className="rq-photo-wrapper">
                  <img
                    src={photoUrl}
                    alt={firstName}
                    className="rq-photo"
                    onError={(e) => {
                      e.target.src =
                        "https://api.dicebear.com/7.x/thumbs/svg?seed=" +
                        firstName;
                    }}
                  />
                </div>

                <div className="rq-info">
                  <h2 className="rq-name">
                    {firstName} {lastName}
                  </h2>
                  <div className="rq-badges">
                    {age && <span className="rq-badge">{age} yrs</span>}
                    {gender && <span className="rq-badge">{gender}</span>}
                  </div>
                  {about && <p className="rq-about">{about}</p>}
                </div>

                <div className="rq-actions">
                  <button
                    className="rq-btn rq-btn-reject"
                    onClick={() => reviewRequest("rejected", request._id)}
                  >
                    ✕ Reject
                  </button>
                  <button
                    className="rq-btn rq-btn-accept"
                    onClick={() => reviewRequest("accepted", request._id)}
                  >
                    ♥ Accept
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@600&display=swap');

        .rq-wrapper {
          font-family: 'DM Sans', sans-serif;
          min-height: 100vh;
          background: oklch(var(--b1));
          padding: 40px 32px;
          box-sizing: border-box;
        }

        /* ── Header ── */
        .rq-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          max-width: 900px;
          margin: 0 auto 32px;
        }

        .rq-title-row {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .rq-title-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: linear-gradient(135deg, #f43f5e, #e11d48);
          box-shadow: 0 0 10px rgba(244, 63, 94, 0.6);
          flex-shrink: 0;
        }

        .rq-title {
          font-family: 'Playfair Display', serif;
          font-size: 28px;
          color: oklch(var(--bc));
          margin: 0;
        }

        .rq-count {
          font-size: 13px;
          font-weight: 600;
          color: oklch(var(--bc) / 0.4);
          background: oklch(var(--b2));
          border: 1px solid oklch(var(--b3));
          padding: 5px 14px;
          border-radius: 100px;
          letter-spacing: 0.3px;
        }

        /* ── List ── */
        .rq-list {
          display: flex;
          flex-direction: column;
          gap: 14px;
          max-width: 900px;
          margin: 0 auto;
        }

        /* ── Card ── */
        .rq-card {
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

        .rq-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 32px rgba(0,0,0,0.3);
          border-color: rgba(244, 63, 94, 0.25);
        }

        /* ── Photo ── */
        .rq-photo-wrapper {
          flex-shrink: 0;
          width: 72px;
          height: 72px;
          border-radius: 50%;
          overflow: hidden;
          border: 2px solid oklch(var(--b3));
          box-shadow: 0 0 0 3px rgba(244, 63, 94, 0.15);
        }

        .rq-photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
        }

        /* ── Info ── */
        .rq-info {
          flex: 1;
          min-width: 0;
        }

        .rq-name {
          font-family: 'Playfair Display', serif;
          font-size: 18px;
          color: oklch(var(--bc));
          margin: 0 0 6px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .rq-badges {
          display: flex;
          gap: 6px;
          margin-bottom: 6px;
          flex-wrap: wrap;
        }

        .rq-badge {
          font-size: 11px;
          font-weight: 600;
          color: oklch(var(--bc) / 0.6);
          background: oklch(var(--b2));
          padding: 3px 10px;
          border-radius: 100px;
          letter-spacing: 0.3px;
        }

        .rq-about {
          font-size: 13px;
          color: oklch(var(--bc) / 0.5);
          margin: 0;
          line-height: 1.5;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        /* ── Action Buttons ── */
        .rq-actions {
          display: flex;
          flex-direction: column;
          gap: 8px;
          flex-shrink: 0;
        }

        .rq-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 9px 20px;
          border-radius: 10px;
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          border: none;
          transition: transform 0.15s, box-shadow 0.15s, filter 0.15s;
          white-space: nowrap;
        }

        .rq-btn:hover {
          transform: translateY(-1px);
          filter: brightness(1.08);
        }

        .rq-btn:active {
          transform: scale(0.96);
        }

        .rq-btn-reject {
          background: oklch(var(--b2));
          color: oklch(var(--bc) / 0.6);
          border: 1px solid rgba(255,255,255,0.06);
        }

        .rq-btn-reject:hover {
          background: rgba(255,255,255,0.07);
          box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        }

        .rq-btn-accept {
          background: linear-gradient(135deg, #f43f5e, #e11d48);
          color: #fff;
          box-shadow: 0 3px 12px rgba(244, 63, 94, 0.35);
        }

        .rq-btn-accept:hover {
          box-shadow: 0 5px 18px rgba(244, 63, 94, 0.5);
        }

        /* ── Empty State ── */
        .rq-empty {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 80px 20px;
        }

        .rq-empty-icon {
          font-size: 48px;
          margin-bottom: 8px;
        }

        .rq-empty-title {
          font-family: 'Playfair Display', serif;
          font-size: 22px;
          color: oklch(var(--bc));
          margin: 0;
        }

        .rq-empty-sub {
          font-size: 14px;
          color: oklch(var(--bc) / 0.45);
          margin: 0;
        }

        /* ── Responsive ── */
        @media (max-width: 600px) {
          .rq-wrapper {
            padding: 24px 16px;
          }

          .rq-card {
            flex-direction: column;
            align-items: flex-start;
          }

          .rq-actions {
            flex-direction: row;
            width: 100%;
          }

          .rq-btn {
            flex: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default Requests;
