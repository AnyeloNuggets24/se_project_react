import "./ItemCard.css";
import { useContext } from "react";
import CurrentUserContext from "../../contexts/CurrentUserContext";
import fallbackImage from "../../assets/item-placeholder.svg";

function ItemCard({ item, onCardClick, onCardLike }) {
  const currentUser = useContext(CurrentUserContext);

  const isLiked = item.likes.includes(currentUser?._id);

  const handleCardClick = () => {
    onCardClick(item);
  };

  const handleLike = () => {
    if (typeof onCardLike !== "function") return;
    onCardLike({ cardId: item._id, isLiked });
  };

  return (
    <li className="card">
      <h2 className="card__name">{item.name}</h2>
      <img
        onClick={handleCardClick}
        className="card__image"
        src={item.imageUrl}
        alt={item.name}
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = fallbackImage;
        }}
      />
      {currentUser && (
        <button
          type="button"
          className={`card__like-button ${isLiked ? "card__like-button_liked" : ""}`}
          onClick={handleLike}
          aria-label={isLiked ? "Unlike item" : "Like item"}
          title={isLiked ? "Unlike" : "Like"}
        />
      )}
    </li>
  );
}

export default ItemCard;
