import { TELEFONO, TELEFONO_TEL, whatsapp } from "@/lib/coches";

export default function Pie() {
  return (
    <footer id="contacto">
      <div className="ancho pie">
        <div>
          <h2>Ven a ver los coches</h2>
          <p className="pie-dir">Camino La Piconera, 1<br />San Miguel de Geneto<br />38296 San Cristóbal de La Laguna, Tenerife</p>
          <a className="enlace" href="https://www.google.com/maps/search/?api=1&query=Enrique+Cruz+Autom%C3%B3viles+Camino+La+Piconera+1+La+Laguna" target="_blank" rel="noreferrer">Abrir en Google Maps</a>
        </div>
        <dl className="pie-datos">
          <div><dt>Horario</dt><dd>Lunes a viernes, de 9:00 a 19:00</dd></div>
          <div><dt>Teléfono</dt><dd><a href={`tel:${TELEFONO_TEL}`}>{TELEFONO}</a></dd></div>
          <div><dt>WhatsApp</dt><dd><a href={whatsapp("Hola, quiero información sobre vuestros coches.")}>Escribir al {TELEFONO}</a></dd></div>
          <div><dt>Correo</dt><dd><a href="mailto:enriquecruzautomoviles@gmail.com">enriquecruzautomoviles@gmail.com</a></dd></div>
        </dl>
      </div>
      <div className="ancho pie-legal">
        <span>© {new Date().getFullYear()} Enrique Cruz Automóviles</span>
        <span>Prototipo de diseño. Los formularios todavía no envían datos.</span>
      </div>
    </footer>
  );
}
