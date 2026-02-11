
import { getTheme } from "./theme.ts"
import { ThemeProvider,CssBaseline } from "@mui/material";
import { useEffect,useMemo  } from "react";
import App from "../../routes/App.tsx";
import { resolveThemeMode } from "./theme_modes.ts";
import { ScrollProvider } from "../../core/hooks/scrolll/scroll_provider.tsx";
import { useAppSelector } from "../../core/state/CoreRedux.ts";

export default function ThemedAppWrapper() {
  const { mode, contrast } = useAppSelector((state) => state.theme);

  const paletteMode = useMemo(
    () => resolveThemeMode(mode, contrast),
    [mode, contrast]
  );

  const theme = useMemo(
    () => getTheme(paletteMode),
    [paletteMode]
  );

  useEffect(() => {
    localStorage.setItem("themeMode", mode);
    localStorage.setItem("themeContrast", contrast);
  }, [mode, contrast]);

   return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <ScrollProvider>
        <App />
      </ScrollProvider>
    </ThemeProvider>
  );
}