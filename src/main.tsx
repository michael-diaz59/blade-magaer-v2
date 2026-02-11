import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import ThemedAppWrapper from "./atomic_design/natural_rules/theme_wrapper.tsx";
import { HelmetProvider } from "react-helmet-async";
import { Provider } from "react-redux";
import { browserLocalPersistence, setPersistence } from "firebase/auth";
import { firebaseAuth } from "./store/firebase/firebase.ts";
import { store } from "./core/state/CoreRedux.ts";
import { AuthProvider } from "./security/provider/AuthProvider.tsx";

setPersistence(firebaseAuth, browserLocalPersistence);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <HelmetProvider>
          <AuthProvider>
            <ThemedAppWrapper></ThemedAppWrapper>
          </AuthProvider>
        </HelmetProvider>
      </BrowserRouter>
    </Provider>
  </React.StrictMode>,
);
