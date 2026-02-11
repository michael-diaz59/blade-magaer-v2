import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from 'firebase/firestore';
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from "firebase/app-check"
import {FIREBASE_APPCHECK_siteKey,FIREBASE_APPCHECK_DEBUG_TOKEN,REACT_APP_FIREBASE_API_KEY, REACT_APP_FIREBASE_APP_ID, REACT_APP_FIREBASE_AUTH_DOMAIN, REACT_APP_FIREBASE_DATABASE_URL, REACT_APP_FIREBASE_MESSAGING_SENDER_ID, REACT_APP_FIREBASE_PROJECT_ID, REACT_APP_FIREBASE_STORAGE_BUCKET} from "../../../firebase.env"


const firebaseConfig = {
  apiKey: REACT_APP_FIREBASE_API_KEY,
  authDomain: REACT_APP_FIREBASE_AUTH_DOMAIN,
  databaseURL: REACT_APP_FIREBASE_DATABASE_URL,
  projectId: REACT_APP_FIREBASE_PROJECT_ID,
  storageBucket: REACT_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId:  REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId:  REACT_APP_FIREBASE_APP_ID,
};

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-expect-error
self.FIREBASE_APPCHECK_DEBUG_TOKEN = FIREBASE_APPCHECK_DEBUG_TOKEN

// Initialize Firebase
export const firebaseApp = initializeApp(firebaseConfig);


initializeAppCheck(firebaseApp, {
  provider: new ReCaptchaEnterpriseProvider(FIREBASE_APPCHECK_siteKey),
  isTokenAutoRefreshEnabled: true,
})

// obtener autenticacion
export const firebaseAuth = getAuth(firebaseApp);

// obtener firestore database
export const firestore = getFirestore(firebaseApp);