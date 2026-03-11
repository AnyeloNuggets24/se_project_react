import React, { useEffect, useState } from "react";
import ModalWithForm from "../ModalWithForm/ModalWithForm";

const LoginModal = ({ isOpen, onClose, onLogin, onSignUpClick }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const isSubmitEnabled = email.trim() !== "" && password.trim() !== "";

  useEffect(() => {
    if (!isOpen) {
      setErrorMessage("");
    }
  }, [isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMessage("");
    onLogin({ email, password }).catch(() => {
      setErrorMessage("Email or Password Incorrect");
    });
  };

  return (
    <ModalWithForm
      title="Log in"
      buttonText="Log in"
      secondaryButtonText="or Sign up"
      onSecondaryClick={onSignUpClick}
      isOpen={isOpen}
      onClose={onClose}
      onSubmit={handleSubmit}
      isSubmitEnabled={isSubmitEnabled}
    >
      <label htmlFor="login-email" className="modal__label">
        Email*
        <input
          id="login-email"
          className="modal__input modal__input_signup modal__input_login"
          type="email"
          placeholder="Email"
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setErrorMessage("");
          }}
          autoComplete="off"
        />
      </label>
      <label htmlFor="login-password" className="modal__label">
        Password*
        <input
          id="login-password"
          className="modal__input modal__input_signup modal__input_login"
          type="password"
          placeholder="Password"
          required
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setErrorMessage("");
          }}
          autoComplete="off"
        />
      </label>
      {errorMessage && <p className="modal__error-message">{errorMessage}</p>}
    </ModalWithForm>
  );
};

export default LoginModal;
