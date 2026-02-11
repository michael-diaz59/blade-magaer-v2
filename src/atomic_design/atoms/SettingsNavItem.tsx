import { ListItemButton, ListItemText } from "@mui/material";

type SettingsNavItemProps = {
  label: string;
  value: string;
  selected: boolean;
  onClick: () => void;
  icon?: React.ReactNode;
};

export function SettingsNavItem({
  label,
  selected,
  onClick,
}: SettingsNavItemProps) {
  return (
    <ListItemButton selected={selected} onClick={onClick}>
      <ListItemText primary={label} />
    </ListItemButton>
  );
}
