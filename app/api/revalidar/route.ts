import { revalidatePath, revalidateTag } from "next/cache";

// El panel llama aquí después de guardar, para que la web enseñe el cambio al momento.
// Solo se acepta si quien llama ha iniciado sesión en el panel (se comprueba con Firebase).
export async function POST(req: Request) {
  const clave = process.env.NEXT_PUBLIC_FIREBASE_API_KEY, idToken = (req.headers.get("authorization") || "").replace(/^Bearer /, "");
  if (!clave || !idToken) return Response.json({ ok: false }, { status: 401 });
  const r = await fetch(`${process.env.NEXT_PUBLIC_FIREBASE_EMULADOR === "1" ? "http://127.0.0.1:9099/" : "https://"}identitytoolkit.googleapis.com/v1/accounts:lookup?key=${clave}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ idToken }), cache: "no-store" });
  if (!r.ok || !(await r.json()).users?.length) return Response.json({ ok: false }, { status: 401 });
  revalidateTag("coches", { expire: 0 }); revalidatePath("/", "layout");
  return Response.json({ ok: true });
}
