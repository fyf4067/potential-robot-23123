import { useState, useEffect } from "react";
import { Form, Input, Label } from "reactstrap";
import { useNavigate } from "react-router-dom";
import tokenService from "../../services/token.service";
import jwt_decode from "jwt-decode";
import "../../static/css/admin/userEdit.css";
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

  const isValidPassword = (password) => /^(?=.*\d).{4,20}$/.test(password);

  function handleSubmit(event) {
    event.preventDefault();
    if (!user.id) return;

    if (user.password && user.password.trim() !== "") {
      if (!isValidPassword(user.password)) {
        setMessage(
          "The password must contain 4–20 characters and at least one number."
        );
        setVisible(true);
        return;
      }
    }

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
    <div className="user-edit-page">
      <h2 className="user-edit-title">Edit Profile</h2>
      {modal}
      <div className="user-edit-form-wrapper">
        <Form onSubmit={handleSubmit}>
          <div className="user-edit-field">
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

          <div className="user-edit-field">
            <Label for="password">New Password</Label>
            <Input
              type="password"
              name="password"
              id="password"
              value={user.password || ""}
              onChange={handleChange}
              placeholder="Leave empty to keep current password"
            />
            {user.password &&
              !isValidPassword(user.password) && (
                <p className="user-edit-error">
                  The password must contain 4–20 characters and at least one number.
                </p>
              )}
          </div>

          <div className="user-edit-buttons">
            <button type="submit" className="user-edit-btn">
              Save
            </button>
            <button
              type="button"
              className="user-edit-btn cancel"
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
