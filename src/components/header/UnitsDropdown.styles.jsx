import { styled } from "styled-components";

import iconCheckmark from "../../assets/images/icon-checkmark.svg"

export const UnitsDropdownContainer = styled.div`
  width: 214px;
  height: 412px;
  padding: 6px 8px;
  border-radius: 12px;
  border: solid 1px #3c3b5e;
  box-shadow: 0px 8px 16px 0px #02012c52;
  position: absolute;
  right: 0px;
  bottom: -430px;
  background: #262540;
  color: #ffffff;
  display: grid;
  gap: 4px;
`;

export const DropdownButton = styled.button`
  width: 100%;
  padding: 10px 8px;
  border-radius: 8px;
  text-align: start;
  font-size: 16px;
  font-weight: 500;
  color: inherit;
  background: ${({ $isActive }) => ($isActive ? `url("${iconCheckmark}") no-repeat right 8px center #302F4A` : "inherit")};
  border: none;
  font-family: "DM Sans", sans-serif;
  cursor: pointer;

  &:focus {
    box-shadow:
      0px 0px 0px 3px #02012c,
      0px 0px 0px 5px #ffffff;
  }
`;

export const UnitsDropdownOptionContainer = styled.div`
  display: grid;
  border-bottom: solid 1px #3c3b5e;
`;

export const UnitsOptionLabel = styled.label`
  padding: 6px 8px;
  font-size: 14px;
  font-weight: 500;
  color: #acacb7;
`;
