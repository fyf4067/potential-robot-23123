import React from "react";
import { Link } from "react-router-dom";
import "../../static/css/auth/authButton.css";
import "../../static/css/auth/authPage.css";
import tokenService from "../../services/token.service";
import "../../static/css/options/options-button.css";

const Logout = () => {
  function sendLogoutRequest() {
    const jwt = window.localStorage.getItem("jwt");
    if (jwt || typeof jwt === "undefined") {
      tokenService.removeUser();
      window.location.href = "/";
    } else {
      alert("There is no user logged in");
    }
  }

  return (
    <div className='profile-background'>
      <div className="profile-container">
        <div className="auth-form-container">
          <h2 className="logout-text">
            Are you sure you want to log out?
          </h2>
          <div className="options-row">
            <button className="logout-btn blue" onClick={() => window.location.href = "/profile"}>
              No
            </button>
            <button className="logout-btn red" onClick={() => sendLogoutRequest()}>
              Yes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Logout;
