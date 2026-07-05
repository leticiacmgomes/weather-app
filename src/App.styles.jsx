import { styled } from "styled-components";

export const AppContainer = styled.div`
  width: 100vw;
  min-height: 100vh;
  padding: 16px 16px 48px 16px;
  background-color: #02012c;
  font-family: "DM Sans", sans-serif;
  display: grid;
  gap: 2rem;

  @media screen and (min-width: 768px) {
    padding: 24px 24px 80px 24px;
    gap: 2.5rem;
  }

  @media screen and (min-width: 1200px) {
    padding: 48px 112px 80px 112px;
    gap: 3rem;
  }

  @media screen and (min-width: 1440px) {
    grid-template: repeat(2, auto) / auto 384px;
    grid-template-areas:
      "top top"
      "left right";
  }
`;

export const TopContainer = styled.div`
  display: grid;
  gap: 2rem;

  @media screen and (min-width: 1440px) {
    grid-area: top;
  }
`;

export const LeftContainer = styled.div`
  display: grid;
  gap: 2rem;

  @media screen and (min-width: 1440px) {
    grid-area: left;
  }
`;

export const RightContainer = styled.div`
  @media screen and (min-width: 1440px) {
    grid-area: right;
  }
`;

export const ResultError = styled.span`
  justify-self: center;
  font-size: 28px;
  font-weight: 700;
  color: #ffffff;

  @media screen and (min-width: 1440px) {
    grid-column: 1 / -1;
  }
`;