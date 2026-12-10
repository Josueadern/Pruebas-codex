// TODO LO PROPIO DE ESTE CONCESIONARIO ESTÁ AQUÍ.
// Para montar la web de otro cliente se cambia este archivo, las imágenes de /public y los coches de /data.
// La guía paso a paso está en PLANTILLA.md.
export const CLIENTE = {
  nombre: "Enrique Cruz Automóviles",
  // Prefijo corto (solo letras) con el que el navegador del visitante guarda sus favoritos. Distinto en cada web.
  clave: "eca",

  // Contacto
  telefono: "618 300 448",          // como se enseña
  telefonoEnlace: "+34618300448",   // con prefijo y sin espacios
  whatsapp: "34618300448",          // prefijo y número, sin «+» ni espacios
  correo: "enriquecruzautomoviles@gmail.com",
  horario: "lunes a viernes, de 9:00 a 19:00",   // en minúscula; la web pone la mayúscula donde toca
  // Para Google: días en inglés y horas en formato 24 h
  horarioGoogle: { dias: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], abre: "09:00", cierra: "19:00" },

  direccion: {
    calle: "Camino La Piconera, 1",
    barrio: "San Miguel de Geneto",            // se puede dejar vacío
    cp: "38296",
    ciudad: "San Cristóbal de La Laguna",
    ciudadCorta: "La Laguna",
    provincia: "Santa Cruz de Tenerife",
    zona: "Tenerife",                          // lo que busca la gente: «coches de ocasión en …»
  },
  mapa: "https://www.google.com/maps/search/?api=1&query=Enrique+Cruz+Autom%C3%B3viles+Camino+La+Piconera+1+La+Laguna",
  redes: {                                     // deja vacía la que no tenga
    instagram: "https://www.instagram.com/enriquecruzautomoviles/",
    facebook: "https://www.facebook.com/Enrique-Cruz-Autom%C3%B3viles-162491974130834/",
  },

  // Imágenes (archivos dentro de /public)
  logo: { src: "/logo.jpg", ancho: 300, alto: 118 },
  fotoLocal: "/concesionario.jpg",
  icono: "/icono.png",

  // Color de la marca: botones, rótulos y detalles
  colores: { principal: "#d3262b", principalOscuro: "#a81c20" },

  // Financiación: plazo máximo en meses y el interés de ejemplo mientras no se ponga otro en el panel
  financiacion: { meses: 96, interes: 8.99, titular: "Págalo a tu ritmo, hasta en 8 años" },

  // Portada
  portada: {
    titular: "Tu próximo coche, revisado y <mark>con garantía</mark>",
    ventajas: ["<b>Hasta 2 años de garantía</b> en todos los coches", "<b>Entrega gratis</b> en cualquier isla", "<b>Financiación</b> hasta en 8 años"],
    // Una frase por cada coche grande de la portada (se enseñan dos)
    frases: ["Más de <mark>60 años</mark> de taller propio. Sabemos lo que vendemos.", "Te lo llevamos a tu isla. <mark>Gratis</mark>"],
    // Frase bajo el título «Gama Premium». La sección solo sale si hay coches Premium.
    premium: "Audi, BMW, Mercedes-Benz, Volvo y MINI. Revisados uno a uno y con hasta 2 años de garantía.",
    // Parte del nombre del coche cuya foto ilustra cada sección; si no existe se usa el primero
    fotoSeccion: { furgonetas: "opel-vivaro", oportunidades: "seat-arona" },
  },
  lema: "Cada coche pasa por nuestro taller antes de llegar a tus manos.",
  lemaDestacadas: ["nuestro", "taller"],       // palabras del lema que van en color
  confianza: [
    ["Lo revisa nuestro taller", "Talleres Juan Cruz, más de 60 años de oficio. Ningún coche se anuncia sin pasar por él."],
    ["Sale con 1 o 2 años de garantía", "Incluida en el precio. En cada ficha verás la que lleva ese coche."],
    ["Te lo llevamos gratis", "A cualquier isla de Canarias, sin que pagues el transporte."],
    ["Lo que ves es lo que te llevas", "Las fotos y los kilómetros son los del coche anunciado."],
  ],
  // Ventajas que se repiten en la ficha de cada coche (la garantía se añade sola)
  ventajasFicha: ["<b>Revisado en nuestro taller</b> antes de ponerlo a la venta", "<b>Entrega gratis</b> en cualquier isla", "<b>Pruébalo antes de decidir</b>, sin compromiso"],

  // Preguntas frecuentes. Una respuesta vacía sale como «pendiente de confirmar».
  faq: [
    ["¿Qué garantía tienen los coches?", "Todos se entregan con garantía: <b>1 o 2 años</b>, según el coche. En la ficha de cada uno verás la que le corresponde."],
    ["¿Entregáis en otras islas?", "Sí, y <b>sin coste</b>. Te llevamos el coche a cualquier isla de Canarias."],
    ["¿Puedo financiar la compra?", "Sí, <b>hasta en 8 años</b>. Nos ocupamos del papeleo y te preparamos una simulación sin compromiso antes de que decidas nada."],
    ["¿Puedo probar el coche antes de decidir?", "Claro. Ven a verlo y <b>pruébalo sin compromiso</b>: Camino La Piconera, 1, San Miguel de Geneto (La Laguna), de lunes a viernes de 9:00 a 19:00."],
    ["¿Quién revisa los coches?", "Nuestro propio taller, Talleres Juan Cruz, con <b>más de 60 años de oficio</b>. Ningún coche se anuncia sin pasar antes por él."],
    ["¿Aceptáis mi coche actual como parte del pago?", ""],
    ["¿Puedo reservar un coche que todavía no ha llegado?", ""],
    ["¿Qué papeles necesito para comprar o financiar?", ""],
  ],

  // Textos para Google (lo que sale en los resultados de búsqueda)
  seo: {
    tituloInicio: "coches de ocasión con garantía en Tenerife",
    inicio: "Coches de ocasión en La Laguna, Tenerife. Revisados en nuestro taller, con hasta 2 años de garantía, financiación hasta en 8 años y entrega gratis en cualquier isla.",
    catalogo: "de ocasión que pasan por nuestro taller antes de venderse, con hasta 2 años de garantía, financiación y entrega gratis en toda Canarias.",
    coche: "Revisado en nuestro taller y con entrega gratis en cualquier isla.",
  },
};
