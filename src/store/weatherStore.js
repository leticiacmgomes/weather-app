import { create } from "zustand";
import { getGeocoding } from "../api/geocoding";
import { getWeatherData } from "../api/weather";

export const useWeatherStore = create((set, get) => ({
  isLoading: false,
  error: {
    apiError: null,
    resultsError: null,
  },
  weatherData: null,
  city: "",
  units: {
    temperatureUnit: "celsius",
    windSpeedUnit: "kmh",
    precipitationUnit: "mm",
  },
  location: null,

  setUnit: (unit, value) => {
    set((state) => ({ units: { ...state.units, [unit]: value } }));
    get().searchWeather();
  },
  setUnits: (value) => {
    set({ units: value });
    get().searchWeather();
  },
  setCity: (value) => {
    set({ city: value });
  },
  fetchGeocoding: async () => {
    const { city } = get();
    const data = await getGeocoding(city);

    if (!data.results?.length) {
      set((state) => ({
        error: { ...state.error, resultsError: "No search results found!" },
      }));
      return;
    }

    const location = {
      name: data.results[0].name,
      country: data.results[0].country,
    };

    set({ location });

    return {
      latitude: data.results[0].latitude,
      longitude: data.results[0].longitude,
    };
  },
  fetchWeatherData: async (coordinates) => {
    const { units } = get();

    const weatherData = await getWeatherData(coordinates, units);
    set({ weatherData });
  },
  searchWeather: async () => {
    const { fetchGeocoding, fetchWeatherData, city } = get();
    set({ isLoading: true})
    set({ weatherData: null });
    set({ error: { apiError: null, resultsError: null } });

    if (!city.trim()) {
      return;
    }

    try {
      set({ isLoading: true });
      const coordinates = await fetchGeocoding();
      if (!coordinates) return;
      await fetchWeatherData(coordinates);
    } catch (error) {
      set((state) => ({ error: { ...state.error, apiError: error } }));
    } finally {
      set({ isLoading: false });
    }
  },
}));
