// Novenas: nueve días de oración. inicio = [mes (1-12), día]; la novena termina la víspera de la fiesta.
const NOVENAS = [
    {
        id: 'santa-ana', nombre: 'Novena a Santa Ana', fiesta: 'Fiesta de Santa Ana y San Joaquín', fecha: [7, 26], inicio: [7, 17], icono: 'fa-people-roof',
        intro: 'Nueve días de oración con nuestra patrona, del 17 al 25 de julio, para preparar la fiesta del 26. Ideal para rezar en familia, con los abuelos o por alguna intención especial.',
        apertura: 'En el nombre del Padre, y del Hijo, y del Espíritu Santo. Amén. Señor Dios, que concediste a Santa Ana y San Joaquín la gracia de ser los padres de la Madre de tu Hijo: por su intercesión, escuchá las intenciones que hoy te presentamos y concedenos vivir como verdaderos hijos tuyos. Por Jesucristo, nuestro Señor. Amén.',
        cierre: 'Rezamos un Padre Nuestro, un Ave María y un Gloria. Santa Ana y San Joaquín, rueguen por nosotros. Amén.',
        dias: [
            ['La espera confiada', 'Ana y Joaquín esperaron muchos años el regalo de un hijo, sin dejar de rezar.', 'Santa Ana, enseñanos a esperar con fe lo que le pedimos a Dios, y a confiar en sus tiempos.'],
            ['El amor en el matrimonio', 'Joaquín y Ana se acompañaron en la alegría y en la prueba.', 'Por los matrimonios: que se amen con paciencia, se perdonen y crezcan juntos en la fe.'],
            ['El regalo de la vida', 'María fue recibida como un don de Dios.', 'Por los niños por nacer, por las madres embarazadas y por quienes desean un hijo.'],
            ['La fe en el hogar', 'En la casa de Santa Ana se rezaba y se escuchaba la Palabra de Dios.', 'Que en nuestras casas haya lugar para la oración y para Dios.'],
            ['Educar con amor', 'Santa Ana enseñó a María a conocer y amar a Dios.', 'Por los padres, los catequistas y los docentes: que eduquen con ternura y ejemplo.'],
            ['Los abuelos', 'Santa Ana es la abuela de Jesús.', 'Por nuestros abuelos: dales salud, compañía y alegría. Por los que están solos o enfermos.'],
            ['La humildad de lo cotidiano', 'La santidad de Ana se vivió en lo simple de cada día.', 'Ayudanos a ofrecerle a Dios nuestro trabajo y nuestras tareas de todos los días.'],
            ['La comunidad', 'La familia de Ana vivía su fe unida al pueblo de Dios.', 'Por nuestra Capilla y nuestro barrio: que seamos una comunidad unida, que cuida a los más pobres.'],
            ['Los que ya partieron', 'Santa Ana ya goza de la presencia de Dios.', 'Por nuestros abuelos y familiares difuntos: que descansen en paz junto a Dios.']
        ]
    },
    {
        id: 'lujan', nombre: 'Novena a la Virgen de Luján', fiesta: 'Nuestra Señora de Luján, patrona de la Argentina', fecha: [5, 8], inicio: [4, 29], icono: 'fa-crown',
        intro: 'En 1630, una carreta que llevaba una pequeña imagen de la Inmaculada Concepción se detuvo junto al río Luján y los bueyes no pudieron moverla: allí quiso quedarse la Virgen. Hoy es la patrona de la Argentina. Esta novena se reza del 29 de abril al 7 de mayo, antes de su fiesta del 8 de mayo.',
        apertura: 'En el nombre del Padre, y del Hijo, y del Espíritu Santo. Amén. Virgen de Luján, Madre de los argentinos, que quisiste quedarte entre nosotros para acompañar a tu pueblo: miranos con ternura, escuchá nuestras súplicas y llevanos siempre a tu Hijo Jesús. Amén.',
        cierre: 'Rezamos un Padre Nuestro, tres Ave María y un Gloria. Nuestra Señora de Luján, ruega por nosotros y por nuestra Patria. Amén.',
        dias: [
            ['María, la que se queda', 'La Virgen eligió quedarse junto al río Luján, en medio de la gente sencilla.', 'Madre, quedate en nuestra casa y en nuestro corazón.'],
            ['La Inmaculada', 'La imagen de Luján representa a María Inmaculada, llena de gracia desde el primer momento.', 'Ayudanos a vivir con un corazón limpio y a rechazar el mal.'],
            ['El Negro Manuel', 'Manuel, un hombre esclavizado, cuidó la imagen durante toda su vida con amor y fidelidad.', 'Por los que sirven en silencio y por todos los que sufren cualquier forma de esclavitud.'],
            ['Madre de los peregrinos', 'Millones de argentinos caminan cada año hasta Luján.', 'Acompañá a los que están en camino, a los que buscan y a los que perdieron el rumbo.'],
            ['Por la Patria', 'La Virgen de Luján es patrona de la Argentina desde 1930.', 'Por nuestro país, por quienes gobiernan y por la paz y la justicia social.'],
            ['Por los trabajadores', 'Muchos peregrinan para pedir o agradecer el trabajo.', 'Por los que no tienen trabajo y por los que trabajan en condiciones injustas.'],
            ['Por los jóvenes', 'Cada año, la Peregrinación Juvenil a Luján reúne a miles de jóvenes.', 'Por los jóvenes de nuestro barrio: que encuentren en Jesús la vida plena.'],
            ['Por los enfermos', 'Los enfermos acuden a la Virgen buscando consuelo y salud.', 'Por los enfermos de nuestras familias y por quienes los cuidan.'],
            ['Madre de la familia argentina', 'En Luján, María reúne a hijos de todos los rincones del país.', 'Que seamos un pueblo de hermanos, que se cuida y se respeta.']
        ]
    },
    {
        id: 'navidad', nombre: 'Novena de Navidad', fiesta: 'Navidad, el nacimiento de Jesús', fecha: [12, 25], inicio: [12, 16], icono: 'fa-star',
        intro: 'Del 16 al 24 de diciembre preparamos el corazón para recibir a Jesús. Es una hermosa costumbre rezarla en familia frente al pesebre, cada noche, encendiendo una vela.',
        apertura: 'En el nombre del Padre, y del Hijo, y del Espíritu Santo. Amén. Dios de amor, que enviaste a tu Hijo para hacerse uno de nosotros: preparanos para recibirlo con fe y alegría. Que nuestra casa sea como el pesebre de Belén, pobre pero lleno de amor. Amén.',
        cierre: 'Rezamos un Padre Nuestro, un Ave María y un Gloria. Cantamos: «Ven, ven, Señor, no tardes». Amén.',
        dias: [
            ['La promesa', 'Dios prometió un Salvador a su pueblo y cumplió su palabra.', 'Señor, que confiemos en tus promesas aunque tarden.'],
            ['El sí de María', 'María dijo: «Yo soy la servidora del Señor, que se haga en mí según tu Palabra».', 'Que aprendamos a decirle «sí» a Dios como María.'],
            ['José, el justo', 'José aceptó en silencio el plan de Dios y cuidó a María y a Jesús.', 'Por los padres de familia: que sean custodios y protectores de los suyos.'],
            ['La visita a Isabel', 'María salió apurada a ayudar a su prima.', 'Que llevemos a Jesús a los demás con gestos concretos de ayuda.'],
            ['El camino a Belén', 'María y José viajaron lejos, cansados y sin comodidades.', 'Por los migrantes y por quienes viajan buscando un futuro mejor.'],
            ['No había lugar', 'No encontraron sitio en el albergue.', 'Por los que no tienen techo: que nadie quede afuera de nuestro corazón.'],
            ['Los pastores', 'Los primeros en recibir la noticia fueron los pobres y los humildes.', 'Danos un corazón sencillo para alegrarnos con lo pequeño.'],
            ['La luz en la noche', 'Una gran luz brilló sobre los que vivían en tinieblas.', 'Por los que están tristes, solos o enfermos en estas fiestas.'],
            ['Dios con nosotros', 'Mañana celebramos que Dios se hizo niño: el Emmanuel.', 'Jesús, nacé en nuestra familia y quedate para siempre con nosotros.']
        ]
    }
];
