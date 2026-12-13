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
        fecha: "2026-12-13",
        titulo: "¡Bienvenidos a la nueva sección de Avisos!",
        texto: "Acá vamos a ir contando las novedades de la semana: cambios de horario, eventos puntuales o lo que la comunidad necesite saber.",
        expira: "2026-12-31"
    }
];
