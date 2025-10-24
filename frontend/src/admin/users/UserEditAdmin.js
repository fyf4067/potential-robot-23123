import { useState } from "react";
import { Link } from "react-router-dom";
import { Form, Input, Label } from "reactstrap";
import tokenService from "../../services/token.service";
import "../../static/css/admin/userEditAdmin.css";
import getErrorModal from "../../util/getErrorModal";
import getIdFromUrl from "../../util/getIdFromUrl";
import useFetchData from "../../util/useFetchData";
import useFetchState from "../../util/useFetchState";

const jwt = tokenService.getLocalAccessToken();

export default function UserEditAdmin() {
  const emptyItem = {
    id: null,
    username: "",
    password: "",
    authority: null,
  };

  const id = getIdFromUrl(2);
  const [message, setMessage] = useState(null);
  const [visible, setVisible] = useState(false);
  const [user, setUser] = useFetchState(
    emptyItem,
    `/api/v1/users/${id}`,
    jwt,
    setMessage,
    setVisible,
    id
  );
  const auths = useFetchData(`/api/v1/users/authorities`, jwt);

  function handleChange(event) {
    const target = event.target;
    const value = target.value;
    const name = target.name;

    if (name === "authority") {
      const auth = auths.find((a) => a.id === Number(value));
      setUser({ ...user, authority: auth });
    } else {
      setUser({ ...user, [name]: value });
    }
  }

  // Validación de contraseña hecha con IA
  const isValidPassword = (password) => /^(?=.*\d).{4,20}$/.test(password);

  function handleSubmit(event) {
    event.preventDefault();

    if (user.password && !isValidPassword(user.password)) {
      setMessage(
        "The password must contain 4–20 characters and at least one number."
      );
      setVisible(true);
      return;
    }

    fetch("/api/v1/users" + (user.id ? "/" + user.id : ""), {
      method: user.id ? "PUT" : "POST",
      headers: {
        Authorization: `Bearer ${jwt}`,
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(user),
    })
      .then((response) => response.json())
      .then((json) => {
        if (json.message) {
          setMessage(json.message);
          setVisible(true);
        } else {
          window.location.href = "/users";
        }
      })
      .catch((message) => alert(message));
  }

  const modal = getErrorModal(setVisible, visible, message);

  return (
    <div className="user-edit-page">
      <h2>{user.id ? "Edit User" : "Add User"}</h2>
      {modal}
      <div className="user-edit-form">
        <Form onSubmit={handleSubmit}>
          <div>
            <Label for="username">Username</Label>
            <Input
              type="text"
              required
              name="username"
              id="username"
              value={user.username || ""}
              onChange={handleChange}
            />
          </div>

          <div>
            <Label for="password">Password</Label>
            <Input
              type="password"
              required={!user.id}
              name="password"
              id="password"
              value={user.password || ""}
              onChange={handleChange}
            />
            {user.password &&
              !isValidPassword(user.password) && (
                <p className="error-text">
                  The password must contain 4–20 characters and at least one number.
                </p>
              )}
          </div>

          <div className="user-edit-buttons">
            <button className="user-edit-button">Save</button>
            <Link to={`/users`} className="user-edit-button cancel">
              Cancel
            </Link>
          </div>
        </Form>
      </div>
    </div>
  );
}
