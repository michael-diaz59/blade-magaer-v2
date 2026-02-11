import { Box } from "@mui/material"
import { LoginForm } from "../organisms/LoginForm"

const LoginPage = () => (
  <Box
    display="flex"
    justifyContent="center"
    alignItems="center"
    minHeight="100vh"
    bgcolor="#f5f5f5"
  >
    <LoginForm />
  </Box>
)

export default LoginPage