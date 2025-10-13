// import sunny from "../../assets/sunny.png";
// import cloudy from "../../assets/cloudy.png";
import { weatherOptions, defaultWeatherOption } from "../../utils/constants";
import "./Weather.css";

function WeatherCard({ weatherData }) {
  console.log(weatherData);
  const filterOptions = weatherOptions.filter((option) => {
    return (
      option.day === weatherData.isDayTime &&
      option.condition.toLowerCase() === weatherData.condition
    );
  });
  console.log("Fiiltered", filterOptions);

  let weatherOption;

  if (filterOptions.length === 0) {
    weatherOption =
      defaultWeatherOption[weatherData.isDayTime ? "day" : "night"];
  } else {
    weatherOption = filterOptions[0];
  }



  return (
    <section className="weather-card">
      <p className="weather-card__temp">{weatherData.temp.F}&deg;F</p>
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
