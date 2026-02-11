import { Button } from "@mui/material"

type PrimaryButtonProps = {
  label: string
  onClick?: () => void
  type?: "button" | "submit"
}

export const PrimaryButton = ({ label, onClick, type = "button" }: PrimaryButtonProps) => (
  <Button
    fullWidth
    variant="contained"
    color="primary"
    onClick={onClick}
    type={type}
    sx={{ mt: 2 }}
  >
    {label}
  </Button>
)