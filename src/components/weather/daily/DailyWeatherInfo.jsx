import React from "react";
import {
  DailyWeatherInfoContainer,
  Icon,
  TemperatureRange,
  WeatherCard,
  Weekday,
} from "./DailyWeatherInfo.styles";
import { useWeatherStore } from "../../../store/weatherStore";
import { WEATHER_CODES } from "../../../services/weatherCodes";

export const DailyWeatherInfo = () => {
  const { weatherData, isLoading } = useWeatherStore();
  const weekdays = ["tue", "wed", "thu", "fri", "sat", "sun", "mon"];
  const { temperature_2m_max, temperature_2m_min, weather_code } =
    weatherData?.daily || {};

  return (
    <DailyWeatherInfoContainer>
      {weekdays.map((weekday, index) => (
        <WeatherCard key={index}>
          {!isLoading && (
            <>
              <Weekday>{weekday}</Weekday>
              <Icon
                src={WEATHER_CODES[weather_code[index]].icon}
                alt={WEATHER_CODES[weather_code[index]].label}
              />
              <TemperatureRange>
                <span>
                  {Math.round(temperature_2m_max[index])}
                  {weatherData?.daily_units?.temperature_2m_max}
                </span>
                <span>
                  {Math.round(temperature_2m_min[index])}
                  {weatherData?.daily_units?.temperature_2m_min}
                </span>
              </TemperatureRange>
            </>
          )}
        </WeatherCard>
      ))}
    </DailyWeatherInfoContainer>
  );
};
