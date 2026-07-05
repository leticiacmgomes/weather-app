import axios from "axios";

export const getGeocoding = async (cityName="berlin") => {
  const response = await axios.get(
    "https://geocoding-api.open-meteo.com/v1/search?name=Berlin&count=1&language=en&format=json",
    {
      params: {
        name: cityName,
        count: 1,
        language: "en",
        format: "json",
      },
    },
  );

  return response.data;
};
