import "./SideBar.css";
import { useContext } from "react";
import CurrentUserContext from "../../contexts/CurrentUserContext";

export default function SideBar({ editProfileClick, handleSignout }) {
  const currentUser = useContext(CurrentUserContext);

  const { name, avatar } = currentUser || {};
  return (
    <aside className="sidebar">
      <div className="sidebar__user">
        <div className="sidebar__identity">
          <img src={avatar} alt={name} className="sidebar__avatar" />
          <p className="sidebar__username">{name}</p>
        </div>

        <button className="sidebar__edit-button" onClick={editProfileClick}>
          Change Profile
        </button>
        <button className="sidebar__signout-button" onClick={handleSignout}>
          Log Out
        </button>
      </div>
    </aside>
  );
}
