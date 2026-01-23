import "./ClothesSection.css";
import ItemCard from "../ItemCard/ItemCard";

export default function ClothesSection({
  handleCardClick,
  clothingItems,
  handleAddClick,
}) {
  return (
    <div className="clothes-section">
      <div className="clothes-section__row">
        <h2 className="clothes-section__title">Your Item</h2>
        <button className="clothes-section__btn" onClick={handleAddClick}>
          Add new
        </button>
      </div>
      <ul className="clothes-section__list">
        {clothingItems.map((item) => {
          return (
            <ItemCard
              key={item._id}
              item={item}
              onCardClick={handleCardClick}
              handleAddClick={handleAddClick}
            />
          );
        })}
      </ul>
    </div>
  );
}
