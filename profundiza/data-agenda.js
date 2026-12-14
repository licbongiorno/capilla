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

// Fechas especiales del año. Formatos de 'f':
//   'MM-DD'           fecha fija (ej. '07-26')
//   'pascua+N'        N días después (o antes, con -) del Domingo de Pascua
//   'adviento+N'      N días después (o antes) del 1.er domingo de Adviento
//   'dom:MM:N'        N-ésimo domingo del mes MM (N negativo cuenta desde el final: -2 = penúltimo)
//   'bautismo', 'palabra', 'sanjose', 'anunciacion', 'sagradafamilia', 'inmaculada':
//                     fechas con reglas propias (traslados litúrgicos), calculadas en agenda.js
// cat: 'capilla' (de nuestra Capilla), 'liturgia' (fiestas de la Iglesia), 'jornada' (jornadas, meses y devociones)
const AGENDA_ANUAL = [
    // ENERO
    { t: 'Santa María, Madre de Dios', f: '01-01', cat: 'liturgia', icono: 'fa-crown', det: 'Solemnidad y Jornada Mundial de la Paz. Empezamos el año poniéndolo en manos de María.', link: 'glosario/virgen-maria.html' },
    { t: 'Epifanía del Señor', f: '01-06', cat: 'liturgia', icono: 'fa-star', det: 'Los Reyes Magos adoran a Jesús: Dios se manifiesta a todos los pueblos.', link: 'glosario/epifania.html' },
    { t: 'Bautismo del Señor', f: 'bautismo', cat: 'liturgia', icono: 'fa-water', det: 'Termina el tiempo de Navidad y comienza el Tiempo Ordinario. Buen día para recordar tu propio bautismo.', link: 'calendario.html' },
    { t: 'Semana de Oración por la Unidad de los Cristianos', f: '01-18', cat: 'jornada', icono: 'fa-hands-holding-circle', det: 'Del 18 al 25 de enero, rezamos para que todos los cristianos seamos uno.', link: 'glosario/ecumenismo.html' },
    { t: 'Domingo de la Palabra de Dios', f: 'palabra', cat: 'jornada', icono: 'fa-book-bible', det: '3.er domingo del Tiempo Ordinario, instituido por el Papa Francisco en 2019. Traé tu Biblia.', link: 'glosario/biblia.html' },
    // FEBRERO - MARZO
    { t: 'Presentación del Señor (Candelaria)', f: '02-02', cat: 'liturgia', icono: 'fa-fire-flame-simple', det: 'Bendición de las velas: Jesús es la luz de las naciones. Jornada de la Vida Consagrada.', link: 'calendario.html' },
    { t: 'Jornada Mundial del Enfermo', f: '02-11', cat: 'jornada', icono: 'fa-hand-holding-medical', det: 'Nuestra Señora de Lourdes. Rezamos por los enfermos y por quienes los cuidan.', link: 'sacramentos.html#uncion' },
    { t: 'Miércoles de Ceniza', f: 'pascua-46', cat: 'liturgia', icono: 'fa-cross', det: 'Comienza la Cuaresma. Imposición de la ceniza. Día de ayuno y abstinencia.', link: 'cuaresma.html' },
    { t: 'Santo Cura Brochero', f: '03-16', cat: 'liturgia', icono: 'fa-horse', det: 'Sacerdote cordobés, el primer santo nacido y muerto en la Argentina. Pastor de las Sierras de Córdoba.', link: 'santoral.html' },
    { t: 'Novena a San José', f: '03-10', cat: 'jornada', icono: 'fa-hammer', det: 'Del 10 al 18 de marzo, preparando su solemnidad.', link: 'novenas.html#san-jose' },
    { t: 'San José, esposo de la Virgen María', f: 'sanjose', cat: 'liturgia', icono: 'fa-hammer', det: 'Solemnidad. Patrono de la Iglesia universal, de las familias y de los trabajadores.', link: 'santoral.html' },
    { t: 'Anunciación del Señor', f: 'anunciacion', cat: 'liturgia', icono: 'fa-dove', det: 'Solemnidad: el «sí» de María y la Encarnación del Hijo de Dios. En Argentina, Día del Niño por Nacer.', link: 'glosario/encarnacion.html' },
    // SEMANA SANTA Y PASCUA
    { t: 'Domingo de Ramos', f: 'pascua-7', cat: 'liturgia', icono: 'fa-leaf', det: 'Comienza la Semana Santa. Traé tu ramo para bendecir.', link: 'cuaresma.html' },
    { t: 'Jueves Santo', f: 'pascua-3', cat: 'liturgia', icono: 'fa-bread-slice', det: 'Misa de la Cena del Señor: institución de la Eucaristía y del sacerdocio, y lavatorio de los pies.', link: 'glosario/jueves-santo.html' },
    { t: 'Viernes Santo', f: 'pascua-2', cat: 'liturgia', icono: 'fa-cross', det: 'Pasión del Señor, adoración de la Cruz y Vía Crucis. Ayuno y abstinencia.', link: 'cuaresma.html#via-crucis' },
    { t: 'Vigilia Pascual', f: 'pascua-1', cat: 'liturgia', icono: 'fa-fire', det: 'La noche más santa del año: fuego nuevo, cirio pascual, renovación del Bautismo y el primer Aleluya.', link: 'glosario/vigilia.html' },
    { t: 'Novena a la Divina Misericordia', f: 'pascua-2', cat: 'jornada', icono: 'fa-heart', det: 'Del Viernes Santo al sábado siguiente a Pascua.', link: 'novenas.html#misericordia' },
    { t: 'Domingo de Pascua', f: 'pascua+0', cat: 'liturgia', icono: 'fa-sun', det: '¡Cristo resucitó! Comienzan los 50 días de fiesta del tiempo pascual.', link: 'glosario/pascua.html', destacada: true },
    { t: 'Domingo de la Divina Misericordia', f: 'pascua+7', cat: 'liturgia', icono: 'fa-heart', det: '2.º domingo de Pascua, instituido por San Juan Pablo II: «Jesús, en vos confío».', link: 'glosario/misericordia.html' },
    { t: 'Jornada de Oración por las Vocaciones', f: 'pascua+21', cat: 'jornada', icono: 'fa-person-praying', det: 'Domingo del Buen Pastor. Rezamos por los sacerdotes, consagrados y por nuevas vocaciones.', link: 'sacramentos.html#vocacion' },
    { t: 'Novena a la Virgen de Luján', f: '04-29', cat: 'jornada', icono: 'fa-crown', det: 'Del 29 de abril al 7 de mayo.', link: 'novenas.html#lujan' },
    { t: 'Nuestra Señora de Luján, patrona de la Argentina', f: '05-08', cat: 'liturgia', icono: 'fa-crown', det: 'Solemnidad en nuestro país. La Virgen que «quiso quedarse» en Luján en 1630.', link: 'novenas.html#lujan' },
    { t: 'María Auxiliadora', f: '05-24', cat: 'jornada', icono: 'fa-crown', det: 'Devoción muy querida en la Argentina, difundida por Don Bosco y la familia salesiana.', link: 'glosario/virgen-maria.html' },
    { t: 'Ascensión del Señor', f: 'pascua+42', cat: 'liturgia', icono: 'fa-cloud', det: 'En Argentina se celebra el domingo. Jornada Mundial de las Comunicaciones Sociales.', link: 'glosario/ascension.html' },
    { t: 'Novena al Espíritu Santo', f: 'pascua+40', cat: 'jornada', icono: 'fa-dove', det: 'Nueve días pidiendo los dones del Espíritu, como los Apóstoles con María.', link: 'novenas.html#espiritu-santo' },
    { t: 'Pentecostés', f: 'pascua+49', cat: 'liturgia', icono: 'fa-dove', det: 'Venida del Espíritu Santo y nacimiento de la Iglesia. Termina el tiempo pascual.', link: 'glosario/pentecostes.html', destacada: true },
    // JUNIO
    { t: 'Novena al Sagrado Corazón', f: 'pascua+59', cat: 'jornada', icono: 'fa-heart-pulse', det: 'Nueve días preparando la solemnidad del Sagrado Corazón.', link: 'novenas.html#sagrado-corazon' },
    { t: 'Santísima Trinidad', f: 'pascua+56', cat: 'liturgia', icono: 'fa-circle-nodes', det: 'Solemnidad: un solo Dios en tres Personas, Padre, Hijo y Espíritu Santo.', link: 'glosario/santisima-trinidad.html' },
    { t: 'Corpus Christi', f: 'pascua+63', cat: 'liturgia', icono: 'fa-wheat-awn', det: 'Solemnidad del Cuerpo y la Sangre de Cristo; en Argentina se celebra el domingo. Procesión con el Santísimo.', link: 'glosario/eucaristia.html' },
    { t: 'Sagrado Corazón de Jesús', f: 'pascua+68', cat: 'liturgia', icono: 'fa-heart', det: 'Solemnidad del amor de Jesús. Junio es el mes del Sagrado Corazón.', link: 'calendario.html' },
    { t: 'Natividad de San Juan Bautista', f: '06-24', cat: 'liturgia', icono: 'fa-water', det: 'Solemnidad del precursor, el que preparó el camino de Jesús.', link: 'santoral.html' },
    { t: 'San Pedro y San Pablo', f: '06-29', cat: 'liturgia', icono: 'fa-key', det: 'Solemnidad de las columnas de la Iglesia. Rezamos por el Papa; colecta del Óbolo de San Pedro.', link: 'glosario/papa.html' },
    // JULIO - AGOSTO: FIESTA PATRONAL
    { t: 'Novena a Santa Ana', f: '07-17', cat: 'capilla', icono: 'fa-people-roof', det: 'Del 17 al 25 de julio, preparando la fiesta patronal.', link: 'novenas.html#santa-ana' },
    { t: 'Jornada Mundial de los Abuelos y de los Mayores', f: 'dom:07:4', cat: 'jornada', icono: 'fa-person-cane', det: 'Cuarto domingo de julio, cerca de la fiesta de Santa Ana y San Joaquín, los abuelos de Jesús.', link: 'santa-ana.html' },
    { t: 'Fiesta patronal: Santa Ana y San Joaquín', f: '07-26', cat: 'capilla', icono: 'fa-star', det: 'La gran fiesta de nuestra Capilla. Los padres de la Virgen y abuelos de Jesús.', link: 'santa-ana.html', destacada: true },
    { t: 'Novena a San Cayetano', f: '07-29', cat: 'jornada', icono: 'fa-wheat-awn', det: 'Del 29 de julio al 6 de agosto, por el pan y el trabajo.', link: 'novenas.html#san-cayetano' },
    { t: 'Transfiguración del Señor', f: '08-06', cat: 'liturgia', icono: 'fa-mountain-sun', det: 'Jesús muestra su gloria en el monte Tabor a Pedro, Santiago y Juan.', link: 'calendario.html' },
    { t: 'San Cayetano', f: '08-07', cat: 'jornada', icono: 'fa-bread-slice', det: 'Patrono del pan y del trabajo, muy querido en la Argentina. Rezamos por quienes buscan trabajo.', link: 'novenas.html#san-cayetano' },
    { t: 'Asunción de la Virgen María', f: '08-15', cat: 'liturgia', icono: 'fa-crown', det: 'Solemnidad: María fue llevada en cuerpo y alma al cielo.', link: 'glosario/asuncion.html' },
    // SEPTIEMBRE - OCTUBRE
    { t: 'Mes de la Biblia', f: '09-01', cat: 'jornada', icono: 'fa-book-bible', det: 'En Argentina, septiembre es el Mes de la Biblia. El 30 celebramos a San Jerónimo, su gran traductor.', link: 'glosario/biblia.html' },
    { t: 'Exaltación de la Santa Cruz', f: '09-14', cat: 'liturgia', icono: 'fa-cross', det: 'Fiesta de la Cruz, signo del amor de Dios y de la victoria sobre la muerte.', link: 'glosario/cruz.html' },
    { t: 'Nuestra Señora del Rosario', f: '10-07', cat: 'liturgia', icono: 'fa-circle-dot', det: 'Octubre es el mes del Rosario y de las misiones. Rezalo en familia.', link: 'glosario/rosario.html' },
    { t: 'Jornada Mundial de las Misiones (DOMUND)', f: 'dom:10:-2', cat: 'jornada', icono: 'fa-earth-americas', det: 'Penúltimo domingo de octubre: rezamos y colaboramos con los misioneros de todo el mundo.', link: 'glosario/mision.html' },
    // NOVIEMBRE
    { t: 'Todos los Santos', f: '11-01', cat: 'liturgia', icono: 'fa-sun', det: 'Solemnidad de todos los que ya gozan de Dios, conocidos y anónimos. ¡Todos estamos llamados a la santidad!', link: 'glosario/santo.html' },
    { t: 'Día de los Fieles Difuntos', f: '11-02', cat: 'liturgia', icono: 'fa-dove', det: 'Rezamos por nuestros seres queridos que partieron.', link: 'difuntos.html' },
    { t: 'Comienza el Mes de María', f: '11-07', cat: 'jornada', icono: 'fa-crown', det: 'Tradición argentina: del 7 de noviembre al 8 de diciembre honramos a la Virgen con flores y oración.', link: 'glosario/virgen-maria.html' },
    { t: 'Jornada Mundial de los Pobres', f: 'adviento-14', cat: 'jornada', icono: 'fa-hand-holding-heart', det: 'Penúltimo domingo del año litúrgico, instituida por el Papa Francisco. Un gesto concreto con quien lo necesita.', link: 'glosario/caridad.html' },
    { t: 'Jesucristo, Rey del Universo', f: 'adviento-7', cat: 'liturgia', icono: 'fa-crown', det: 'Último domingo del año litúrgico. Jornada Mundial de la Juventud en las diócesis.', link: 'calendario.html', destacada: true },
    // ADVIENTO Y NAVIDAD
    { t: 'Novena a la Inmaculada', f: '11-29', cat: 'jornada', icono: 'fa-moon', det: 'Del 29 de noviembre al 7 de diciembre.', link: 'novenas.html#inmaculada' },
    { t: 'Comienza el Adviento', f: 'adviento+0', cat: 'liturgia', icono: 'fa-fire', det: 'Primer domingo de Adviento y comienzo del nuevo año litúrgico. Encendé la primera vela de la corona.', link: 'adviento.html' },
    { t: 'Inmaculada Concepción', f: 'inmaculada', cat: 'liturgia', icono: 'fa-crown', det: 'Solemnidad: María, preservada de todo pecado. Por tradición, día de armar el pesebre y el arbolito.', link: 'glosario/inmaculada.html' },
    { t: 'Nuestra Señora de Guadalupe', f: '12-12', cat: 'liturgia', icono: 'fa-crown', det: 'Patrona de América, aparecida a San Juan Diego en México en 1531.', link: 'glosario/virgen-maria.html' },
    { t: 'Novena de Navidad', f: '12-16', cat: 'jornada', icono: 'fa-star', det: 'Del 16 al 24 de diciembre, preparando en familia el nacimiento de Jesús.', link: 'novenas.html#navidad' },
    { t: 'Navidad', f: '12-25', cat: 'liturgia', icono: 'fa-star', det: 'Nacimiento de Jesús. ¡Dios se hizo uno de nosotros!', link: 'glosario/navidad.html', destacada: true },
    { t: 'Sagrada Familia', f: 'sagradafamilia', cat: 'liturgia', icono: 'fa-people-roof', det: 'Jesús, María y José, modelo de toda familia. Bendición de las familias.', link: 'calendario.html' }
];
