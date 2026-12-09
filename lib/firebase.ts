import { getApps, initializeApp } from "firebase/app";

export const config = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY, authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN, projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET, appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};
export const hayFirebase = !!(config.apiKey && config.projectId);
export const app = () => getApps()[0] ?? initializeApp(config);
// Para probar en local con los emuladores de Firebase
export const EMULADOR = process.env.NEXT_PUBLIC_FIREBASE_EMULADOR === "1";
let bdLista: import("firebase/firestore/lite").Firestore | null = null;
export async function bd() {
  const f = await import("firebase/firestore/lite");
  if (!bdLista) { bdLista = f.getFirestore(app()); if (EMULADOR) f.connectFirestoreEmulator(bdLista, "127.0.0.1", 8080); }
  return { f, db: bdLista };
}

// Petición de «que me llamen» desde la ficha de un coche
export async function guardaSolicitud(d: Record<string, string>) {
  const { f, db } = await bd();
  await f.addDoc(f.collection(db, "solicitudes"), { nombre: d.nombre, telefono: d.telefono, coche: d.coche || "", slug: d.slug || "", fecha: new Date().toISOString(), atendida: false });
}
