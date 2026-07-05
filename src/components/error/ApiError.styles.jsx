import {styled} from "styled-components";

import iconRetry from "../../assets/images/icon-retry.svg"

export const ApiErrorContainer = styled.div`
    display: grid;
    justify-items: center;
    text-align: center;
`;

export const Icon = styled.img`
    width: 42px;
    height: 50px;
`;

export const MainText = styled.p`
    color: #ffffff;
    font-size: 52px;
    font-weight: 700;
`;

export const ErrorText = styled.p`
    font-size: 20px;
    font-weight: 500;
    color: #D4D3D9;
    max-width: 554px;
`;

export const RetryButton = styled.button`
    color: #ffffff;
    width: 98px;
    height: 48px;
    font-size: 16px;
    text-align: end;
    text-transform: capitalize;
    font-weight: 500;
    padding: 12px 16px;
    background: url("${iconRetry}") no-repeat left 12px center #262540;
    border: none;
    border-radius: 8px;
`;