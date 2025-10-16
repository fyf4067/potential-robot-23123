import { useState, useEffect } from "react";
import { Form, Input, Label } from "reactstrap";
import { useNavigate } from "react-router-dom";
import tokenService from "../../services/token.service";
import jwt_decode from "jwt-decode";
import "../../static/css/admin/adminPage.css";
import getErrorModal from "../../util/getErrorModal";

export default function UserProfileEdit() {
  const [user, setUser] = useState({
    id: null,
    username: "",
    password: "",
    authority: null,
  });
  const [message, setMessage] = useState(null);
  const [visible, setVisible] = useState(false);
  const navigate = useNavigate();

  const jwt = tokenService.getLocalAccessToken();

  useEffect(() => {
    if (!jwt) return;

    const decoded = jwt_decode(jwt);
    const username = decoded.sub;

    fetch("/api/v1/users", {
      headers: {
        Authorization: `Bearer ${jwt}`,
        Accept: "application/json",
      },
    })
      .then((res) => res.json())
      .then((users) => {
        const currentUser = users.find((u) => u.username === username);
        if (!currentUser) throw new Error("Current user not found");

        setUser({
          id: currentUser.id,
          username: currentUser.username,
          password: "",
          authority: currentUser.authority,
        });
      })
      .catch((err) => {
        console.error(err);
        setMessage("Error loading profile");
        setVisible(true);
      });
  }, [jwt]);

  function handleChange(event) {
    const { name, value } = event.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!user.id) return;

    const body = {
      username: user.username,
      authority: user.authority,
    };
    if (user.password && user.password.trim() !== "") {
      body.password = user.password;
    }

    fetch(`/api/v1/users/${user.id}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${jwt}`,
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    })
      .then((res) => res.json())
      .then((json) => {
        if (json.message) {
          setMessage(json.message);
          setVisible(true);
        } else if (json.token) {
          tokenService.updateLocalAccessToken(json.token);
          window.alert("Profile updated successfully!");
          navigate("/profile");
        } else {
          window.alert(
            "Profile updated! Please log in again with your new credentials."
          );
          tokenService.removeUser();
          navigate("/login");
        }
      })
      .catch((err) => {
        console.error(err);
        setMessage("Failed to update profile");
        setVisible(true);
      });
  }

  const modal = getErrorModal(setVisible, visible, message);

  return (
    <div className="auth-page-container">
      <h2>Edit Profile</h2>
      {modal}
      <div className="auth-form-container">
        <Form onSubmit={handleSubmit}>
          <div className="custom-form-input">
            <Label for="username">Username</Label>
            <Input
              type="text"
              name="username"
              id="username"
              value={user.username || ""}
              onChange={handleChange}
              required
            />
          </div>

          <div className="custom-form-input">
            <Label for="password">New Password</Label>
            <Input
              type="password"
              name="password"
              id="password"
              value={user.password || ""}
              onChange={handleChange}
              placeholder="Leave empty to keep current password"
            />
          </div>

          <div className="custom-button-row">
            <button className="auth-button">Save</button>
            <button
              type="button"
              className="auth-button"
              onClick={() => navigate("/profile")}
            >
              Cancel
            </button>
          </div>
        </Form>
      </div>
    </div>
  );
}
