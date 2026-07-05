import {
  MainInfoContainer,
  LocationInfo,
  LocationName,
  Time,
  Temperature,
  Icon,
  DetailsContainer,
} from "./CurrentWeatherInfo.styles";

import { useWeatherStore } from "../../../store/weatherStore";
import { WEATHER_CODES } from "../../../services/weatherCodes";

export const CurrentWeatherInfo = () => {
  const { location, weatherData, isLoading } = useWeatherStore();
  const {
    temperature_2m,
    time,
    weather_code,
  } = weatherData?.current || {};

  const fTime = time
    ? new Date(time).toLocaleDateString("en-US", {
        weekday: "long",
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : null;

  return (
      <MainInfoContainer $isLoading={isLoading}>
        {isLoading === false && (
          <>
            <LocationInfo>
              <LocationName>
                {location.name}, {location.country}
              </LocationName>

              <Time>{fTime}</Time>
            </LocationInfo>
            <Temperature>
              <Icon src={WEATHER_CODES[weather_code].icon} alt="icone" />
              <>
                {Math.round(temperature_2m)}{weatherData.current_units.temperature_2m[0]}
              </>
            </Temperature>
          </>
        )}
      </MainInfoContainer>
  );
};
