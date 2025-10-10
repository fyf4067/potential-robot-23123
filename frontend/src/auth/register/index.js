import "../../static/css/auth/register.css";
import "../../static/css/auth/authButton.css";
import "../../static/css/auth/authPage.css";
import tokenService from "../../services/token.service";
import FormGenerator from "../../components/formGenerator/formGenerator";
import { formValidators } from "../../validators/formValidators";
import { useEffect, useRef, useState } from "react";
import ErrorModal from "../../components/ErrorModal";

export default function Register() {
  // Default to Player registration so we don't ask the user to choose
  let [type, setType] = useState("Player");
  // Authority expected by backend/mocks for a player/owner
  let [authority, setAuthority] = useState("OWNER");
  let [clinics, setClinics] = useState([]);
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const registerFormRef = useRef();

  function handleButtonClick(event) {
    const target = event.target;
    let value = target.value;
    if (value === "Back") value = null;
    else setAuthority(value);
    setType(value);
  }

  function handleSubmit({ values }) {
    if (!registerFormRef.current.validate()) return;

    const request = values;
    request["authority"] = authority;
    let state = "";

    fetch("/api/v1/auth/signup", {
      headers: { "Content-Type": "application/json" },
      method: "POST",
      body: JSON.stringify(request),
    })
      .then(function (response) {
        if (response.status === 200) {
          const loginRequest = {
            username: request.username,
            password: request.password,
          };
          fetch("/api/v1/auth/signin", {
            headers: { "Content-Type": "application/json" },
            method: "POST",
            body: JSON.stringify(loginRequest),
          })
            .then(function (response) {
              if (response.status === 200) {
                state = "200";
                return response.json();
              } else {
                state = "";
                return response.json();
              }
            })
            .then(function (data) {
              if (state !== "200") {
                setError(true);
                setErrorMessage(data.message || "Error al iniciar sesión");
              } else {
                tokenService.setUser(data);
                tokenService.updateLocalAccessToken(data.token);
                window.location.href = "/";
              }
            })
            .catch((message) => {
              setError(true);
              setErrorMessage(message || "Error al iniciar sesión");
            });
        } else if (response.status === 400) {
          return response.json().then((data) => {
            setError(true);
            setErrorMessage(data.message || "El usuario ya está registrado.");
          });
        }
      })
      .catch((message) => {
        setError(true);
        setErrorMessage(message || "Error en el registro");
      });
  }

  // inputs: username, password, firstName and lastName
  const minimalInputs = [
    {
      tag: "Username",
      name: "username",
      type: "text",
      defaultValue: "",
      isRequired: true,
      validators: [formValidators.notEmptyValidator],
    },
    {
      tag: "Password",
      name: "password",
      type: "password",
      defaultValue: "",
      isRequired: true,
      validators: [formValidators.validPassword],
    },
    {
      tag: "First Name",
      name: "firstName",
      type: "text",
      defaultValue: "",
      isRequired: true,
      validators: [formValidators.notEmptyValidator],
    },
    {
      tag: "Last Name",
      name: "lastName",
      type: "text",
      defaultValue: "",
      isRequired: true,
      validators: [formValidators.notEmptyValidator],
    },
  ];

  if (type) {
    return (
      <div className="register-page-container">
        <h1 className="register-title">Register</h1>
        <ErrorModal
          isVisible={error}
          message={errorMessage}
          onClose={() => setError(false)}
        />
        <div className="register-form-container">
          <FormGenerator
            ref={registerFormRef}
            inputs={minimalInputs}
            onSubmit={handleSubmit}
            numberOfColumns={1}
            listenEnterKey
            buttonText="Save"
            buttonClassName="register-button"
          />
        </div>
      </div>
    );
  }
}
