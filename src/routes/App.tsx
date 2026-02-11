import { Routes, Route } from "react-router-dom";

import Dashboard from "./base/dashboard.tsx";

import BaseLayout from "./base/base_layout.tsx";
import { useAppSelector } from "../core/state/CoreRedux.ts";
import LoginPage from "../atomic_design/templates/LoginPage.tsx";
import LogInLayout from "./login/LogInLayout.tsx";
import {ProtectedAuth} from "./RouteProtector.tsx";
import { ScreenPaths } from "./Paths.ts";
import { SettingsScreen } from "../atomic_design/pages/SettingsScreen.tsx";

function NotFound() {
  return <h1>404</h1>;
}
function FullScreenLoader() {
  return <h1>cargando credenciales de usuario</h1>;
}

export default function App() {
  const isInitialized = useAppSelector((state) => state.auth.initialized);

  // mostramos pantalla de carga mientras se inicializa firebase auth
  if (!isInitialized) {
    console.log("App no rendered", isInitialized);
    return <FullScreenLoader />;
  }
  return (
    <Routes>
      {/* Ruta pública */}
      <Route path={ScreenPaths.logIn.home} element={<LogInLayout />}> 
      <Route index element={<LoginPage />} />
      </Route>

 
      {/* Ruta base */}
      <Route
        path={ScreenPaths.home}
        element={
          <ProtectedAuth>
            <BaseLayout />
          </ProtectedAuth>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path={ScreenPaths.Configuration.home} element={<SettingsScreen />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
