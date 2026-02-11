import { Box, Button } from "@mui/material";

type Props = {
  value: string;
  onChange: (value: string) => void;
};

const items = [
  { label: "Personal", value: "personal" },
  { label: "Comunidad", value: "community" },
  { label: "Web", value: "web" },
];

export function SettingsBottomBar({ value, onChange }: Props) {
  return (
    <Box
      sx={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        height: 56,
        display: "flex",
        borderTop: "1px solid",
        borderColor: "divider",
        bgcolor: "background.paper",
        zIndex: (theme) => theme.zIndex.appBar,
      }}
    >
      {items.map((item) => {
        const isActive = value === item.value;

        return (
          ButtomBarButton(item.value,onChange,item.value,isActive,item.label)
        );
      })}
    </Box>
  );
}

export function ButtomBarButton( value:string, onChange:(value: string) => void ,key:string,isActive:boolean,label:string ){
    return (
          <Button
            key={key}
            onClick={() => onChange(value)}
            sx={{
              flex: 1,
              borderRadius: 0,
              textTransform: "none",
              fontWeight: isActive ? 600 : 400,
              color: isActive ? "primary.main" : "text.secondary",
            }}
          >
            {label}
          </Button>
        );
}