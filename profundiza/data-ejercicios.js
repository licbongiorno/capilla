// data-ejercicios.js — "Caminos de Interioridad: 21 Maestros y Ejercicios Espirituales"
// Cada maestro tiene: id, nombre, epoca, obras, enfoques (claves de ENFOQUES_EJERCICIOS),
// idea (idea central), pasos (dinámica práctica), cita (opcional, solo frases de fuente reconocida),
// texto (lectura bíblica sugerida), consigna (para el modo de práctica guiada), claves (búsqueda)
// y respira (opcional: frases para acompañar inhalación / exhalación en la respiración guiada).

const ENFOQUES_EJERCICIOS = {
    imaginacion: { nombre: "Imaginación y discernimiento", icono: "fa-eye" },
    silencio:    { nombre: "Silencio y contemplación",     icono: "fa-dove" },
    examen:      { nombre: "Examen y hábitos",             icono: "fa-list-check" },
    cotidiana:   { nombre: "Vida cotidiana y servicio",    icono: "fa-hands-holding" }
};

const MAESTROS_EJERCICIOS = [
    {
        id: "ignacio",
        nombre: "San Ignacio de Loyola",
        epoca: "1491 – 1556 · Fundador de la Compañía de Jesús",
        obras: "Ejercicios Espirituales",
        enfoques: ["imaginacion", "examen"],
        idea: "Buscar y hallar la voluntad de Dios en todas las cosas. Por medio de la contemplación imaginativa del Evangelio y del discernimiento de los movimientos interiores (consolación y desolación), la persona ordena su vida para amar y servir más.",
        pasos: [
            "Oración preparatoria: pedí que todas tus intenciones y acciones se ordenen al servicio de Dios.",
            "Composición de lugar: imaginá con detalle la escena del Evangelio — el paisaje, la luz, los sonidos.",
            "Pedí la gracia que deseás (por ejemplo: conocer más a Jesús para amarlo y seguirlo).",
            "Contemplá: mirá a las personas, escuchá lo que dicen, observá lo que hacen. Dejate tocar.",
            "Coloquio: hablá con Jesús como un amigo habla con otro amigo.",
            "Examen breve: ¿qué sentí? ¿Hubo consolación (paz, alegría) o desolación (inquietud, tristeza)?"
        ],
        texto: "Marcos 1,16-20 — Jesús llama a los primeros discípulos",
        consigna: "Leé Marcos 1,16-20. Cerrá los ojos y entrá en la escena: la orilla, las redes, el ruido del agua. Jesús pasa, se detiene y te mira. ¿Qué te dice? ¿Qué le respondés?",
        claves: ["discernimiento", "consolación", "desolación", "examen", "composición de lugar", "magis", "coloquio", "jesuitas", "contemplación ignaciana"]
    },
    {
        id: "sales",
        nombre: "San Francisco de Sales",
        epoca: "1567 – 1622 · Obispo de Ginebra, Doctor de la Iglesia",
        obras: "Introducción a la vida devota (Filotea) · Tratado del amor de Dios",
        enfoques: ["cotidiana"],
        idea: "La devoción no es solo para monjes: es posible —y necesaria— en todo estado de vida. La santidad se teje en lo cotidiano, con dulzura, paciencia y mansedumbre, también con uno mismo.",
        pasos: [
            "Ponete en presencia de Dios: Él está en todas partes y especialmente en tu corazón.",
            "Invocá su ayuda con humildad.",
            "Considerá brevemente un punto (un pasaje, una virtud, un beneficio recibido).",
            "Dejá que nazcan afectos y una resolución concreta, pequeña y realizable.",
            "Armá tu «ramillete espiritual»: una frase o idea para llevar durante el día.",
            "Volvé a ella con breves elevaciones del corazón mientras trabajás."
        ],
        texto: "Mateo 11,28-30 — «Aprendan de mí, que soy paciente y humilde de corazón»",
        consigna: "Leé Mateo 11,28-30 y elegí una frase para tu «ramillete espiritual». Repetila despacio. Hoy, en medio de tus tareas, volvé a ella al menos tres veces.",
        claves: ["Filotea", "devoción", "dulzura", "ramillete espiritual", "laicos", "mansedumbre", "salesianos", "paciencia"]
    },
    {
        id: "teresa",
        nombre: "Santa Teresa de Jesús",
        epoca: "1515 – 1582 · Reformadora del Carmelo, Doctora de la Iglesia",
        obras: "Libro de la Vida · Camino de perfección · Las Moradas (Castillo interior)",
        enfoques: ["silencio"],
        idea: "La oración es una relación de amistad con Cristo. El alma es un castillo con muchas moradas, y en el centro habita Dios. Se entra por la puerta de la oración y el recogimiento.",
        cita: "«No es otra cosa oración mental, a mi parecer, sino tratar de amistad, estando muchas veces tratando a solas con quien sabemos nos ama». (Libro de la Vida 8,5)",
        pasos: [
            "Recogimiento: cerrá suavemente los sentidos y entrá en tu interior, donde Dios habita.",
            "Representá a Cristo junto a vos. «Mirad que os mira»: no hace falta pensar mucho, sino mirarlo.",
            "Rezá muy despacio una oración vocal, como el Padrenuestro, saboreando cada palabra.",
            "Hablale con sencillez, como a un amigo, de lo que vivís hoy.",
            "Renová tu «determinada determinación» de perseverar, aunque haya sequedad."
        ],
        texto: "Juan 15,9-15 — «Ya no los llamo servidores, sino amigos»",
        consigna: "Rezá un Padrenuestro muy despacio, sabiendo que Jesús está a tu lado y te mira con amor. Si una palabra te detiene, quedate en ella todo el tiempo que necesites.",
        claves: ["castillo interior", "moradas", "recogimiento", "amistad", "oración mental", "Carmelo", "carmelitas", "Ávila", "Padrenuestro"]
    },
    {
        id: "juancruz",
        nombre: "San Juan de la Cruz",
        epoca: "1542 – 1591 · Carmelita descalzo, Doctor de la Iglesia",
        obras: "Subida del Monte Carmelo · Noche oscura · Cántico espiritual · Llama de amor viva",
        enfoques: ["silencio"],
        idea: "Para unirse a Dios, el alma atraviesa una «noche» que la purifica de apegos. En la contemplación se deja el mucho razonar y se permanece en una atención amorosa y sencilla a Dios, en fe desnuda.",
        cita: "«A la tarde te examinarán en el amor». (Dichos de luz y amor, 59)",
        pasos: [
            "Reconocé un apego que hoy ocupa tu corazón y ofrecéselo a Dios.",
            "Aquietate: dejá de lado imágenes y razonamientos, sin violencia.",
            "Permanecé en una atención amorosa, simple y tranquila hacia Dios.",
            "Si aparece sequedad u oscuridad, no te inquietes: es también camino.",
            "Terminá con un acto de fe y de amor, breve y confiado."
        ],
        texto: "Salmo 63(62),2-9 — «Mi alma tiene sed de ti»",
        consigna: "Quedate en silencio, sin pensar mucho. Solo una mirada amorosa y simple hacia Dios, como quien contempla el cielo de noche. Si te distraés, volvé con suavidad.",
        claves: ["noche oscura", "nada", "desapego", "contemplación", "cántico", "unión", "Carmelo", "fe", "mística"]
    },
    {
        id: "desierto",
        nombre: "Padres del Desierto / Hesicasmo",
        epoca: "Siglos IV en adelante · Monjes de Egipto, Siria y Palestina; tradición oriental",
        obras: "Apotegmas de los Padres del Desierto · Filocalia · Relatos de un peregrino ruso",
        enfoques: ["silencio"],
        idea: "La hesychía es la quietud del corazón. Los antiguos monjes buscaban «orar sin cesar» (1 Tes 5,17) con una invocación breve del Nombre de Jesús, unida al ritmo sereno de la respiración, y con vigilancia sobre los pensamientos.",
        pasos: [
            "Sentate en quietud, con la espalda erguida y el cuerpo relajado.",
            "Dejá que la respiración se haga lenta y tranquila.",
            "Al inhalar: «Señor Jesucristo, Hijo de Dios». Al exhalar: «ten piedad de mí, pecador».",
            "Cuando lleguen pensamientos, no los combatas ni los sigas: volvé a la invocación.",
            "Vigilancia (nepsis): custodiá el corazón con humildad durante el día."
        ],
        texto: "Lucas 18,9-14 — La oración del publicano",
        respira: ["Señor Jesucristo, Hijo de Dios", "ten piedad de mí, pecador"],
        consigna: "Acompañá la respiración con la oración de Jesús. Inhalá: «Señor Jesucristo, Hijo de Dios». Exhalá: «ten piedad de mí, pecador». Sin apuro, una y otra vez.",
        claves: ["hesicasmo", "oración de Jesús", "Filocalia", "quietud", "corazón", "apotegmas", "nepsis", "peregrino ruso", "monjes", "respiración", "oriente"]
    },
    {
        id: "guigo",
        nombre: "Guigo II el Cartujo · Lectio Divina",
        epoca: "Siglo XII · Prior de la Gran Cartuja",
        obras: "Scala claustralium (La escala de los monjes)",
        enfoques: ["silencio", "imaginacion"],
        idea: "La Palabra de Dios se recibe en cuatro peldaños: la lectura busca, la meditación encuentra, la oración pide y la contemplación saborea. Es el camino de la Lectio Divina que la Iglesia sigue proponiendo a todos.",
        pasos: [
            "Lectio: leé despacio el texto bíblico, más de una vez, en voz baja.",
            "Meditatio: «rumiá» la palabra o frase que te tocó. ¿Qué me dice a mí, hoy?",
            "Oratio: respondé a Dios con tus propias palabras: gratitud, pedido, perdón.",
            "Contemplatio: descansá en su presencia, sin palabras.",
            "Actio: elegí un gesto concreto para vivir lo que recibiste."
        ],
        texto: "Salmo 23(22) — «El Señor es mi pastor, nada me puede faltar»",
        consigna: "Leé despacio el Salmo 23(22). Quedate con la palabra o la frase que más te toque, repetila en tu interior y dejá que se convierta en oración.",
        claves: ["lectio divina", "cartujo", "escala", "Palabra", "Biblia", "rumiar", "meditación", "lectura orante", "monjes"]
    },
    {
        id: "cisneros",
        nombre: "García Jiménez de Cisneros",
        epoca: "1455 – 1510 · Abad benedictino de Montserrat",
        obras: "Ejercitatorio de la vida espiritual (1500)",
        enfoques: ["examen"],
        idea: "Un método ordenado de oración diaria, con horario fijo y materias distribuidas por los días de la semana, que recorre las tres vías: purgativa (purificación), iluminativa (luz) y unitiva (amor). Su obra influyó en los Ejercicios de San Ignacio.",
        pasos: [
            "Fijá un horario y un lugar para tu oración, y respetalos.",
            "Elegí la vía que corresponde a tu momento: purgativa, iluminativa o unitiva.",
            "Meditá la materia del día (los pecados, los beneficios de Dios, la vida de Cristo…).",
            "Dejá que surjan afectos: dolor, gratitud, amor.",
            "Cerrá con un breve examen y un propósito para el día."
        ],
        texto: "Salmo 51(50),3-14 — «Crea en mí, Dios mío, un corazón puro»",
        consigna: "Elegí un horario fijo para tu oración de esta semana. Hoy, por la vía purgativa: reconocé con humildad una falta concreta, pedí perdón y agradecé la misericordia de Dios.",
        claves: ["ejercitatorio", "Montserrat", "vías", "purgativa", "iluminativa", "unitiva", "método", "benedictino", "horario"]
    },
    {
        id: "kempis",
        nombre: "Tomás de Kempis",
        epoca: "c. 1380 – 1471 · Canónigo regular, Devotio moderna",
        obras: "La imitación de Cristo",
        enfoques: ["examen", "cotidiana"],
        idea: "Seguir a Cristo con humildad e interioridad, soltando las vanidades y el deseo de aparentar. Es un libro para leer de a poco, una frase por vez, y dejar que transforme las actitudes de cada día.",
        pasos: [
            "Leé un capítulo breve (o unos pocos versículos del Evangelio).",
            "Detenete en la frase que más te interpele.",
            "Examinate: ¿dónde busco aprobación, reconocimiento o comodidad?",
            "Elegí un acto concreto de humildad o de silencio para hoy.",
            "Terminá pidiendo a Jesús parecerte un poco más a Él."
        ],
        texto: "Juan 13,12-17 — «Les he dado ejemplo»",
        consigna: "Leé Juan 13,12-17 y preguntate en silencio: ¿qué haría Jesús en mi lugar hoy, en mi casa, en mi trabajo, con las personas que me cuestan?",
        claves: ["imitación de Cristo", "devotio moderna", "humildad", "interioridad", "seguimiento", "vanidad"]
    },
    {
        id: "alcantara",
        nombre: "San Pedro de Alcántara",
        epoca: "1499 – 1562 · Franciscano, consejero de Santa Teresa",
        obras: "Tratado de la oración y meditación",
        enfoques: ["imaginacion", "examen"],
        idea: "Un camino de oración mental sencillo y completo, en seis partes, centrado en la meditación de la Pasión y de los beneficios de Dios, para que cualquier persona pueda orar con orden y fruto.",
        pasos: [
            "Preparación: recogé el corazón y ponete en presencia de Dios.",
            "Lección: leé el pasaje o la materia de la meditación.",
            "Meditación: considerá con calma lo leído, sobre todo el amor de Cristo en su Pasión.",
            "Hacimiento de gracias: agradecé los beneficios recibidos.",
            "Ofrecimiento: ofrecé tu vida, tu día y tus trabajos.",
            "Petición: pedí por vos, por la Iglesia y por el mundo."
        ],
        texto: "Mateo 26,36-46 — Jesús en Getsemaní",
        consigna: "Meditá a Jesús en Getsemaní (Mt 26,36-46): su angustia y su confianza. Después agradecé, ofrecé tu día y pedí una gracia concreta.",
        claves: ["franciscano", "pasión", "meditación", "penitencia", "método", "seis partes", "Getsemaní", "oración mental"]
    },
    {
        id: "buenaventura",
        nombre: "San Buenaventura",
        epoca: "1217/1221 – 1274 · Franciscano, Doctor Seráfico",
        obras: "Itinerario de la mente hacia Dios · El árbol de la vida",
        enfoques: ["imaginacion", "silencio"],
        idea: "El alma sube hacia Dios como por una escalera: primero contemplándolo en las huellas de la creación, luego en su propia interioridad, imagen de la Trinidad, y finalmente por encima de sí, pasando por Cristo crucificado hasta la paz.",
        pasos: [
            "Mirá la creación: todo lo bello es huella (vestigio) del Creador.",
            "Entrá en tu interior: memoria, inteligencia y voluntad son imagen de Dios.",
            "Elevate a Dios como Ser y como Bien que se comunica.",
            "Pasá por Cristo crucificado, puerta y camino.",
            "Descansá en silencio y en paz."
        ],
        texto: "Salmo 19(18),2-7 — «El cielo proclama la gloria de Dios»",
        consigna: "Mirá algo de la creación: una planta, el cielo, la luz en una pared. Preguntate: ¿qué me dice esto de su Creador? Luego cerrá los ojos y dale gracias.",
        claves: ["franciscano", "itinerario", "creación", "vestigios", "Seráfico", "belleza", "Trinidad", "escalera", "naturaleza"]
    },
    {
        id: "nube",
        nombre: "La Nube del No-Saber",
        epoca: "Siglo XIV · Autor anónimo inglés",
        obras: "La Nube del No-Saber (The Cloud of Unknowing)",
        enfoques: ["silencio"],
        idea: "A Dios no se lo abarca con el pensamiento, pero sí se lo alcanza con el amor. Entre el alma y Dios hay una «nube del no-saber»; debajo, se deja todo lo demás en una «nube del olvido». Una palabra breve sostiene el deseo del corazón.",
        pasos: [
            "Elegí una palabra breve y sencilla: «Dios» o «Amor».",
            "Fijala suavemente en el corazón, sin analizarla.",
            "Cuando aparezca un pensamiento, cubrilo con la «nube del olvido» volviendo a tu palabra.",
            "Dirigí hacia Dios un «dardo de amor» ardiente y silencioso.",
            "Descansá, sin buscar sentir nada especial."
        ],
        texto: "1 Reyes 19,11-13 — Dios en la brisa suave",
        respira: ["Dios…", "Amor…"],
        consigna: "Elegí una sola palabra breve, como «Dios» o «Amor». Sostenela con suavidad en tu interior; cada vez que te distraigas, volvé a ella sin reproches.",
        claves: ["anónimo", "apofática", "oración centrante", "palabra", "amor", "místico inglés", "nube", "olvido", "silencio"]
    },
    {
        id: "gertrudis",
        nombre: "Santa Gertrudis la Grande",
        epoca: "1256 – c. 1302 · Monja del monasterio de Helfta",
        obras: "El Heraldo del amor divino · Ejercicios espirituales",
        enfoques: ["imaginacion", "silencio"],
        idea: "Una espiritualidad litúrgica y afectiva, centrada en el Corazón de Jesús. Sus propios Ejercicios invitan a renovar la gracia del bautismo y la consagración a Dios, con imágenes llenas de ternura y alabanza.",
        pasos: [
            "Partí de un texto de la liturgia o de la misa del día.",
            "Recordá y renová la gracia de tu bautismo.",
            "Imaginá que descansás tu cabeza en el Corazón de Cristo, como el discípulo amado.",
            "Ofrecé alabanza y acción de gracias.",
            "Uní tu corazón al de Jesús para vivir el día con Él."
        ],
        texto: "Juan 13,23-25 — El discípulo amado reclinado sobre el pecho de Jesús",
        consigna: "Recordá tu bautismo: imaginá el agua y la luz, y renová tu «sí» a Dios. Después descansá tu corazón en el de Jesús, sin palabras.",
        claves: ["Helfta", "Sagrado Corazón", "liturgia", "benedictina", "mística", "bautismo", "alabanza", "ternura"]
    },
    {
        id: "ligorio",
        nombre: "San Alfonso María de Ligorio",
        epoca: "1696 – 1787 · Fundador de los Redentoristas, Doctor de la Iglesia",
        obras: "Visitas al Santísimo Sacramento · Del gran medio de la oración · Las glorias de María",
        enfoques: ["examen", "cotidiana"],
        idea: "La oración es el gran medio de la salvación y está al alcance de todos. Propone una conversación familiar y confiada con Dios, visitas breves al Santísimo y la comunión espiritual como hábitos sencillos para cada día.",
        pasos: [
            "Hacé una visita breve al Santísimo (o recogete donde estés).",
            "Considerá el amor de Dios que se queda con nosotros en la Eucaristía.",
            "Hablale con confianza: contale tus alegrías y preocupaciones.",
            "Hacé una comunión espiritual.",
            "Encomendate a María, Madre de misericordia."
        ],
        cita: "«Creo, Jesús mío, que estás realmente en el Santísimo Sacramento. Te amo sobre todas las cosas y deseo recibirte en mi alma. Pero como ahora no puedo recibirte sacramentalmente, ven al menos espiritualmente a mi corazón». (Comunión espiritual)",
        texto: "Juan 6,35-40 — «Yo soy el pan de vida»",
        consigna: "Hacé una comunión espiritual con las palabras de San Alfonso o con las tuyas. Después contale a Jesús, con confianza, algo de tu día como a un amigo cercano.",
        claves: ["redentoristas", "visita al Santísimo", "comunión espiritual", "María", "oración", "confianza", "Eucaristía"]
    },
    {
        id: "climaco",
        nombre: "San Juan Clímaco",
        epoca: "c. 579 – 649 · Abad del monte Sinaí",
        obras: "La Escala espiritual (Escala del Paraíso)",
        enfoques: ["examen", "silencio"],
        idea: "La vida espiritual es un ascenso gradual por treinta peldaños, desde la renuncia hasta la caridad, la virtud más alta. Cada día se sube un escalón: con discernimiento, compunción del corazón y memoria constante de Jesús.",
        pasos: [
            "Reconocé en qué peldaño estás: un vicio a dejar, una virtud a cultivar.",
            "Pedí discernimiento para no exigirte de más ni de menos.",
            "Dejá que el corazón se ablande (compunción): mirá tu fragilidad con la misericordia de Dios.",
            "Uní el recuerdo de Jesús a tu respiración.",
            "Proponete subir un solo peldaño hoy."
        ],
        texto: "Génesis 28,10-17 — La escalera de Jacob",
        consigna: "Elegí un solo «peldaño» para hoy: un vicio pequeño que querés dejar o una virtud que querés ejercitar. Pedí ayuda y uní el nombre de Jesús a tu respiración.",
        claves: ["escala", "Sinaí", "30 peldaños", "compunción", "monacato", "virtudes", "vicios", "caridad", "oriente"]
    },
    {
        id: "scupoli",
        nombre: "Lorenzo Scupoli",
        epoca: "c. 1530 – 1610 · Sacerdote teatino",
        obras: "El combate espiritual (1589)",
        enfoques: ["examen"],
        idea: "La vida cristiana es un combate interior con cuatro armas: desconfiar de uno mismo, confiar plenamente en Dios, ejercitarse con constancia y orar. San Francisco de Sales llevaba este libro siempre consigo.",
        pasos: [
            "Desconfiá de tus solas fuerzas: reconocé tu necesidad de Dios.",
            "Confiá en Dios, que nunca abandona a quien lo busca.",
            "Ejercitá la voluntad en pequeñas batallas concretas.",
            "Orá en el momento de la tentación, con palabras breves.",
            "Si caés, no pierdas la paz: levantate enseguida y volvé a empezar."
        ],
        texto: "Efesios 6,10-18 — La armadura de Dios",
        consigna: "Nombrá una «batalla» concreta de hoy (impaciencia, pereza, crítica). Decí: «Por mí mismo no puedo; con vos, Señor, sí». Elegí un pequeño acto contrario.",
        claves: ["combate espiritual", "teatino", "voluntad", "confianza", "tentación", "paz", "lucha interior"]
    },
    {
        id: "benito",
        nombre: "San Benito de Nursia",
        epoca: "c. 480 – 547 · Padre del monacato occidental, Patrono de Europa",
        obras: "La Regla de San Benito",
        enfoques: ["cotidiana", "silencio"],
        idea: "«Ora et labora»: la vida entera se vuelve oración cuando se vive con escucha, medida y estabilidad. La liturgia de las horas da ritmo al día, el trabajo se ofrece a Dios y cada huésped es recibido como Cristo.",
        cita: "«Escucha, hijo, los preceptos del maestro, e inclina el oído de tu corazón». (Regla, Prólogo 1)",
        pasos: [
            "Escuchá con el oído del corazón: empezá el día con un momento de silencio.",
            "Rezá en horas fijas (por ejemplo, Laudes a la mañana y Vísperas a la tarde).",
            "Hacé tu trabajo con cuidado y ofrecelo a Dios.",
            "Recibí a cada persona como si fuera Cristo.",
            "Buscá la medida justa: ni exceso ni descuido."
        ],
        texto: "Lucas 10,38-42 — Marta y María",
        consigna: "Elegí una tarea sencilla de hoy (lavar, cocinar, estudiar, ordenar) y hacela despacio, con atención y cuidado, ofreciéndola a Dios como una oración.",
        claves: ["regla", "ora et labora", "monacato", "escucha", "liturgia de las horas", "hospitalidad", "estabilidad", "benedictinos", "trabajo"]
    },
    {
        id: "claret",
        nombre: "San Antonio María Claret",
        epoca: "1807 – 1870 · Misionero, arzobispo de Santiago de Cuba, fundador de los Claretianos",
        obras: "Autobiografía · Camino recto y seguro para llegar al cielo",
        enfoques: ["examen", "cotidiana"],
        idea: "El celo misionero nace de una vida interior ordenada: oración diaria, examen particular sobre una virtud por vez y propósitos concretos, revisados con constancia y con gran confianza en el Corazón de María.",
        pasos: [
            "Empezá el día con oración y ofrecimiento.",
            "Elegí una sola virtud para trabajar (examen particular), por ejemplo la mansedumbre.",
            "Escribí un propósito concreto y pequeño.",
            "Revisalo al mediodía y a la noche, con gratitud y sin desánimo.",
            "Hacé un gesto de anuncio: una palabra buena, una invitación, un testimonio."
        ],
        texto: "Lucas 4,16-21 — «El Espíritu del Señor está sobre mí»",
        consigna: "Escribí abajo un propósito concreto y pequeño para hoy. Esta noche volvé a esta página y revisá cómo te fue, sin culpa y con gratitud.",
        claves: ["misionero", "claretianos", "examen particular", "propósitos", "celo apostólico", "Cuba", "Corazón de María", "virtud"]
    },
    {
        id: "vicente",
        nombre: "San Vicente de Paúl",
        epoca: "1581 – 1660 · Fundador de la Congregación de la Misión y, con Santa Luisa de Marillac, de las Hijas de la Caridad",
        obras: "Conferencias y cartas",
        enfoques: ["cotidiana"],
        idea: "A Cristo se lo encuentra en los pobres. La oración desemboca en la caridad concreta, y servir al necesitado es también rezar: si te llaman a servir durante la oración, vas «dejando a Dios por Dios».",
        pasos: [
            "Hacé una oración breve y sencilla: motivos, consideraciones y resoluciones.",
            "Pedí la gracia de ver a Cristo en el rostro del pobre.",
            "Decidí una acción concreta de caridad.",
            "Vivila con humildad, sencillez y mansedumbre.",
            "Al final del día, agradecé a quien serviste: en él te encontraste con Jesús."
        ],
        texto: "Mateo 25,31-40 — «Lo que hicieron al más pequeño, a mí me lo hicieron»",
        consigna: "Pensá en una persona cercana que necesita ayuda. Pedile a Dios mirarla con sus ojos y decidí un gesto concreto de caridad para esta semana.",
        claves: ["caridad", "pobres", "servicio", "Hijas de la Caridad", "vicentinos", "sencillez", "Cáritas", "misión"]
    },
    {
        id: "chantal",
        nombre: "Santa Juana Francisca de Chantal",
        epoca: "1572 – 1641 · Esposa, madre, viuda; cofundadora de la Visitación",
        obras: "Cartas · Fundación de la Orden de la Visitación con San Francisco de Sales",
        enfoques: ["cotidiana", "silencio"],
        idea: "Una oración de simple presencia y abandono: ponerse ante Dios tal como uno está y dejar en sus manos todo, aun el dolor. Su vida de madre y viuda muestra que la santidad atraviesa la familia, el duelo y el trabajo.",
        pasos: [
            "Ponete ante Dios tal como estás, sin maquillar nada.",
            "Entregale tus preocupaciones con una simple mirada de confianza.",
            "Permanecé con Él sin multiplicar palabras.",
            "Aceptá su voluntad en lo cotidiano: familia, trabajo, cansancio.",
            "Volvé a tus tareas con paz y dulzura."
        ],
        texto: "Salmo 131(130) — «Como un niño en brazos de su madre»",
        consigna: "Llevá a Dios una preocupación concreta. Ponela en sus manos y quedate en silencio, simplemente estando con Él, como un niño en brazos de su madre.",
        claves: ["Visitación", "salesas", "abandono", "viuda", "madre", "familia", "entrega", "presencia", "duelo"]
    },
    {
        id: "bernardo",
        nombre: "San Bernardo de Claraval",
        epoca: "1090 – 1153 · Abad cisterciense, Doctor Melifluo",
        obras: "Sermones sobre el Cantar de los Cantares · Sobre el amor de Dios · Homilías marianas",
        enfoques: ["imaginacion", "silencio"],
        idea: "El amor es el camino y la meta. Bernardo describe cuatro grados del amor: amarse a sí por sí, amar a Dios por uno mismo, amar a Dios por Dios y, finalmente, amarse a sí mismo solo por Dios. Con ternura invita a mirar a Cristo y a invocar a María.",
        cita: "«Mira la estrella, invoca a María». (Homilías sobre el «Missus est», II,17)",
        pasos: [
            "Leé despacio un verso del Cantar de los Cantares o de un salmo.",
            "Gustá el amor de Dios: dejá que la Palabra «sepa a miel».",
            "Reconocé en qué grado del amor estás hoy.",
            "En la tormenta, mirá la estrella: invocá a María.",
            "Respondé con amor, aunque sea pequeño."
        ],
        texto: "Cantar de los Cantares 2,8-14 — «Levántate, amada mía, y ven»",
        consigna: "Traé a tu mente lo que hoy te inquieta. En medio de eso, «mirá la estrella, invocá a María»: rezá un Avemaría muy despacio.",
        claves: ["cisterciense", "Cantar de los Cantares", "grados del amor", "María", "melifluo", "Claraval", "estrella", "Avemaría"]
    },
    {
        id: "granada",
        nombre: "Fray Luis de Granada / San Juan Casiano",
        epoca: "Fray Luis: 1504 – 1588, dominico · Casiano: c. 360 – 435, monje",
        obras: "Libro de la oración y meditación · Guía de pecadores · Colaciones e Instituciones (Casiano)",
        enfoques: ["silencio", "imaginacion"],
        idea: "Fray Luis acercó la meditación al pueblo en lengua sencilla, con materias para cada día de la semana y una mirada asombrada ante la creación. Casiano, que llevó a Occidente la sabiduría del desierto, enseñó a orar sin cesar con un solo versículo de los salmos.",
        cita: "«Oh Dios, ven en mi auxilio; Señor, date prisa en socorrerme». (Salmo 70(69),2 — el versículo que Casiano propone en sus Colaciones)",
        pasos: [
            "Preparación: recogete y pedí luz.",
            "Lección: leé la materia del día (la creación, la vida de Cristo, los beneficios de Dios).",
            "Meditación: considerala despacio, con el corazón.",
            "Acción de gracias y ofrecimiento de tu día.",
            "Durante la jornada, repetí el versículo de Casiano en cada necesidad."
        ],
        texto: "Salmo 70(69) — «Oh Dios, ven en mi auxilio»",
        respira: ["Oh Dios, ven en mi auxilio", "Señor, date prisa en socorrerme"],
        consigna: "Repetí despacio, al ritmo de tu respiración: «Oh Dios, ven en mi auxilio; Señor, date prisa en socorrerme». Llevá esta oración con vos durante el día.",
        claves: ["dominico", "meditación", "Colaciones", "monacato", "ven en mi auxilio", "Símbolo de la fe", "creación", "Casiano", "Granada", "jaculatoria"]
    }
];
