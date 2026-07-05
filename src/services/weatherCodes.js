import sunny from "../assets/images/icon-sunny.webp";
import partlyCloudy from "../assets/images/icon-partly-cloudy.webp";
import drizzle from "../assets/images/icon-drizzle.webp";
import fog from "../assets/images/icon-fog.webp";
import rain from "../assets/images/icon-rain.webp";
import snow from "../assets/images/icon-snow.webp";
import storm from "../assets/images/icon-storm.webp";

export const WEATHER_CODES = {
  0: {
    icon: sunny,
    night: sunny,
    label: "Clear sky",
  },
  1: {
    icon: partlyCloudy,
    night: partlyCloudy,
    label: "Mainly clear",
  },
  2: {
    icon: partlyCloudy,
    night: partlyCloudy,
    label: "Partly cloudy",
  },
  3: {
    icon: drizzle,
    night: drizzle,
    label: "Overcast",
  },
  45: {
    icon: fog,
    night: fog,
    label: "Fog",
  },
  48: {
    icon: fog,
    night: fog,
    label: "Depositing rime fog",
  },
  51: {
    icon: drizzle,
    night: drizzle,
    label: "Light drizzle",
  },
  53: {
    icon: drizzle,
    night: drizzle,
    label: "Moderate drizzle",
  },
  55: {
    icon: drizzle,
    night: drizzle,
    label: "Dense drizzle",
  },
  61: {
    icon: rain,
    night: rain,
    label: "Slight rain",
  },
  63: {
    icon: rain,
    night: rain,
    label: "Moderate rain",
  },
  65: {
    icon: rain,
    night: rain,
    label: "Heavy rain",
  },
  71: {
    icon: snow,
    night: snow,
    label: "Slight snow",
  },
  73: {
    icon: snow,
    night: snow,
    label: "Moderate snow",
  },
  75: {
    icon: snow,
    night: snow,
    label: "Heavy snow",
  },
  80: {
    icon: storm,
    night: storm,
    label: "Rain showers",
  },
  81: {
    icon: storm,
    night: storm,
    label: "Moderate rain showers",
  },
  82: {
    icon: storm,
    night: storm,
    label: "Violent rain showers",
  },
  95: {
    icon: storm,
    night: storm,
    label: "Thunderstorm",
  },
  96: {
    icon: storm,
    night: storm,
    label: "Thunderstorm with hail",
  },
  99: {
    icon: storm,
    night: storm,
    label: "Severe thunderstorm with hail",
  },
};