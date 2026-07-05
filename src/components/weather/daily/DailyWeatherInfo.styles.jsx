import { styled } from "styled-components";

export const DailyWeatherInfoContainer = styled.div`
  width: 100%;
  max-width: 800px;
  display: grid;
  grid-template: repeat(3, auto) / repeat(3, auto);
  gap: 16px;

    @media screen and (min-width: 768px) {
      grid-template: auto / repeat(7, auto);
      justify-self: center;
  }
`;

export const WeatherCard = styled.div`
  background-color: #262540;
  border: solid 1px #3c3b5e;
  padding: 16px 10px;
  border-radius: 12px;
  height: 165px;
  display: grid;
  place-items: center;
`;

export const Weekday = styled.p`
  font-size: 18px;
  font-weight: 500;
  color: #ffffff;
  line-height: 120%;
  text-transform: capitalize;
`;

export const Icon = styled.img`
  width: 60px;
  height: 60px;
`;

export const TemperatureRange = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  font-size: 16px;
  font-weight: 500;
  line-height: 120%;
  color: #D4D3D9;
`;
