import { styled } from "styled-components";

import iconDropdown from "../../../assets/images/icon-dropdown.svg";

export const HourlyForecastInfoContainer = styled.div`
  padding: 20px 16px;
  height: 685px;
  border-radius: 20px;
  background-color: #262540;
  position: relative;
  display: grid;
  gap: 16px;

  @media screen and (min-width: 1440px) {
    width: 384px;
  }
`;

export const HourlyForecastHeader = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const Subtitle = styled.h2`
  font-size: 20px;
  font-weight: 600;
  color: #ffffff;
`;

export const HourlyForecastDropdownButton = styled.button`
  height: 37px;
  padding: 8px 40px 8px 16px;
  font-size: 16px;
  font-weight: 500;
  background: url("${iconDropdown}") no-repeat right 16px center #3c3b5e;
  border-radius: 8px;
  border: none;
  color: #ffffff;
`;

export const HourlyForecastDropdown = styled.ul`
  width: 214px;
  height: 313px;
  border-radius: 12px;
  border: 1px solid #3c3b5e;
  padding: 8px;
  background-color: #262540;
  display: grid;
  grid-template: repeat(7, auto) / auto;
  gap: 4px;
  position: absolute;
  top: 80px;
  right: 16px;
`;

export const HourlyForecastDropdownItem = styled.li`
  padding: 10px 8px;
  font-size: 16px;
  font-weight: 500;
  line-height: 120%;
  color: #ffffff;
  border-radius: 8px;
  background-color: ${({ $isSelected }) =>
    $isSelected ? "#3C3B5E" : "transparent"};
`;

export const HourlyForecastList = styled.ul`
  display: grid;
  grid-template: repeat(24, auto) / auto;
  gap: 8px;
  overflow-y: auto;
`;

export const HourlyWeatherCard = styled.div`
  height: 60px;
  padding: 10px 16px 10px 12px;
  background-color: #302f4a;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 16px;
`;

export const Icon = styled.img`
  width: 40px;
  height: 40px;
`;

export const Hour = styled.span`
  font-size: 20px;
  font-weight: 500;
  color: #ffffff;
`;

export const Temperature = styled.span`
  font-size: 16px;
  font-weight: 500;
  color: #ffffff;
  margin-left: auto;
`;
