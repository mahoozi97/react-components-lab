import { WeatherData } from "./WeatherData";
import { WeatherIcon } from "./WeatherIcon";
import "./WeatherForecast.css";

export const WeatherForecast = (props) => {
  const { day, img, imgAlt, conditions, time } = props;
  return (
    <div className="weather">
      <h2>{day}</h2>
      <WeatherIcon img={img} imgAlt={imgAlt} />
      <WeatherData conditions={conditions} time={time} />
    </div>
  );
};
