import WeatherCard from "../WeatherCard/WeatherCard";
import ItemCard from "../ItemCard/ItemCard";
import { useContext } from "react";
import CurrentTemperatureUnitContext from "../../contexts/CurrentTemperatureUnit";
import "./Main.css";

function Main({
  weatherData,
  handleCardClick,
  clothingItems,
  onCardLike,
  isWeatherDataLoaded,
}) {
  const { currentTemperatureUnit } = useContext(CurrentTemperatureUnitContext);
  const weatherMatchedItems = clothingItems.filter(
    (item) => item.weather === weatherData.type,
  );
  const visibleItems =
    weatherMatchedItems.length > 0 ? weatherMatchedItems : clothingItems;

  if (!isWeatherDataLoaded) {
    return (
      <main className="main">
        <div className="spinner"></div>
        <p className="loading">Loading...</p>
      </main>
    );
  }

  return (
    <main>
      <WeatherCard weatherData={weatherData} />
      <section className="cards">
        <p className="cards__texts">
          Today is {Math.round(weatherData.temp[currentTemperatureUnit])} &deg;{" "}
          {currentTemperatureUnit} / You may want to wear:
        </p>
        <ul className="cards__list">
          {visibleItems.map((item) => {
            return (
              <ItemCard
                key={item._id}
                item={item}
                onCardClick={handleCardClick}
                onCardLike={onCardLike}
              />
            );
          })}
        </ul>
      </section>
    </main>
  );
}

export default Main;
