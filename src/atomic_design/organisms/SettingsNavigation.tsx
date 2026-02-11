import { SettingsBottomBar } from "../molecules/SettingsBottomBar";

export function SettingsNavigation({
  section,
  onChange,
}: {
  section: string;
  onChange: (value: string) => void;
}) {
  return <SettingsBottomBar value={section} onChange={onChange} />;
}
