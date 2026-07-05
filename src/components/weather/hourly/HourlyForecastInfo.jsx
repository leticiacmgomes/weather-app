import {
  HourlyForecastInfoContainer,
  HourlyForecastHeader,
  Subtitle,
  HourlyForecastDropdownButton,
  HourlyForecastDropdown,
  HourlyForecastDropdownItem,
  HourlyForecastList,
  HourlyWeatherCard,
  Icon,
  Temperature,
  Hour,
} from "./HourlyForecastInfo.styles";

import { useWeatherStore } from "../../../store/weatherStore";

import { useEffect, useState } from "react";
import { WEATHER_CODES } from "../../../services/weatherCodes";

export const HourlyForecastInfo = () => {
  const { weatherData, isLoading } = useWeatherStore();
  const { time, temperature_2m, weather_code } = weatherData?.hourly || {};
  const { temperature_2m: temperatureUnit } = weatherData?.hourly_units || {};
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const weekdays = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const [selectedDay, setSelectedDay] = useState(null);

  const handleDropdownToggle = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  useEffect(() => {
    if (time) {
      const currentDate = new Date(time[0]);
      const currentDay = currentDate.getDay();
      setSelectedDay(currentDay);
    }
  }, [time]);

  return (
    <HourlyForecastInfoContainer>
      <HourlyForecastHeader>
        <Subtitle>Hourly forecast</Subtitle>
        <HourlyForecastDropdownButton onClick={handleDropdownToggle}>
          {selectedDay !== null ? weekdays[selectedDay] : "-"}
        </HourlyForecastDropdownButton>
        {isDropdownOpen && (
          <HourlyForecastDropdown>
            {time?.map((day, index) => {
              if ((index + 1) % 24 === 0) {
                const date = new Date(day);
                const weekday = date.getDay();
                return (
                  <HourlyForecastDropdownItem
                    $isSelected={selectedDay === weekday}
                    key={index}
                    onClick={() => setSelectedDay(weekday)}
                  >
                    {weekdays[weekday]}
                  </HourlyForecastDropdownItem>
                );
              } else return null;
            })}
          </HourlyForecastDropdown>
        )}
      </HourlyForecastHeader>
      <HourlyForecastList>
        {time?.map((day, index) => {
          const date = new Date(day);
          const weekday = date.getDay();
          const hour = date.getHours();

          if (weekday === selectedDay) {
            return (
              <HourlyWeatherCard key={index}>
                <Icon src={WEATHER_CODES[weather_code?.[index]].icon} />
                <Hour>{hour + 1}:00</Hour>

                <Temperature>
                  {Math.round(temperature_2m?.[index])} {temperatureUnit[0]}
                </Temperature>
              </HourlyWeatherCard>
            );
          }
        })}
      </HourlyForecastList>
    </HourlyForecastInfoContainer>
  );
};
