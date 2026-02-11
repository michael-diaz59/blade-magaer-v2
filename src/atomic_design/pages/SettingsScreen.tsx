import { useState } from "react";
import { SettingsLayout } from "../templates/SettingsLayout";
import { useMediaQuery } from "@mui/material";
import { SettingsNavigation } from "../organisms/SettingsNavigation";
import { SettingsContent } from "../organisms/SettingsContent";

/**gestion de elementos en pantalla de configuracion */
export function SettingsScreen() {
  const [section, setSection] = useState("personal");
  const isMobile = useMediaQuery("(max-width:900px)");

  return (
    <SettingsLayout
      isMobile={isMobile}
      navigation={
        <SettingsNavigation
          section={section}
          onChange={setSection}
        />
      }
      content={<SettingsContent section={section} />}
    />
  );
}
