import "./App.css";
import {
  coordinates,
  aPIkey,
  defaultClothingItems,
} from "../../utils/constants";
import Header from "../Header/Header";
import Main from "../Main/Main";
import Footer from "../Footer/Footer";
import { useEffect, useState } from "react";
import ModalWithForm from "../ModalWithForm/ModalWithForm";
import ItemCard from "../ItemCard/ItemCard";
import ItemModal from "../ItemModal/ItemModal";
import { getWeather, filterWeatherData } from "../../utils/weatherapi";

function App() {
  // 🧭 State for weather data
  const [weatherData, setWeatherData] = useState({
    type: "",
    temp: { F: 999, C: 999 },
    city: "",
  });
  const [activeModal, setActiveModal] = useState("");
  const [selectedCard, setSelectedCard] = useState({}); // State for the selected card

  // State for clothing items
  const [clothingItems, setClothingItems] = useState(defaultClothingItems);

  // Function to handle card click and open the preview modal

  const handleCardClick = (card) => {
    setActiveModal("preview");
    setSelectedCard(card);
  };

  const handleAddClick = () => {
    setActiveModal("addGarment");
  };

  const closeModalActive = () => {
    setActiveModal("");
  };

  // Fetch weather data when the component mounts
  // Using the coordinates and API key from constants.js
  // and the getweather function from weatherapi.js

  useEffect(() => {
    getWeather(coordinates, aPIkey)
      .then((data) => {
        const filteredData = filterWeatherData(data);
        setWeatherData(filteredData);
      })
      .catch(console.error);
  }, []);

  return (
    <div className="page">
      <div className="page__content">
        <Header handleAddClick={handleAddClick} weatherData={weatherData} />
        <Main
          weatherData={weatherData}
          clothingItems={clothingItems}
          handleCardClick={handleCardClick}
        />
        <Footer />
      </div>

      {/* 🧥 Add Garment Modal */}

      <ModalWithForm
        buttonText="Add garment"
        title="New garment"
        activeModal={activeModal}
        onClose={closeModalActive}
      >
        <label htmlFor="name" className="modal__label">
          Name{" "}
          <input
            type="text"
            className="modal__input"
            id="name"
            placeholder="Name"
          />
        </label>

        <label htmlFor="imageUrl" className="modal__label">
          Image{" "}
          <input
            type="url"
            className="modal__input"
            id="imageUrl"
            placeholder="Image URL"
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
            />
            <label className="modal__label_radio" htmlFor="cold">
              Cold
            </label>
          </div>
        </fieldset>
      </ModalWithForm>
      <ItemModal
        activeModal={activeModal}
        card={selectedCard}
        onClose={closeModalActive}
      />
    </div>
  );
}

export default App;
