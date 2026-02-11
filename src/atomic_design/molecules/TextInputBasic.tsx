import { TextField } from "@mui/material"

type TextInputProps = {
  label: string
  value?: string
  onChange?: (value: string) => void
  error?: boolean
  helperText?: string
  type?: string
}

export const TextInput = ({
  label,
  value,
  onChange,
  error,
  helperText,
  type = "text",
}: TextInputProps) => (
  <TextField
    fullWidth
    margin="normal"
    label={label}
    value={value}
    onChange={(e) => onChange?.(e.target.value)}
    error={error}
    helperText={helperText}
    type={type}
  />
)