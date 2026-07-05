import { styled } from "styled-components";

export const CurrentWeatherDetailsContainer = styled.div`
  width: 100%;
  max-width: 800px;
  display: grid;
  grid-template: repeat(2, auto) / repeat(2, auto);
  gap: 16px;

  @media screen and (min-width: 768px) {
    grid-template: auto / repeat(4, auto);
    justify-self: center;
  }
`;

export const DetailCard = styled.div`
  height: 118px;
  border-radius: 12px;
  border: 1px solid #3c3b5e;
  background-color: #262540;
  color: #ffffff;
  display: grid;
  padding: 20px;
`;

export const DetailCardLabel = styled.p`
  font-size: 18px;
  font-weight: 500;
  text-transform: capitalize;
`;

export const DetailCardContent = styled.p`
  font-size: 32px;
  font-weight: 300;
`;
