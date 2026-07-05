import { styled } from "styled-components";

import iconSearch from "../../assets/images/icon-search.svg";

export const SearchContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;

  @media screen and (min-width: 768px) {
    width: 720px;
    flex-direction: row;
    gap: 16px;
    justify-self: center;
  }

  @media screen and (min-width: 1200px) {
    width: 656px;
  }
`;

export const SearchInput = styled.input`
  width: 100%;
  height: 56px;
  background: url("${iconSearch}") no-repeat left 24px center #262540;
  border: none;
  border-radius: 12px;
  padding: 16px 24px 16px 60px;
  font-size: 20px;
  color: #ffffff;

  &::placeholder {
    font-weight: 500;
    color: #d4d3d9;
  }

  &:focus {
    outline: none;
    box-shadow: 0px 0px 0px 3px #02012C, 0px 0px 0px 5px #FFFFFF;
  }
`;

export const SearchButton = styled.button`
  width: 100%;
  height: 56px;
  background-color: #4658d9;
  border-radius: 12px;
  text-transform: capitalize;
  font-size: 20px;
  font-weight: 500;
  color: #ffffff;
  border: none;
  cursor: pointer;

  &:focus {
    box-shadow: 0px 0px 0px 3px #02012C, 0px 0px 0px 5px #4658D9;
  }

  &:hover {
    background-color: #2B1B9C;
  }

  @media screen and (min-width: 768px) {
    width: 114px;
  }
`;
