// import sunny from "../../assets/sunny.png";
// import cloudy from "../../assets/cloudy.png";
import { useContext } from "react";
import { weatherOptions, defaultWeatherOption } from "../../utils/constants";
import CurrentTemperatureUnitContext from "../contexts/CurrentTemperatureUnit";
import "./Weather.css";

function WeatherCard({ weatherData }) {
  const { currentTemperatureUnit } = useContext(CurrentTemperatureUnitContext);
  console.log(weatherData.condition);

  // const filterOptions = weatherOptions.filter((option) => {
  //   return (
  //     option.day === weatherData.isDayTime &&
  //     option.condition !== weatherData.condition &&
  //     option.condition.toLowerCase() !== weatherData.condition.toLowerCase()
  //   );
  // });

  const filterOptions = weatherOptions.filter((option) => {
    return (
      option.condition === weatherData.condition &&
      option.day === weatherData.isDayTime
    );
  });

  let weatherOption;

  console.log(filterOptions);

  if (filterOptions.length === 0) {
    weatherOption =
      defaultWeatherOption[weatherData.isDayTime ? "day" : "night"];
  } else {
    weatherOption = filterOptions[0];
  }

  return (
    <section className="weather-card">
      <p className="weather-card__temp">
        {Math.round(weatherData.temp[currentTemperatureUnit])}°
        {currentTemperatureUnit}
      </p>
      <img
        src={weatherOption?.url}
        alt={`Card showing ${weatherOption?.day ? "day" : "night"}time ${
          weatherOption?.condition
        } weather`}
        className="weather-card__image"
      />
    </section>
  );
}

export default WeatherCard;
