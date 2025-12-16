import { createTheme } from "@mui/material/styles";
import { getPaletteTokens } from "../sub_atomic_particles/palette.ts";
import { typographyTokens } from "../sub_atomic_particles/typography.ts";


export function getTheme(mode: "light" | "dark" | "light-medium-contrast" | "light-high-contrast" | "dark-medium-contrast" | "dark-high-contrast") {

  return createTheme({

    palette: getPaletteTokens(mode),

    typography: typographyTokens,


  });
}