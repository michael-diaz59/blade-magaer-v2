import { Box } from "@mui/material";

export function SettingsSectionContainer({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Box p={2}>{children}</Box>;
}
