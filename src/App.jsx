import { useEffect } from "react";
import {
  AppContainer,
  TopContainer,
  LeftContainer,
  RightContainer,
  ResultError,
} from "./App.styles";
import { Header } from "./components/header/Header";
import { Title } from "./components/header/Header.styles";
import { Search } from "./components/search/Search";
import { useWeatherStore } from "./store/weatherStore";
import { CurrentMain } from "./components/weather/current/CurrentMain";
import { DailyWeatherInfo } from "./components/weather/daily/DailyWeatherInfo";
import { HourlyForecastInfo } from "./components/weather/hourly/HourlyForecastInfo";
import { ApiError } from "./components/error/ApiError";

export const App = () => {
  const { weatherData, searchWeather, isLoading, error } = useWeatherStore();
  const { apiError, resultsError } = error || {}

  useEffect(() => {
    searchWeather();
  }, []);

  return (
    <AppContainer>
      <TopContainer>
        <Header />

        {apiError ? (
          <ApiError />
        ) : (
          <>
            <Title>how’s the sky looking today?</Title>
            <Search />
          </>
        )}
      </TopContainer>
      {resultsError || !weatherData ? (
        <ResultError>{resultsError && resultsError}</ResultError>
      ) : (
        <>
          <LeftContainer>
            <CurrentMain />
            <DailyWeatherInfo />
          </LeftContainer>
          <RightContainer>
            <HourlyForecastInfo />
          </RightContainer>
        </>
      )}
    </AppContainer>
  );
};
