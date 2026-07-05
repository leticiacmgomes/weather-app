import { useState } from "react";
import { HeaderContainer, SettingContainer, Title } from "./Header.styles";
import { UnitsDropdown } from "./UnitsDropdown";

export const Header = () => {
  const [isDropdownActive, setIsDropdownActive] = useState(false);

  return (
    <HeaderContainer>
      <SettingContainer onClick={() => setIsDropdownActive(!isDropdownActive)}>
        units
      </SettingContainer>
      {isDropdownActive && <UnitsDropdown />}
    </HeaderContainer>
  );
};
