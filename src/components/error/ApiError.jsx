import {
  ApiErrorContainer,
  Icon,
  MainText,
  ErrorText,
  RetryButton,
} from "./ApiError.styles";
import iconError from "../../assets/images/icon-error.svg";

export const ApiError = () => {
  return (
    <ApiErrorContainer>
      <Icon src={iconError} />
      <MainText>Something went wrong</MainText>
      <ErrorText>
        We couldn’t connect to the server (API error). Please try again in a few
        moments.
      </ErrorText>
      <RetryButton onClick={() => {location.reload()}}>retry</RetryButton>
    </ApiErrorContainer>
  );
};
