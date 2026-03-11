import React, { useState } from "react";
import ModalWithForm from "../ModalWithForm/ModalWithForm";
import "./RegisterModal.css";

const RegisterModal = ({ isOpen, onClose, onRegister, onLogInClick }) => {
  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const isSubmitEnabled =
    email.trim() !== "" &&
    password.trim() !== "" &&
    name.trim() !== "" &&
    avatar.trim() !== "";

  const handleSubmit = (e) => {
    e.preventDefault();
    onRegister({ name, avatar, email, password });
  };

  return (
    <ModalWithForm
      title="Sign up"
      buttonText="Sign up"
      secondaryButtonText="or Log in"
      onSecondaryClick={onLogInClick}
      isOpen={isOpen}
      onClose={onClose}
      onSubmit={handleSubmit}
      isSubmitEnabled={isSubmitEnabled}
    >
      <label htmlFor="register-email" className="modal__label">
        Email*
        <input
          id="register-email"
          className="modal__input modal__input_signup"
          type="email"
          placeholder="Email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="off"
        />
      </label>

      <label htmlFor="register-password" className="modal__label">
        Password*
        <input
          id="register-password"
          className="modal__input modal__input_signup"
          type="password"
          placeholder="Password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="off"
        />
      </label>

      <label htmlFor="register-name" className="modal__label">
        Name*
        <input
          id="register-name"
          className="modal__input modal__input_signup"
          type="text"
          placeholder="Name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="off"
        />
      </label>

      <label htmlFor="register-avatar" className="modal__label">
        Avatar URL*
        <input
          id="register-avatar"
          className="modal__input modal__input_signup"
          type="url"
          placeholder="Avatar URL"
          required
          value={avatar}
          onChange={(e) => setAvatar(e.target.value)}
          autoComplete="off"
        />
      </label>
    </ModalWithForm>
  );
};

export default RegisterModal;
