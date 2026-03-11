import "./App.css";
import { coordinates, apiKey } from "../../utils/constants";
import Header from "../Header/Header";
import { Routes, Route } from "react-router-dom";
import Profile from "../Profile/Profile";
import EditProfileModal from "../EditProfileModal/EditProfileModal";
import Main from "../Main/Main";
import LoginModal from "../LoginModal/LoginModal";
import RegisterModal from "../RegisterModal/RegisterModal";
import ProtectedRoute from "../ProtectedRoute/ProtectedRoute";

import { checkToken, signin, signup } from "../../utils/auth";
import Footer from "../Footer/Footer";
import { useEffect, useState } from "react";
import ItemModal from "../ItemModal/ItemModal";
import { getWeather, filterWeatherData } from "../../utils/weatherapi";
import CurrentTemperatureUnitContext from "../../contexts/CurrentTemperatureUnit";
import CurrentUserContext from "../../contexts/CurrentUserContext";
import AddItemModal from "../AddItemModal/AddItemModal";
import {
  getItems,
  addItem,
  deleteItem,
  addCardLike,
  removeCardLike,
  updateProfile,
} from "../../utils/api";

function App() {
  // 🧭 State for weather data
  const [weatherData, setWeatherData] = useState({
    type: "",
    temp: { F: 999, C: 999 },
    city: "",
    condition: "",
    isDayTime: true,
  });

  const [isWeatherDataLoaded, setIsWeatherDataLoaded] = useState(false);

  useEffect(() => {
    setIsWeatherDataLoaded(false);
    getWeather(coordinates, apiKey)
      .then((data) => {
        const filteredData = filterWeatherData(data);
        setWeatherData(filteredData);
      })
      .catch(console.error)
      .finally(() => {
        setIsWeatherDataLoaded(true);
      });

    getItems()
      .then((data) => {
        setClothingItems(data.reverse());
      })
      .catch(console.error);
  }, []);

  const [activeModal, setActiveModal] = useState("");
  const [selectedCard, setSelectedCard] = useState({}); // State for the selected card

  // State for clothing items
  const [clothingItems, setClothingItems] = useState([]);

  const [currentTemperatureUnit, setCurrentTemperatureUnit] = useState("F");

  const handleToggleSwitchChange = () => {
    setCurrentTemperatureUnit(currentTemperatureUnit === "F" ? "C" : "F");
  };

  // Function to handle card click and open the preview modal

  const handleCardClick = (card) => {
    setActiveModal("preview");
    setSelectedCard(card);
  };

  const handleAddClick = () => {
    setActiveModal("addGarment");
  };

  const handleEditProfileClick = () => {
    setActiveModal("editProfile");
  };

  const onAddItem = (inputValues) => {
    const newCardData = {
      name: inputValues.name,
      imageUrl: inputValues.imageUrl,
      weather: inputValues.weatherType,
    };

    addItem(newCardData)
      .then((addedItem) => {
        setClothingItems((prevItems) => [addedItem, ...prevItems]);
        closeModalActive();
      })
      .catch(console.error);
  };

  const handleDeleteItem = (_id) => {
    deleteItem(_id)
      .then(() => {
        setClothingItems((prevItems) =>
          prevItems.filter((item) => item._id !== _id),
        );

        setActiveModal("");
      })
      .catch(console.error);
  };

  const closeModalActive = () => {
    setActiveModal("");
  };

  useEffect(() => {
    if (!activeModal) return; // stop the effect not to add the listener if there is no active modal

    const handleEscClose = (e) => {
      // define the function inside useEffect not to lose the reference on rerendering
      if (e.key === "Escape") {
        closeModalActive();
      }
    };

    document.addEventListener("keydown", handleEscClose);

    return () => {
      // don't forget to add a clean up function for removing the listener
      document.removeEventListener("keydown", handleEscClose);
    };
  }, [activeModal]);

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  const handleLogin = ({ email, password }) => {
    return signin({ email, password })
      .then((res) => {
        if (!res.token) throw new Error("No token returned");
        localStorage.setItem("jwt", res.token);
        return checkToken(res.token);
      })
      .then((user) => {
        setIsLoggedIn(true);
        setCurrentUser(user);
        closeModalActive();
      })
      .catch((err) => {
        console.error(err);
        throw err;
      });
  };

  const handleSignout = () => {
    localStorage.removeItem("jwt");
    setIsLoggedIn(false);
    setCurrentUser(null);
    setActiveModal("");
  };

  const handleRegister = ({ name, avatar, email, password }) => {
    return signup({ name, avatar, email, password })
      .then(() => handleLogin({ email, password }))
      .catch(console.error);
  };

  useEffect(() => {
    const token = localStorage.getItem("jwt");
    if (!token) return;

    checkToken(token)
      .then((user) => {
        setIsLoggedIn(true);
        setCurrentUser(user);
      })
      .catch(() => {
        localStorage.removeItem("jwt");
        setIsLoggedIn(false);
        setCurrentUser(null);
      });
  }, []);

  const handleEditProfile = ({ name, avatar }) => {
    updateProfile({ name, avatar })
      .then((updatedUser) => {
        setCurrentUser(updatedUser);
        closeModalActive();
      })
      .catch(console.error);
  };

  const handleCardLike = ({ cardId, isLiked }) => {
    const request = isLiked ? removeCardLike(cardId) : addCardLike(cardId);

    request
      .then((updatedCard) => {
        setClothingItems((items) =>
          items.map((item) => (item._id === cardId ? updatedCard : item)),
        );
      })
      .catch(console.error);
  };

  return (
    <CurrentUserContext.Provider value={currentUser}>
      <div className="page">
        <CurrentTemperatureUnitContext.Provider
          value={{ currentTemperatureUnit, handleToggleSwitchChange }}
        >
          <div className="page__content">
            <Header
              handleAddClick={handleAddClick}
              handleRegister={() => setActiveModal("register")}
              handleLogin={() => setActiveModal("login")}
              weatherData={weatherData}
              isLoggedIn={isLoggedIn}
              currentUser={currentUser}
            />
            <Routes>
              <Route
                path="/"
                element={
                  <Main
                    weatherData={weatherData}
                    clothingItems={clothingItems}
                    handleCardClick={handleCardClick}
                    onCardLike={handleCardLike}
                    isWeatherDataLoaded={isWeatherDataLoaded}
                  />
                }
              />
              <Route
                path="/profile"
                element={
                  <ProtectedRoute isLoggedIn={isLoggedIn}>
                    <Profile
                      handleCardClick={handleCardClick}
                      handleAddClick={handleAddClick}
                      clothingItems={clothingItems}
                      onCardLike={handleCardLike}
                      handleEditProfile={handleEditProfile}
                      handleEditProfileClick={handleEditProfileClick}
                      handleSignout={handleSignout}
                    />
                  </ProtectedRoute>
                }
              />
            </Routes>

            <Footer />
          </div>

          <AddItemModal
            isOpen={activeModal === "addGarment"}
            onCloseModal={closeModalActive}
            onAddItem={onAddItem}
          >
            <label htmlFor="name" className="modal__label">
              Name{" "}
              <input
                type="text"
                className="modal__input"
                id="name"
                placeholder="Name"
                autoComplete="off" // to prvent autofill warning in console
                required
              />
            </label>

            <label htmlFor="imageUrl" className="modal__label">
              Image{" "}
              <input
                type="url"
                className="modal__input"
                id="imageUrl"
                placeholder="Image URL"
                autoComplete="off" // to prvent autofill warning in console
                required
              />
            </label>

            <fieldset className="modal__fieldset">
              <legend className="modal__legend">
                Select the weather type:
              </legend>
              <div>
                <input
                  className="modal__radio-buttons"
                  type="radio"
                  id="hot"
                  name="weatherType"
                  value="hot"
                  autoComplete="off" // to prvent autofill warning in console
                />
                <label className="modal__label_radio" htmlFor="hot">
                  Hot
                </label>
              </div>

              <div>
                <input
                  className="modal__radio-buttons"
                  type="radio"
                  id="warm"
                  name="weatherType"
                  value="warm"
                  autoComplete="off" // to prvent autofill warning in console
                />
                <label className="modal__label_radio" htmlFor="warm">
                  Warm
                </label>
              </div>

              <div>
                <input
                  className="modal__radio-buttons"
                  type="radio"
                  id="cold"
                  name="weatherType"
                  value="cold"
                  autoComplete="off" // to prvent autofill warning in console
                />
                <label className="modal__label_radio" htmlFor="cold">
                  Cold
                </label>
              </div>
            </fieldset>
          </AddItemModal>

          <ItemModal
            activeModal={activeModal}
            card={selectedCard}
            onClose={closeModalActive}
            onDelete={handleDeleteItem}
          />

          <EditProfileModal
            isOpen={activeModal === "editProfile"}
            onEditProfile={handleEditProfile}
            onCloseModal={closeModalActive}
          />

          <LoginModal
            isOpen={activeModal === "login"}
            onClose={closeModalActive}
            onLogin={handleLogin}
            onSignUpClick={() => setActiveModal("register")}
          />
          <RegisterModal
            isOpen={activeModal === "register"}
            onClose={closeModalActive}
            onRegister={handleRegister}
            onLogInClick={() => setActiveModal("login")}
          />
        </CurrentTemperatureUnitContext.Provider>
      </div>
    </CurrentUserContext.Provider>
  );
}

export default App;
