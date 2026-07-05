import { styled } from "styled-components";

import logo from "../../assets/images/logo.svg";
import iconDropdown from "../../assets/images/icon-dropdown.svg";
import iconUnits from "../../assets/images/icon-units.svg";

export const HeaderContainer = styled.header`
  width: 100%;
  height: 43px;
  display: flex;
  justify-content: end;
  align-items: center;
  background: url("${logo}") no-repeat left top / contain;
  position: relative;
`;

export const SettingContainer = styled.button`
  width: 89px;
  height: 33px;                              
  padding: 8px 10px;
  border-radius: 6px;
  border: none;
  display: grid;
  place-items: center;
  background:
    url("${iconUnits}") no-repeat left 8px center,
    url("${iconDropdown}") no-repeat right 8px center #262540;
    font-weight: 500;
  font-size: 14px;
  text-transform: capitalize;
  color: #ffffff;
  cursor: pointer;

  &:focus {
    box-shadow: 0px 0px 0px 3px #02012C, 0px 0px 0px 5px #ffffff;
  }
`;

export const Title = styled.h1`
  font-size: 52px;
  font-weight: 700;
  text-transform: capitalize;
  font-family: "Bricolage Grotesque", sans-serif;
  line-height: 120%;
  text-align: center;
  letter-spacing: 0%;
  color: #ffffff;
`;
