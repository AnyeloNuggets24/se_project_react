import "./App.css";
import { coordinates, aPIkey } from "../../utils/constants";
import Header from "../Header/Header";
import { Routes, Route } from "react-router-dom";
import Profile from "../Profile/Profile";
import Main from "../Main/Main";
import Footer from "../Footer/Footer";
import { useEffect, useState } from "react";
import ItemCard from "../ItemCard/ItemCard";
import ItemModal from "../ItemModal/ItemModal";
import { getWeather, filterWeatherData } from "../../utils/weatherapi";
import CurrentTemperatureUnitContext from "../contexts/CurrentTemperatureUnit";
import AddItemModal from "../AddItemModal/AddItemModal";
import { getItems, addItem, deleteItem } from "../../utils/api";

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
    getWeather(coordinates, aPIkey)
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
        console.log(data);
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
          prevItems.filter((item) => item._id !== _id)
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

    const handleOverlayClose = (e) => {
      if (e.target.classList.contains("modal")) {
        closeModalActive();
      }
    };

    document.addEventListener("keydown", handleEscClose);

    return () => {
      // don't forget to add a clean up function for removing the listener
      document.removeEventListener("keydown", handleEscClose);
    };
  }, [activeModal]); // watch activeModal here

  // Fetch weather data when the component mounts
  // Using the coordinates and API key from constants.js
  // and the getweather function from weatherapi.js

  return (
    <CurrentTemperatureUnitContext.Provider
      value={{ currentTemperatureUnit, handleToggleSwitchChange }}
    >
      <div className="page">
        <div className="page__content">
          <Header handleAddClick={handleAddClick} weatherData={weatherData} />
          <Routes>
            <Route
              path="/"
              element={
                <Main
                  weatherData={weatherData}
                  clothingItems={clothingItems}
                  handleCardClick={handleCardClick}
                  isWeatherDataLoaded={isWeatherDataLoaded}
                />
              }
            />
            <Route
              path="/profile"
              element={
                <Profile
                  handleCardClick={handleCardClick}
                  clothingItems={clothingItems}
                />
              }
            />
          </Routes>

          <Footer />
        </div>

        {/* 🧥 Add Garment Modal */}

        {/* <ModalWithForm
          buttonText="Add garment"
          title="New garment"
          activeModal={activeModal}
          isOpen={activeModal === "addGarment"}
          onClose={closeModalActive}
        > */}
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
            <legend className="modal__legend">Select the weather type:</legend>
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
      </div>
    </CurrentTemperatureUnitContext.Provider>
  );
}

export default App;
