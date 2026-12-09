"use client";
import { useState } from "react";

export default function Interes({ coche }: { coche: string }) {
  const [enviado, setEnviado] = useState(false);
  if (enviado)
    return <p className="aviso" role="status">En el prototipo este formulario todavía no envía nada. En la web final recibiréis la solicitud en el panel y por correo.</p>;
  return (
    <form className="interes" onSubmit={(e) => { e.preventDefault(); setEnviado(true); }}>
      <h2>¿Prefieres que te llamemos?</h2>
      <label>Nombre<input name="nombre" required autoComplete="name" /></label>
      <label>Teléfono<input name="telefono" type="tel" required autoComplete="tel" /></label>
      <input type="hidden" name="coche" value={coche} />
      <button className="boton boton-2 ancho-total">Pedir que me llamen</button>
    </form>
  );
}
