import closeIcon from "../../assets/close-icon.svg";
import "../ModalWithForm/ModalWithForm.css";

function ModalWithForm({
  children,
  buttonText,
  title,
  isOpen,
  onClose,
  onSubmit,
  secondaryButtonText,
  onSecondaryClick,
  isSubmitEnabled = true,
}) {
  return (
    <div className={`modal ${isOpen ? "modal_opened" : ""}`}>
      <div className="modal__content modal__content-form ">
        <h2 className="modal__title">{title}</h2>
        <button className="modal__close" type="button" onClick={onClose}>
          {/* <img src={closeIcon} alt="Close icon" /> */}
        </button>

        <form className="modal__form" onSubmit={onSubmit}>
          {children}
          <div className="modal__actions">
            <button
              type="submit"
              className={`modal__submit ${isSubmitEnabled ? "modal__submit_active" : ""}`}
              disabled={!isSubmitEnabled}
            >
              {buttonText}
            </button>

            {secondaryButtonText && onSecondaryClick && (
              <button
                type="button"
                className="modal__switch-button"
                onClick={onSecondaryClick}
              >
                {secondaryButtonText}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

export default ModalWithForm;
