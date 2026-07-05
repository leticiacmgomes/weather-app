import { useWeatherStore } from "../../store/weatherStore";
import { SearchButton, SearchContainer, SearchInput } from "./Search.styles";

export const Search = () => {
  const { setCity, searchWeather } = useWeatherStore();

  return (
    <SearchContainer>
      <SearchInput
        onChange={(e) => setCity(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") searchWeather();
        }}
        placeholder="Search for a place..."
      />
      <SearchButton onClick={searchWeather}>search</SearchButton>
    </SearchContainer>
  );
};
