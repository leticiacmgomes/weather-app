import {
  UnitsDropdownContainer,
  DropdownButton,
  UnitsDropdownOptionContainer,
  UnitsOptionLabel,
} from "./UnitsDropdown.styles";

import { useWeatherStore } from "../../store/weatherStore";
import { useState } from "react";

export const UnitsDropdown = () => {
  const { units, setUnit, setUnits, searchWeather } = useWeatherStore();
  const { temperatureUnit, windSpeedUnit, precipitationUnit } = units;
  const [isImperialSystem, setIsImperialSystem] = useState(true);


  const unitOptionsMap = [
    {
      id: 1,
      unit: "temperatureUnit",
      unitOptions: [
        { label: "Celsius (°C)", value: "celsius" },
        { label: "Fahrenheit (°F)", value: "fahrenheit" },
      ],
    },
    {
      id: 2,

      unit: "windSpeedUnit",
      unitOptions: [
        { label: "km/h", value: "kmh" },
        { label: "mph", value: "mph" },
      ],
    },
    {
      id: 3,
      unit: "precipitationUnit",
      unitOptions: [
        { label: "Millimeters(mm)", value: "mm" },
        { label: "Inches(in)", value: "inch" },
      ],
    },
  ];

  const handleClick = (unit, value) => {
    setUnit(unit, value);
  };

  const toggleSystem = () => {
    const nextIsImperialSystem = !isImperialSystem;
    setIsImperialSystem(nextIsImperialSystem);

    if (nextIsImperialSystem) {
      setUnits({
        temperatureUnit: "celsius",
        windSpeedUnit: "kmh",
        precipitationUnit: "mm",
      });
    } else {
      setUnits({
        temperatureUnit: "fahrenheit",
        windSpeedUnit: "mph",
        precipitationUnit: "inch",
      });
    }
  };

  return (
    <UnitsDropdownContainer>
      <DropdownButton onClick={toggleSystem}>
        Swich to {isImperialSystem ? "Metric" : "Imperial"}
      </DropdownButton>
      {unitOptionsMap.map((option) => (
        <UnitsDropdownOptionContainer key={option.id}>
          <UnitsOptionLabel>{option.unit}</UnitsOptionLabel>
          {option.unitOptions.map((optionButton) => (
            <DropdownButton
              onClick={() => handleClick(option.unit, optionButton.value)}
              key={optionButton.value}
              $isActive={
                temperatureUnit === optionButton.value ||
                windSpeedUnit === optionButton.value ||
                precipitationUnit === optionButton.value
              }
            >
              {optionButton.label}
            </DropdownButton>
          ))}
        </UnitsDropdownOptionContainer>
      ))}
    </UnitsDropdownContainer>
  );
};
