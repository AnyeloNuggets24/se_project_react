import SideBar from "../SideBar/SideBar";
import ClothesSection from "../ClothesSection/ClothesSection";
import "./Profile.css";

export default function Profile({
  handleCardClick,
  clothingItems,
  handleAddClick,
  onCardLike,
  handleEditProfileClick,
  handleSignout,
}) {
  return (
    <div className="profile">
      <section className="profil-sidebar">
        <SideBar
          editProfileClick={handleEditProfileClick}
          handleSignout={handleSignout}
        />
      </section>
      <section className="profile-clothes">
        <ClothesSection
          handleCardClick={handleCardClick}
          clothingItems={clothingItems}
          handleAddClick={handleAddClick}
          onCardLike={onCardLike}
          handleEditProfileClick={handleEditProfileClick}
          onSignout={handleSignout}
        />
      </section>
    </div>
  );
}
