import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import adminConfig from "../config/adminConfig";
import "../styles/adminProfile.css";

function Topbar({ title }) {

  const navigate = useNavigate();

  const [showProfile, setShowProfile] = useState(false);

  const [showPassword, setShowPassword] = useState(false);


  return (

    <>

      {/* =========================
          TOP BAR
      ========================= */}

      <div className="top-bar">

        <h1>
          {title}
        </h1>


        <div className="topbar-right">

          {/* ADMIN PROFILE */}

          <div
            className="admin-profile"
            onClick={() => setShowProfile(true)}
          >

            <div className="profile-icon">
              👤
            </div>

            <div className="admin-text">

              <span>
                Welcome,
              </span>

              <strong>
                Admin
              </strong>

            </div>

          </div>


          {/* LOGOUT */}
<button
  className="logout"
  onClick={() => {

    localStorage.removeItem(
      "isAdminLoggedIn"
    );

    navigate("/login");

  }}
>
  Logout
</button>

        </div>

      </div>


      {/* =========================
          ADMIN PROFILE POPUP
      ========================= */}

      {showProfile && (

        <div
          className="admin-profile-overlay"
          onClick={() => setShowProfile(false)}
        >

          <div
            className="admin-profile-modal"
            onClick={(e) => e.stopPropagation()}
          >

            {/* PROFILE ICON */}

            <div className="admin-profile-modal-icon">
              👤
            </div>


            <h2>
              Admin Profile
            </h2>


            {/* USERNAME */}

            <div className="profile-detail">

              <label>
                Username
              </label>

              <input
                type="text"
                value={adminConfig.username}
                readOnly
                className="profile-detail-input"
              />

            </div>


            {/* PASSWORD */}

            <div className="profile-detail">

              <label>
                Password
              </label>


              <div className="password-input-wrapper">

                <input
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }

                  value={adminConfig.password}

                  readOnly

                  className="profile-detail-input"
                />


                {/* EYE BUTTON */}

                <button
  type="button"
  className="password-eye"
  onClick={() =>
    setShowPassword(!showPassword)
  }
  aria-label={
    showPassword
      ? "Hide password"
      : "Show password"
  }
>
  {showPassword ? (
    <FaEyeSlash />
  ) : (
    <FaEye />
  )}
</button>

              </div>

            </div>


            {/* FORGOT OPTIONS */}

            <div className="profile-actions">

              <button
                className="profile-forgot-btn"
                onClick={() =>
                  alert(
                    `Your admin username is: ${adminConfig.username}`
                  )
                }
              >
                Forgot Username?
              </button>


              <button
                className="profile-forgot-btn"
                onClick={() =>
                  alert(
                    "For security, please contact the system administrator to reset the password."
                  )
                }
              >
                Forgot Password?
              </button>

            </div>


            {/* CLOSE */}

            <button
              className="profile-close-btn"
              onClick={() => {
                setShowProfile(false);
                setShowPassword(false);
              }}
            >
              Close
            </button>

          </div>

        </div>

      )}

    </>

  );

}

export default Topbar;