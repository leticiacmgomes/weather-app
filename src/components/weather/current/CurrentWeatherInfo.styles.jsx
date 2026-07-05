import { styled } from "styled-components";

import bgTodaySmall from "../../../assets/images/bg-today-small.svg";
import bgTodayLarge from "../../../assets/images/bg-today-large.svg";

export const MainInfoContainer = styled.div`
  color: #ffffff;
  width: 100%;
  max-width: 800px;
  height: 286px;
  background: ${({ $isLoading }) => ($isLoading ? "#262540" : `url("${bgTodaySmall}") no-repeat center / cover`)};
  border-radius: 20px;
  display: grid;
  align-content: center;

  @media screen and (min-width: 768px) {
    justify-self: center;
  }
`;

export const LocationInfo = styled.div`
  display: grid;
  text-align: center;
  gap: 12px;
`;

export const LocationName = styled.p`
  font-size: 28px;
  font-weight: 700;
`;

export const Time = styled.span`
  font-size: 18px;
  font-weight: 500;
`;

export const Temperature = styled.div`
  font-size: 96px;
  font-weight: 600;
  display: flex;
  justify-content: space-around;
  align-items: center;
`;

export const Icon = styled.img`
  width: 120px;
  height: 120px;
`;

export const DetailsContainer = styled.div`
    
`;