import {
  CurrentWeatherDetailsContainer,
  DetailCard,
  DetailCardContent,
  DetailCardLabel,
} from "./CurrentWeatherDetails.styles";
import { useWeatherStore } from "../../../store/weatherStore";

export const CurrentWeatherDetails = () => {
  const { weatherData, isLoading } = useWeatherStore();

  const {
    apparent_temperature,
    precipitation,
    relative_humidity_2m,
    wind_speed_10m,
  } = weatherData?.current || {};

  const details = [
    {
      id: 1,
      label: "feels like",
      unit: weatherData?.current_units.apparent_temperature,
      content: Math.round(apparent_temperature),
    },
    {
      id: 2,
      label: "humidity",
      unit: weatherData?.current_units.relative_humidity_2m,
      content: relative_humidity_2m,
    },
    {
      id: 3,
      label: "wind",
      unit: weatherData?.current_units.wind_speed_10m,
      content: Math.round(wind_speed_10m),
    },
    {
      id: 4,
      label: "precipitation",
      unit: weatherData?.current_units.precipitation,
      content: precipitation,
    },
  ];

  return (
    <CurrentWeatherDetailsContainer>
      {details.map((detail) => (
        <DetailCard key={detail.id}>
          <DetailCardLabel>{detail.label}</DetailCardLabel>
          <DetailCardContent>
            {!isLoading ? <>{detail.content}{detail.unit}</> : "-"}
          </DetailCardContent>
        </DetailCard>
      ))}
    </CurrentWeatherDetailsContainer>
  );
};
