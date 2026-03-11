import { useContext, useEffect } from "react";
import CurrentUserContext from "../../contexts/CurrentUserContext";
import { useForm } from "../../hooks/useForm";
import ModalWithForm from "../ModalWithForm/ModalWithForm";

const EditProfileModal = ({ isOpen, onEditProfile, onCloseModal }) => {
  const currentUser = useContext(CurrentUserContext);
  const defaultValues = {
    name: "",
    avatar: "",
  };

  const { values, handleChange, resetForm, setValues } = useForm(defaultValues);
  const isSubmitEnabled =
    (values.name || "").trim() !== "" && (values.avatar || "").trim() !== "";

  useEffect(() => {
    if (currentUser && isOpen) {
      setValues({
        name: currentUser.name,
        avatar: currentUser.avatar,
      });
    }
  }, [currentUser, isOpen, setValues]);

  function handleSubmit(evt) {
    evt.preventDefault();
    onEditProfile(values);
    resetForm();
  }

  return (
    <ModalWithForm
      buttonText="Change Profile"
      title="Change Profile"
      onClose={onCloseModal}
      isOpen={isOpen}
      onSubmit={handleSubmit}
      isSubmitEnabled={isSubmitEnabled}
    >
      <label htmlFor="name" className="modal__label">
        Name{" "}
        <input
          type="text"
          className="modal__input"
          id="name"
          name="name"
          value={values.name}
          onChange={handleChange}
          placeholder="Name"
          autoComplete="off"
          required
        />
      </label>

      <label htmlFor="avatar" className="modal__label">
        Avatar{" "}
        <input
          type="url"
          className="modal__input"
          id="avatar"
          name="avatar"
          value={values.avatar}
          onChange={handleChange}
          placeholder="Avatar URL"
          autoComplete="off"
          required
        />
      </label>
    </ModalWithForm>
  );
};

export default EditProfileModal;
