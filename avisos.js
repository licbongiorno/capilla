// MESES SIN MISA (AAAA-MM). La portada y la agenda saltean estos meses al calcular
// la próxima misa y muestran el cartel solas. Para otro receso, agregá los meses acá.
// (Si cambia, actualizá también "exceptDate" en los datos para Google de index.html.)
const MESES_SIN_MISA = ["2027-01", "2027-02"];

// MESES SIN ACTIVIDADES (AAAA-MM): talleres, ropero, cenas, grupos, etc. La agenda no los
// lista en esos meses y se muestra el cartel en la agenda y en Comunidad (portada).
const MESES_SIN_ACTIVIDADES = ["2027-01"];

// AVISOS: novedades y anuncios puntuales de la Capilla Santa Ana.
//
// Para publicar un aviso nuevo, agregá un objeto al PRINCIPIO del array:
//   {
//     fecha:   "2026-12-20",              // fecha de publicación (AAAA-MM-DD), se usa para ordenar
//     titulo:  "Título corto del aviso",
//     texto:   "Uno o dos renglones con el detalle.",
//     link:    "https://wa.me/...",       // opcional: a dónde lleva el botón (se puede omitir)
//     textoLink: "Más información",       // opcional, por defecto dice "Más información"
//     expira:  "2026-12-27"               // opcional (AAAA-MM-DD): pasada esa fecha, el aviso deja de mostrarse solo
//   }
//
// No hace falta borrar los avisos viejos a mano: si tienen "expira", desaparecen
// solos. Si ningún aviso está vigente, la sección entera se oculta sola.
const AVISOS = [
    {
        fecha: "2026-12-31",
        titulo: "En enero no hay actividades",
        texto: "Durante todo enero no habrá actividades en la Capilla. Las novedades las avisamos por el canal de WhatsApp.",
        link: "https://whatsapp.com/channel/0029VbBO1Ph0LKZApi4Rfq1L",
        textoLink: "Ir al canal",
        expira: "2027-01-31"
    },
    {
        fecha: "2026-12-31",
        titulo: "En enero y febrero no habrá misa",
        texto: "Durante enero y febrero no se celebrará misa en la Capilla. Volvemos a encontrarnos el domingo 14 de marzo a las 18:30 hs.",
        expira: "2027-02-28"
    },
    {
        fecha: "2026-12-13",
        titulo: "¡Bienvenidos a la nueva sección de Avisos!",
        texto: "Acá vamos a ir contando las novedades de la semana: cambios de horario, eventos puntuales o lo que la comunidad necesite saber.",
        expira: "2026-12-31"
    }
];
