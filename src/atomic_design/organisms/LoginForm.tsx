import { Box, Paper, Typography } from "@mui/material"
import { useForm } from "react-hook-form"
import { PrimaryButton } from "../molecules/PrimaryButton"
import { LoginFields } from "./LoginFields"
import { useMemo } from "react"
import UserAutOrchestrator from "../../security/domain/infraestructure/UserAutOrchestrator"

type LoginFormData = {
  email: string
  password: string
}

export const LoginForm = () => {
  const { control, handleSubmit } = useForm<LoginFormData>()


   const authOrchestrator = useMemo(
      () => new UserAutOrchestrator (),
      []
    )

  const onSubmit = async (data: LoginFormData) => {

  const result = await authOrchestrator.logInEmailPassword({
    userAut:{
    uid:"",
    correo: data.email,
    password: data.password,
  }
  })

  if (!result.ok) {
    console.error("Error login:", result.error)
    return
  }

  console.log("Login exitoso:", result.value)
}

  return (
    <Paper elevation={3} sx={{ p: 4, width: 360 }}>
      <Typography variant="h5" textAlign="center" mb={2}>
        Iniciar sesión
      </Typography>

      <Box component="form" onSubmit={handleSubmit(onSubmit)}>
        <LoginFields control={control} />
        <PrimaryButton label="Entrar" type="submit"/>
      </Box>
    </Paper>
  )
}
