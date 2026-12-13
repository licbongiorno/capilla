// Agenda de la Capilla Santa Ana. Para cambiar un horario, editá esta lista.
// dia: 0 = domingo … 6 = sábado. semanas: solo esas semanas del mes (ej. [2, 4] = 2º y 4º).
const AGENDA_SEMANAL = [
    { t: 'Santa Misa', dia: 0, semanas: [2, 4], ini: '18:30', fin: '19:30', tipo: 'misa', icono: 'fa-church', det: 'Confesiones antes de cada Misa.', link: '../index.html#horarios' },
    { t: 'Taller de Arte: Muñecos de Tela', dia: 1, ini: '16:30', fin: '18:30', tipo: 'taller', icono: 'fa-scissors', det: 'Para adolescentes desde 15 años y adultos.', link: '../index.html#comunidad' },
    { t: 'Ropero Comunitario', dia: 2, ini: '17:00', fin: '18:00', tipo: 'caridad', icono: 'fa-shirt', det: 'Modalidad «lleve y traiga».', link: '../index.html#comunidad' },
    { t: 'Taller de Tejido: crochet y dos agujas', dia: 2, ini: '18:00', fin: '19:00', tipo: 'taller', icono: 'fa-mitten', det: 'No se necesita experiencia.', link: '../index.html#comunidad' },
    { t: 'Camino de Vida: Palabra y Adoración', dia: 4, ini: '18:00', fin: '19:00', tipo: 'oracion', icono: 'fa-hands-praying', det: 'Encuentro con la Palabra y Adoración Eucarística.', link: '../index.html#comunidad' },
    { t: 'Ropero Comunitario', dia: 4, ini: '16:30', fin: '17:30', tipo: 'caridad', icono: 'fa-shirt', det: 'Modalidad «lleve y traiga».', link: '../index.html#comunidad' },
    { t: 'Cenas Solidarias', dia: 5, ini: '20:00', fin: '21:00', tipo: 'caridad', icono: 'fa-bowl-food', det: 'Un plato de comida para cada familia que lo necesite. Traé tu recipiente.', link: '../index.html#comunidad' },
    { t: 'Grupos Juveniles', dia: 6, ini: '16:30', fin: '18:00', tipo: 'jovenes', icono: 'fa-users', det: 'Pre-juvenil (12 a 14) y juvenil (15+), en la sala de catequesis.', link: '../index.html#comunidad' }
];

// Fechas especiales del año. 'pascua+N' = N días después del Domingo de Pascua.
const AGENDA_ANUAL = [
    { t: 'Miércoles de Ceniza', f: 'pascua-46', icono: 'fa-cross', det: 'Comienza la Cuaresma. Día de ayuno y abstinencia.', link: 'cuaresma.html' },
    { t: 'Novena a la Virgen de Luján', f: '04-29', icono: 'fa-crown', det: 'Del 29 de abril al 7 de mayo.', link: 'novenas.html#lujan' },
    { t: 'Nuestra Señora de Luján, patrona de la Argentina', f: '05-08', icono: 'fa-crown', det: '', link: 'novenas.html#lujan' },
    { t: 'Domingo de Ramos', f: 'pascua-7', icono: 'fa-leaf', det: 'Comienza la Semana Santa. Traé tu ramo para bendecir.', link: 'cuaresma.html' },
    { t: 'Jueves Santo', f: 'pascua-3', icono: 'fa-bread-slice', det: 'Misa de la Cena del Señor.', link: 'cuaresma.html' },
    { t: 'Viernes Santo', f: 'pascua-2', icono: 'fa-cross', det: 'Pasión del Señor y Vía Crucis. Ayuno y abstinencia.', link: 'cuaresma.html#via-crucis' },
    { t: 'Vigilia Pascual', f: 'pascua-1', icono: 'fa-fire', det: 'La noche más santa del año.', link: 'cuaresma.html' },
    { t: 'Domingo de Pascua', f: 'pascua+0', icono: 'fa-sun', det: '¡Cristo resucitó!', link: 'cuaresma.html' },
    { t: 'Pentecostés', f: 'pascua+49', icono: 'fa-dove', det: 'Venida del Espíritu Santo.', link: 'glosario/pentecostes.html' },
    { t: 'Novena a Santa Ana', f: '07-17', icono: 'fa-people-roof', det: 'Del 17 al 25 de julio, preparando la fiesta patronal.', link: 'novenas.html#santa-ana' },
    { t: 'Jornada Mundial de los Abuelos', f: 'julio-4dom', icono: 'fa-person-cane', det: 'Cuarto domingo de julio.', link: 'santa-ana.html' },
    { t: 'Fiesta patronal: Santa Ana y San Joaquín', f: '07-26', icono: 'fa-star', det: 'La gran fiesta de nuestra Capilla.', link: 'santa-ana.html', destacada: true },
    { t: 'Asunción de la Virgen María', f: '08-15', icono: 'fa-crown', det: '', link: 'glosario/asuncion.html' },
    { t: 'Día de los Fieles Difuntos', f: '11-02', icono: 'fa-dove', det: 'Rezamos por nuestros seres queridos que partieron.', link: 'difuntos.html' },
    { t: 'Comienza el Adviento', f: 'adviento', icono: 'fa-fire', det: 'Primer domingo de Adviento.', link: 'adviento.html' },
    { t: 'Inmaculada Concepción', f: '12-08', icono: 'fa-crown', det: 'Día de armar el pesebre.', link: 'glosario/inmaculada.html' },
    { t: 'Novena de Navidad', f: '12-16', icono: 'fa-star', det: 'Del 16 al 24 de diciembre.', link: 'novenas.html#navidad' },
    { t: 'Navidad', f: '12-25', icono: 'fa-star', det: 'Nacimiento de Jesús.', link: 'adviento.html', destacada: true }
];
