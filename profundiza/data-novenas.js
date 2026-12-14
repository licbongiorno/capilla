// Novenas: nueve días de oración. La novena termina la víspera de la fiesta.
// inicio y fecha: [mes (1-12), día] para fechas fijas, o 'pascua+N' / 'pascua-N' para fechas que dependen de la Pascua.
// dias: 9 × [título, meditación, petición]. mas: datos para conocer más (opcional).
const NOVENAS = [
    {
        id: 'santa-ana', nombre: 'Novena a Santa Ana', fiesta: 'Fiesta de Santa Ana y San Joaquín', fecha: [7, 26], inicio: [7, 17], icono: 'fa-people-roof',
        intro: 'Nueve días de oración con nuestra patrona, del 17 al 25 de julio, para preparar la fiesta del 26. Ideal para rezar en familia, con los abuelos o por alguna intención especial.',
        apertura: 'En el nombre del Padre, y del Hijo, y del Espíritu Santo. Amén. Señor Dios, que concediste a Santa Ana y San Joaquín la gracia de ser los padres de la Madre de tu Hijo: por su intercesión, escuchá las intenciones que hoy te presentamos y concedenos vivir como verdaderos hijos tuyos. Por Jesucristo, nuestro Señor. Amén.',
        cierre: 'Rezamos un Padre Nuestro, un Ave María y un Gloria. Santa Ana y San Joaquín, rueguen por nosotros. Amén.',
        mas: [
            'Sus nombres no aparecen en la Biblia: los conocemos por una antigua tradición cristiana, recogida en el Protoevangelio de Santiago (siglo II).',
            'Ana significa «gracia» en hebreo.',
            'Es patrona de las madres, de las abuelas y de las mujeres embarazadas.',
            'En 2021 el Papa Francisco instituyó la Jornada Mundial de los Abuelos y de los Mayores, que se celebra cerca de su fiesta.'
        ],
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
        id: 'san-jose', nombre: 'Novena a San José', fiesta: 'Solemnidad de San José', fecha: [3, 19], inicio: [3, 10], icono: 'fa-hammer',
        intro: 'San José, esposo de la Virgen María y padre adoptivo de Jesús, es el custodio de la Sagrada Familia y patrono de la Iglesia universal. Esta novena se reza del 10 al 18 de marzo, antes de su solemnidad del 19. El Papa Francisco le dedicó en 2020 la carta «Patris corde» («Con corazón de padre»).',
        apertura: 'En el nombre del Padre, y del Hijo, y del Espíritu Santo. Amén. Glorioso San José, a quien Dios confió el cuidado de Jesús y de María: ponemos en tus manos nuestra familia, nuestro trabajo y nuestras necesidades. Enseñanos a escuchar a Dios en el silencio y a cumplir su voluntad con generosidad. Amén.',
        cierre: 'Rezamos un Padre Nuestro, un Ave María y un Gloria. San José, custodio de la Sagrada Familia, ruega por nosotros. Amén.',
        mas: [
            'El Papa Pío IX lo proclamó patrono de la Iglesia universal en 1870.',
            'Además del 19 de marzo, el 1 de mayo se celebra a San José Obrero, patrono de los trabajadores.',
            'Se lo representa con el Niño en brazos y una vara florecida o un lirio, símbolo de pureza.',
            'El Papa Francisco difundió la costumbre de dejar los pedidos escritos bajo una imagen de San José dormido, porque Dios le hablaba en sueños.'
        ],
        dias: [
            ['El hombre justo', 'El Evangelio llama a José «hombre justo» (Mateo 1,19): alguien que vive de acuerdo con Dios.', 'Ayudanos a ser justos y honestos en nuestras palabras y en nuestras decisiones.'],
            ['El que escucha a Dios', 'Dios le habló en sueños y José obedeció sin demora.', 'Danos un corazón atento para reconocer lo que Dios nos pide.'],
            ['Esposo de María', 'José recibió a María en su casa y la amó con respeto y fidelidad.', 'Por los esposos y los novios: que se cuiden, se respeten y se amen para siempre.'],
            ['Padre de Jesús', 'Le puso el nombre a Jesús y lo crió como un verdadero padre.', 'Por los padres, los padrastros y los padres adoptivos: que amen con corazón de padre.'],
            ['El trabajador', 'Jesús aprendió de él el oficio de carpintero en Nazaret.', 'Por los trabajadores y por quienes buscan trabajo: que a nadie le falte un trabajo digno.'],
            ['El migrante', 'Huyó a Egipto de noche para salvar la vida del Niño.', 'Por los migrantes, los refugiados y las familias que tienen que dejar su tierra.'],
            ['El custodio', 'Protegió a Jesús y a María en los peligros; hoy protege a la Iglesia.', 'Por el Papa, los obispos, los sacerdotes y por toda la Iglesia.'],
            ['El hombre del silencio', 'En los Evangelios no dice ni una palabra: habla con su vida.', 'Enseñanos a hacer el bien sin buscar que nos vean.'],
            ['Patrono de la buena muerte', 'Según la tradición, murió acompañado por Jesús y María.', 'Por los enfermos graves y los que están por partir: que mueran en paz, acompañados por Jesús y María.']
        ]
    },
    {
        id: 'misericordia', nombre: 'Novena a la Divina Misericordia', fiesta: 'Domingo de la Divina Misericordia', fecha: 'pascua+7', inicio: 'pascua-2', icono: 'fa-heart',
        intro: 'Jesús pidió a Santa Faustina Kowalska, religiosa polaca, que se preparara la fiesta de la Misericordia con una novena que comienza el Viernes Santo y termina el sábado siguiente a Pascua. Cada día se le presenta a Jesús un grupo distinto de personas, para que las abrace con su misericordia. Es tradición rezar además, cada día, la Coronilla de la Divina Misericordia.',
        apertura: 'En el nombre del Padre, y del Hijo, y del Espíritu Santo. Amén. Jesús misericordioso, que desde la cruz derramaste sangre y agua como fuente de misericordia para nosotros: te presentamos hoy a nuestros hermanos para que los abraces con tu amor. Jesús, en vos confío. Amén.',
        cierre: 'Rezamos la Coronilla de la Divina Misericordia con un rosario. En las cuentas grandes: «Padre Eterno, te ofrezco el Cuerpo y la Sangre, el Alma y la Divinidad de tu amadísimo Hijo, nuestro Señor Jesucristo, como propiciación de nuestros pecados y los del mundo entero». En las pequeñas: «Por su dolorosa Pasión, ten misericordia de nosotros y del mundo entero». Al final, tres veces: «Santo Dios, Santo Fuerte, Santo Inmortal, ten piedad de nosotros y del mundo entero». Jesús, en vos confío. Amén.',
        mas: [
            'Santa Faustina (1905-1938) recibió estos mensajes en Polonia y los escribió en su Diario, «La Divina Misericordia en mi alma».',
            'San Juan Pablo II la canonizó en el año 2000 y ese mismo año instituyó el Domingo de la Divina Misericordia.',
            'La imagen de Jesús misericordioso muestra dos rayos, uno pálido y uno rojo: el agua y la sangre que brotaron de su costado.',
            'A las tres de la tarde, la «hora de la misericordia», se recuerda la muerte de Jesús en la cruz.'
        ],
        dias: [
            ['Toda la humanidad', 'Jesús pide que le presentemos a toda la humanidad, especialmente a los pecadores.', 'Jesús, abrazá con tu misericordia a todos los hombres, especialmente a los que están lejos de vos.'],
            ['Sacerdotes y consagrados', 'Por medio de ellos, la misericordia de Dios llega a la humanidad.', 'Por los sacerdotes, las religiosas y los religiosos: que sean signos vivos de tu misericordia.'],
            ['Los fieles', 'Las almas que rezan y permanecen fieles consuelan el Corazón de Jesús.', 'Por todos los que rezan y sirven en la Iglesia: que perseveren en la fe.'],
            ['Los que no conocen a Dios', 'Jesús también piensa en quienes todavía no lo conocen.', 'Por los que no creen o no conocen a Dios: que descubran la luz de tu amor.'],
            ['Los hermanos separados', 'Jesús rezó para que todos sean uno.', 'Por los cristianos de otras Iglesias y comunidades: que caminemos hacia la unidad.'],
            ['Los humildes y los niños', 'Jesús se alegra en los corazones sencillos y mansos.', 'Por los niños y los humildes: protegelos y danos un corazón como el de ellos.'],
            ['Los que difunden su misericordia', 'Jesús pide personas que anuncien y vivan su misericordia.', 'Que seamos misericordiosos como el Padre, en palabras y en obras.'],
            ['Las almas del purgatorio', 'La misericordia de Dios alcanza también a los que ya partieron.', 'Por nuestros difuntos: que lleguen pronto a la casa del Padre.'],
            ['Los tibios', 'Jesús sufre por los que viven la fe sin amor ni entusiasmo.', 'Por los que se cansaron de creer: encendé de nuevo su corazón.']
        ]
    },
    {
        id: 'lujan', nombre: 'Novena a la Virgen de Luján', fiesta: 'Nuestra Señora de Luján, patrona de la Argentina', fecha: [5, 8], inicio: [4, 29], icono: 'fa-crown',
        intro: 'En 1630, una carreta que llevaba una pequeña imagen de la Inmaculada Concepción se detuvo junto al río Luján y los bueyes no pudieron moverla: allí quiso quedarse la Virgen. Hoy es la patrona de la Argentina. Esta novena se reza del 29 de abril al 7 de mayo, antes de su fiesta del 8 de mayo.',
        apertura: 'En el nombre del Padre, y del Hijo, y del Espíritu Santo. Amén. Virgen de Luján, Madre de los argentinos, que quisiste quedarte entre nosotros para acompañar a tu pueblo: miranos con ternura, escuchá nuestras súplicas y llevanos siempre a tu Hijo Jesús. Amén.',
        cierre: 'Rezamos un Padre Nuestro, tres Ave María y un Gloria. Nuestra Señora de Luján, ruega por nosotros y por nuestra Patria. Amén.',
        mas: [
            'La imagen original es de terracota y mide unos 38 centímetros.',
            'En 1930 el Papa Pío XI la declaró patrona de la Argentina, del Uruguay y del Paraguay.',
            'La Basílica de Luján, de estilo neogótico, se comenzó a construir en 1890 y se inauguró en 1935.',
            'Desde 1975, cada primer fin de semana de octubre, miles de jóvenes peregrinan a pie desde Buenos Aires hasta Luján.'
        ],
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
        id: 'espiritu-santo', nombre: 'Novena al Espíritu Santo', fiesta: 'Pentecostés', fecha: 'pascua+49', inicio: 'pascua+40', icono: 'fa-dove',
        intro: 'Es la primera novena de la historia: los Apóstoles, reunidos con María, rezaron durante nueve días entre la Ascensión de Jesús y la venida del Espíritu Santo (Hechos 1,14). Se reza desde el viernes siguiente a la Ascensión hasta el sábado anterior a Pentecostés, pidiendo cada día uno de los dones del Espíritu Santo.',
        apertura: 'En el nombre del Padre, y del Hijo, y del Espíritu Santo. Amén. Ven, Espíritu Santo, llená los corazones de tus fieles y encendé en ellos el fuego de tu amor. Enviá tu Espíritu y todo será creado, y renovarás la faz de la tierra. Amén.',
        cierre: 'Rezamos un Padre Nuestro, un Ave María y siete veces el Gloria, uno por cada don del Espíritu Santo. Ven, Espíritu Santo. Amén.',
        mas: [
            'Los siete dones del Espíritu Santo se enumeran a partir del profeta Isaías (11,2).',
            'Los frutos del Espíritu se notan en la vida del cristiano: amor, alegría, paz, paciencia, bondad y otros (Gálatas 5,22-23).',
            'El himno «Veni, Creator Spiritus» («Ven, Espíritu Creador») se canta en la Iglesia desde el siglo IX.',
            'Es una novena ideal para quienes se preparan para la Confirmación y para sus padrinos.'
        ],
        dias: [
            ['La promesa de Jesús', '«Recibirán la fuerza del Espíritu Santo que descenderá sobre ustedes» (Hechos 1,8).', 'Espíritu Santo, vení a nuestra vida y renovala.'],
            ['El don de sabiduría', 'Nos hace gustar las cosas de Dios y ver la vida con sus ojos.', 'Danos sabiduría para elegir lo que nos acerca a Dios.'],
            ['El don de entendimiento', 'Nos ayuda a comprender la Palabra de Dios y los misterios de la fe.', 'Abrí nuestra mente y nuestro corazón para entender tu Palabra.'],
            ['El don de consejo', 'Nos ilumina para decidir bien, sobre todo en las situaciones difíciles.', 'Por los que tienen que tomar decisiones importantes: guialos.'],
            ['El don de fortaleza', 'Nos da valor para hacer el bien y para resistir el mal.', 'Por los que atraviesan pruebas: dales fuerza y perseverancia.'],
            ['El don de ciencia', 'Nos enseña a valorar las cosas creadas según el plan de Dios.', 'Ayudanos a usar bien los bienes de la tierra y a cuidar la casa común.'],
            ['El don de piedad', 'Nos hace sentir hijos de Dios y hermanos de todos.', 'Que recemos con confianza de hijos y tratemos a todos como hermanos.'],
            ['El don de temor de Dios', 'No es miedo: es el respeto amoroso de quien no quiere alejarse de Dios.', 'Danos un corazón que no quiera ofender a quien tanto nos ama.'],
            ['Con María en el Cenáculo', 'María esperó al Espíritu Santo junto a la Iglesia naciente.', 'Por la Iglesia: que el Espíritu la llene de alegría y de fuego misionero.']
        ]
    },
    {
        id: 'sagrado-corazon', nombre: 'Novena al Sagrado Corazón de Jesús', fiesta: 'Solemnidad del Sagrado Corazón de Jesús', fecha: 'pascua+68', inicio: 'pascua+59', icono: 'fa-heart-pulse',
        intro: 'El Corazón de Jesús es el símbolo de su amor infinito por cada persona. Esta devoción se difundió a partir de las apariciones de Jesús a Santa Margarita María Alacoque en Francia (1673-1675). La novena se reza en los nueve días anteriores a la solemnidad, que se celebra el viernes siguiente al domingo de Corpus Christi. Junio es el mes del Sagrado Corazón.',
        apertura: 'En el nombre del Padre, y del Hijo, y del Espíritu Santo. Amén. Sagrado Corazón de Jesús, que tanto amaste a los hombres: te consagramos nuestra vida y nuestra familia. Hacé nuestro corazón semejante al tuyo, manso y humilde. Sagrado Corazón de Jesús, en vos confío. Amén.',
        cierre: 'Rezamos un Padre Nuestro, un Ave María y un Gloria. Sagrado Corazón de Jesús, que nuestro hogar sea tu hogar. Amén.',
        mas: [
            'El Papa Pío IX extendió la fiesta a toda la Iglesia en 1856.',
            'Una práctica tradicional es la de los «primeros viernes»: confesarse y comulgar el primer viernes de nueve meses seguidos.',
            'Muchas familias entronizan una imagen del Sagrado Corazón en su casa, como signo de consagración.',
            'En 2024 el Papa Francisco le dedicó la encíclica «Dilexit nos» («Nos amó»).'
        ],
        dias: [
            ['Un corazón que ama', '«Aprendan de mí, que soy paciente y humilde de corazón» (Mateo 11,29).', 'Jesús, enseñanos a amar como vos.'],
            ['El corazón traspasado', 'De su costado abierto en la cruz brotaron sangre y agua (Juan 19,34).', 'Por los que tienen heridas en el cuerpo o en el alma: que encuentren consuelo en tu Corazón.'],
            ['El Buen Pastor', 'Jesús deja las noventa y nueve ovejas para buscar a la que se perdió.', 'Por los que se alejaron de la fe: que vuelvan a casa.'],
            ['La compasión', 'Jesús se conmovía ante el dolor de la gente.', 'Danos un corazón compasivo con los pobres y los enfermos.'],
            ['La Eucaristía', 'En la Eucaristía, el Corazón de Jesús late entre nosotros.', 'Que valoremos la Misa y la Comunión como el regalo más grande.'],
            ['La reparación', 'Jesús se quejó ante Santa Margarita María de la indiferencia de muchos ante su amor.', 'Te ofrecemos nuestro amor para reparar la indiferencia y las ofensas.'],
            ['Las familias', 'Jesús prometió bendecir los hogares donde se honre su Corazón.', 'Por nuestras familias: que vivan en paz y en unidad.'],
            ['Los sacerdotes', 'El día del Sagrado Corazón es también la Jornada de Oración por la Santificación de los Sacerdotes.', 'Por los sacerdotes: que tengan un corazón de pastor, como el de Jesús.'],
            ['La confianza', 'Su Corazón es el refugio seguro en los momentos difíciles.', 'Que en cada prueba repitamos con fe: Sagrado Corazón de Jesús, en vos confío.']
        ]
    },
    {
        id: 'san-cayetano', nombre: 'Novena a San Cayetano', fiesta: 'San Cayetano, patrono del pan y del trabajo', fecha: [8, 7], inicio: [7, 29], icono: 'fa-wheat-awn',
        intro: 'San Cayetano (1480-1547) fue un sacerdote italiano que dedicó su vida a los pobres y a los enfermos, y fundó la orden de los Teatinos. En la Argentina es el patrono del pan y del trabajo: cada 7 de agosto miles de personas peregrinan a su santuario de Liniers y a templos de todo el país para pedir y agradecer el trabajo. Esta novena se reza del 29 de julio al 6 de agosto.',
        apertura: 'En el nombre del Padre, y del Hijo, y del Espíritu Santo. Amén. San Cayetano, que confiaste siempre en la Providencia de Dios y compartiste tus bienes con los pobres: te pedimos por el pan de cada día y por un trabajo digno para todos. Intercedé por nosotros ante el Señor. Amén.',
        cierre: 'Rezamos un Padre Nuestro, un Ave María y un Gloria. San Cayetano, patrono del pan y del trabajo, ruega por nosotros. Amén.',
        mas: [
            'Nació en Vicenza (Italia) en 1480, murió en Nápoles en 1547 y fue canonizado en 1671.',
            'Se lo representa con el Niño Jesús en brazos y una espiga de trigo.',
            'El santuario de San Cayetano en Liniers (Buenos Aires) es uno de los más visitados del país.',
            'Es tradición llevarse una espiga o un pancito bendecido para tener en casa durante todo el año.'
        ],
        dias: [
            ['Confianza en la Providencia', 'Cayetano vivió convencido de que Dios no abandona a quien confía en Él.', 'Señor, que confiemos en tu cuidado de Padre.'],
            ['El pan de cada día', 'Jesús nos enseñó a pedir: «Danos hoy nuestro pan de cada día».', 'Que a ninguna mesa le falte el pan.'],
            ['Un trabajo digno', 'El trabajo nos da dignidad y nos permite sostener a la familia.', 'Por los que no tienen trabajo o tienen un trabajo precario.'],
            ['Los pobres', 'Cayetano renunció a sus riquezas para servir a los más necesitados.', 'Danos un corazón generoso para compartir lo que tenemos.'],
            ['Los enfermos', 'Fundó hospitales y cuidó a enfermos que nadie quería atender.', 'Por los enfermos y por quienes los cuidan.'],
            ['Los jóvenes', 'Muchos jóvenes buscan su primer trabajo y un lugar en el mundo.', 'Por los jóvenes: que encuentren trabajo y un futuro con esperanza.'],
            ['Las familias', 'El trabajo es para la familia, y no la familia para el trabajo.', 'Por las familias que pasan necesidad: que no pierdan la esperanza.'],
            ['Agradecer', 'Muchos peregrinan cada año para agradecer el trabajo que recibieron.', 'Gracias, Señor, por el trabajo que tenemos y por quienes nos ayudan.'],
            ['Compartir', 'La espiga nos recuerda que el pan alcanza cuando se comparte.', 'Que seamos solidarios con quien no tiene, como nos enseñó Jesús.']
        ]
    },
    {
        id: 'inmaculada', nombre: 'Novena a la Inmaculada Concepción', fiesta: 'Inmaculada Concepción de María', fecha: [12, 8], inicio: [11, 29], icono: 'fa-moon',
        intro: 'La Iglesia cree que María fue preservada de todo pecado desde el primer instante de su existencia, por los méritos de Jesús, para ser la Madre del Salvador. El Papa Pío IX proclamó este dogma en 1854. Esta novena se reza del 29 de noviembre al 7 de diciembre y, en la Argentina, corona el Mes de María.',
        apertura: 'En el nombre del Padre, y del Hijo, y del Espíritu Santo. Amén. Virgen María Inmaculada, toda hermosa y llena de gracia: Dios te preparó como una casa limpia para su Hijo. Ayudanos a tener un corazón puro y a decirle siempre que sí a Dios. Amén.',
        cierre: 'Rezamos un Padre Nuestro, tres Ave María y un Gloria. Oh María, sin pecado concebida, ruega por nosotros que recurrimos a vos. Amén.',
        mas: [
            'Pío IX proclamó el dogma con la bula «Ineffabilis Deus» el 8 de diciembre de 1854.',
            'Cuatro años después, en Lourdes, la Virgen se presentó a Santa Bernardita diciendo: «Yo soy la Inmaculada Concepción».',
            'La imagen de la Virgen de Luján representa también a la Inmaculada.',
            'En la Argentina, por tradición, el 8 de diciembre se arman el pesebre y el árbol de Navidad.'
        ],
        dias: [
            ['La promesa', 'Después del primer pecado, Dios anunció que una mujer y su descendencia vencerían a la serpiente (Génesis 3,15).', 'Que confiemos en que el bien siempre vence al mal.'],
            ['Llena de gracia', 'El ángel la saludó: «¡Alégrate, llena de gracia!» (Lucas 1,28).', 'Llenanos de tu gracia, Señor, y alejanos del pecado.'],
            ['El sí de María', '«Yo soy la servidora del Señor, que se haga en mí según tu Palabra» (Lucas 1,38).', 'Que aprendamos a aceptar la voluntad de Dios con confianza.'],
            ['Un corazón puro', '«Felices los que tienen el corazón puro, porque verán a Dios» (Mateo 5,8).', 'Por los niños y los jóvenes: que crezcan con un corazón limpio.'],
            ['Madre de la Iglesia', 'Al pie de la cruz, Jesús nos la dio como Madre (Juan 19,27).', 'Por la Iglesia y por nuestra Capilla.'],
            ['Lourdes', 'En 1858 la Virgen se apareció a una joven pobre y enferma de asma, Bernardita.', 'Por los enfermos que buscan consuelo en María.'],
            ['La Medalla Milagrosa', 'En 1830 la Virgen pidió a Santa Catalina Labouré difundir una medalla con la oración «Oh María, sin pecado concebida».', 'Por los que necesitan un milagro en su vida.'],
            ['Preparando la Navidad', 'La Inmaculada, en pleno Adviento, nos enseña a esperar a Jesús.', 'Que preparemos el corazón para recibir a Jesús en Navidad.'],
            ['Toda hermosa', 'En María vemos lo que Dios quiere hacer con cada uno de nosotros.', 'Madre, ayudanos a ser santos e irreprochables en el amor.']
        ]
    },
    {
        id: 'navidad', nombre: 'Novena de Navidad', fiesta: 'Navidad, el nacimiento de Jesús', fecha: [12, 25], inicio: [12, 16], icono: 'fa-star',
        intro: 'Del 16 al 24 de diciembre preparamos el corazón para recibir a Jesús. Es una hermosa costumbre rezarla en familia frente al pesebre, cada noche, encendiendo una vela.',
        apertura: 'En el nombre del Padre, y del Hijo, y del Espíritu Santo. Amén. Dios de amor, que enviaste a tu Hijo para hacerse uno de nosotros: preparanos para recibirlo con fe y alegría. Que nuestra casa sea como el pesebre de Belén, pobre pero lleno de amor. Amén.',
        cierre: 'Rezamos un Padre Nuestro, un Ave María y un Gloria. Cantamos: «Ven, ven, Señor, no tardes». Amén.',
        mas: [
            'Es una tradición muy viva en Latinoamérica; en Colombia y Ecuador se la llama «Novena de Aguinaldos».',
            'Coincide con las ferias mayores de Adviento (17 al 24 de diciembre), cuando la liturgia canta las antífonas «O».',
            'Es lindo rezarla frente al pesebre, encendiendo una vela cada noche y cantando un villancico.',
            'La imagen del Niño se coloca en el pesebre recién en la Nochebuena.'
        ],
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
