import { Controller, type Control } from "react-hook-form"
import { TextInput } from "../molecules/TextInputBasic"

type LoginFormData = {
  email: string
  password: string
}

type LoginFieldsProps = {
  control: Control<LoginFormData>
}

export const LoginFields = ({ control }: LoginFieldsProps) => (
  <>
    <Controller
      name="email"
      control={control}
      rules={{
        required: "El correo es obligatorio",
        pattern: {
          value: /^\S+@\S+$/i,
          message: "Correo inválido",
        },
      }}
      render={({ field, fieldState }) => (
        <TextInput
          label="Correo electrónico"
          value={field.value || ""}
          onChange={field.onChange}
          error={!!fieldState.error}
          helperText={fieldState.error?.message}
        />
      )}
    />

    <Controller
      name="password"
      control={control}
      rules={{
        required: "La contraseña es obligatoria",
        minLength: {
          value: 6,
          message: "Mínimo 6 caracteres",
        },
      }}
      render={({ field, fieldState }) => (
        <TextInput
          label="Contraseña"
          type="password"
          value={field.value || ""}
          onChange={field.onChange}
          error={!!fieldState.error}
          helperText={fieldState.error?.message}
        />
      )}
    />
  </>
)