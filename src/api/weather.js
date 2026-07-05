import axios from "axios";

export const getWeatherData = async (
  coordinates,
  units
) => {
  const {temperatureUnit, windSpeedUnit, precipitationUnit } = units;
  const response = await axios.get("https://api.open-meteo.com/v1/forecast", {
    params: {
      latitude: coordinates.latitude,
      longitude: coordinates.longitude,
      daily: "temperature_2m_max,temperature_2m_min,weather_code",
      hourly: "temperature_2m,weather_code",
      current:
        "temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,precipitation,weather_code",
      wind_speed_unit: windSpeedUnit,
      temperature_unit: temperatureUnit,
      precipitation_unit: precipitationUnit,
      format: "json",
    },
  });

  return response.data;
};
