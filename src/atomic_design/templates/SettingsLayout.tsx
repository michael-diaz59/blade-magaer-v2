import { Box } from "@mui/material";

export function SettingsLayout({
  navigation,
  content,
  isMobile,
}: {
  navigation: React.ReactNode;
  content: React.ReactNode;
  isMobile: boolean;
}) {
  return (
    <Box display="flex" height="100%">
      {!isMobile && navigation}

      <Box flex={1} pb={isMobile ? 8 : 0}>
        {content}
      </Box>

      {isMobile && navigation}
    </Box>
  );
}
