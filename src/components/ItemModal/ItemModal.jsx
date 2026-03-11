import "./ItemModal.css";
import closeIcon from "../../assets/close-icon.svg";
import { useContext } from "react";
import CurrentUserContext from "../../contexts/CurrentUserContext";

function ItemModal({ activeModal, onClose, card, onDelete }) {
  const currentUser = useContext(CurrentUserContext);

  return (
    <div className={`modal ${activeModal === "preview" ? "modal_opened" : ""}`}>
      <div className="modal__content modal__content_type_image">
        <button
          className="modal__close-btn_type_preview"
          type="button"
          onClick={onClose}
        ></button>

        <img src={card.imageUrl} alt={card.name} className="modal__image " />
        <div className="modal__footer">
          <h2 className="modal__caption">{card.name}</h2>
          <p className="modal__weather">Weather: {card.weather}</p>
          {currentUser && currentUser?._id === card?.owner && (
            <button
              className="modal__delete-button"
              type="button"
              onClick={() => onDelete(card._id)}
            >
              Delete Item
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default ItemModal;
