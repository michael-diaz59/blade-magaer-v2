import {
  Box,
  Button,
  Card,
  CardContent,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";
import { useEffect, useMemo, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../core/state/CoreRedux";
import type { User } from "../../features/users/domain/business/entities/User";
import React from "react";
import UserOrchestrator from "../../features/users/domain/infraestructure/UserOrchestrator";
import { UserStateProxy } from "../../features/users/state/UserStateProxy";
import { PrimaryButton } from "../molecules/PrimaryButton";
import type { Comunity } from "../../features/comunity/domain/business/entities/comunity";
import ComunityOrchestrator from "../../features/comunity/domain/infraestructure/ComunityOrchestrator";
import { Country, State, City } from "country-state-city";

/**body de settings */
export function SettingsContent({ section }: { section: string }) {
  let user: User = useAppSelector((state) => state.user.user) ?? {
    displayName: "",
    id: "",
    nickName: "",
    comunindades: [],
    favoriteComunity: "",
  };



  switch (section) {
    case "personal":
      return <PersonalSettings user={user} />;
    case "community":
      return <CommunitySettings />;
    case "web":
      return <WebSettings />;
    default:
      return null;
  }
}

interface PersonalSettingsProps {
  user: User;
}
function PersonalSettings({ user }: PersonalSettingsProps) {
  const [form, setForm] = useState<User>(user);

  const dispatch = useAppDispatch();
  const userState = useMemo(() => new UserStateProxy(dispatch), [dispatch]);

  const userOrchestrator = React.useMemo(() => {
    return new UserOrchestrator();
  }, []);

  const handleChange =
    (field: keyof User) => (event: React.ChangeEvent<HTMLInputElement>) => {
      setForm({
        ...form,
        [field]: event.target.value,
      });
    };

  const updateUser = async () => {
    console.log(form);
    const update = await userOrchestrator.setUser({ user: form });
    if (update.state.ok) {
      userState.setUser(form);
      window.alert("usuario actualizado");
    } else {
      window.alert(update.state.error);
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        mt: 4,
      }}
    >
      <Card sx={{ width: 400 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Configuración de usuario
          </Typography>

          <TextField
            fullWidth
            label="Nombre visible"
            value={form.displayName}
            onChange={handleChange("displayName")}
            margin="normal"
          />

          <TextField
            fullWidth
            label="Nickname"
            value={form.nickName}
            onChange={handleChange("nickName")}
            margin="normal"
          />

          <PrimaryButton label="Guardar cambios" onClick={updateUser} >

          </PrimaryButton>
        </CardContent>
      </Card>
    </Box>
  );
}

function CommunitySettings() {
  return <div>Configuración de Comunidad</div>;
}

function WebSettings() {
  return <div>Configuración Web</div>;
}

interface CommunityUpdateProps {
  community: Comunity;
}
export function CommunityUpdate({ community }: CommunityUpdateProps) {
  let user: User = useAppSelector((state) => state.user.user) ?? {
    displayName: "",
    id: "",
    nickName: "",
    comunindades: [],
    favoriteComunity: "",
  };
  const [form, setForm] = useState(community);

  const countries = useMemo(() => Country.getAllCountries(), []);
  const states = useMemo(
    () =>
      form.ubication.countrie
        ? State.getStatesOfCountry(form.ubication.countrie)
        : [],
    [form.ubication.countrie]
  );

  const cities = useMemo(
    () =>
      form.ubication.departament
        ? City.getCitiesOfState(
          form.ubication.countrie,
          form.ubication.departament
        )
        : [],
    [form.ubication]
  );

  useEffect(() => {
    setForm(community);
  }, [community]);

  const orchestrator = new ComunityOrchestrator();

  const updateCommunity = async () => {
    await orchestrator.editComunity({
      comunity: form,
      idCollaborator: user.id,
    });
  };

  return (
    <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
      <Card sx={{ width: 420 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Configuración de comunidad
          </Typography>

          <TextField
            fullWidth
            label="Nombre"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
            margin="normal"
          />

          <TextField
            select
            fullWidth
            label="País"
            value={form.ubication.countrie}
            margin="normal"
            onChange={(e) =>
              setForm({
                ...form,
                ubication: {
                  countrie: e.target.value,
                  departament: "",
                  city: "",
                },
              })
            }
          >
            {countries.map((c) => (
              <MenuItem key={c.isoCode} value={c.isoCode}>
                {c.name}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            select
            fullWidth
            label="Departamento"
            value={form.ubication.departament}
            margin="normal"
            disabled={!states.length}
            onChange={(e) =>
              setForm({
                ...form,
                ubication: {
                  ...form.ubication,
                  departament: e.target.value,
                  city: "",
                },
              })
            }
          >
            {states.map((s) => (
              <MenuItem key={s.isoCode} value={s.isoCode}>
                {s.name}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            select
            fullWidth
            label="Ciudad"
            value={form.ubication.city}
            margin="normal"
            disabled={!cities.length}
            onChange={(e) =>
              setForm({
                ...form,
                ubication: {
                  ...form.ubication,
                  city: e.target.value,
                },
              })
            }
          >
            {cities.map((c) => (
              <MenuItem key={c.name} value={c.name}>
                {c.name}
              </MenuItem>
            ))}
          </TextField>

          <Button
            fullWidth
            variant="contained"
            sx={{ mt: 2 }}
            onClick={updateCommunity}
          >
            Guardar cambios
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}
