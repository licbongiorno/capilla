// data-ejercicios-guia.js — Segunda capa de "Caminos de Interioridad".
// Profundiza cada ficha de data-ejercicios.js y alimenta el recomendador "¿Qué estás buscando?".
// Se carga DESPUÉS de data-ejercicios.js y fusiona sus datos por id.
//
// Campos por maestro:
//   nivel        1 = ideal para empezar · 2 = con algo de camino · 3 = para quienes ya rezan con regularidad
//   paraQuien    "Te ayuda si…"
//   frutos       frutos que suele dar este camino
//   consejos     consejos prácticos y dificultades frecuentes
//   breve        versión de 3 minutos
//   profunda     plan para profundizar durante semanas
//   necesidades  { clave de NECESIDADES_EJERCICIOS: peso 1 a 3 }
//   razones      { clave: por qué este maestro ayuda con esa necesidad }

const NECESIDADES_EJERCICIOS = {
    paz:          { nombre: "Encontrar paz en la ansiedad",          icono: "fa-water" },
    decision:     { nombre: "Discernir una decisión",                icono: "fa-signs-post" },
    empezar:      { nombre: "Aprender a orar desde cero",            icono: "fa-seedling" },
    biblia:       { nombre: "Rezar con la Biblia",                   icono: "fa-book-bible" },
    habitos:      { nombre: "Ordenar mi vida y ser constante",       icono: "fa-calendar-check" },
    lucha:        { nombre: "Vencer un defecto o una tentación",     icono: "fa-shield-halved" },
    dolor:        { nombre: "Atravesar dolor, duelo o sequedad",     icono: "fa-cloud-rain" },
    cotidiano:    { nombre: "Encontrar a Dios en el trabajo y la familia", icono: "fa-house-chimney" },
    servicio:     { nombre: "Servir y amar a los demás",             icono: "fa-hand-holding-heart" },
    silencio:     { nombre: "Profundizar en el silencio",            icono: "fa-dove" },
    misericordia: { nombre: "Sanar la culpa y recibir misericordia", icono: "fa-heart-pulse" },
    gratitud:     { nombre: "Crecer en gratitud y alegría",          icono: "fa-sun" },
    eucaristia:   { nombre: "Amar a Jesús Eucaristía y a María",     icono: "fa-wheat-awn" }
};

const GUIA_EJERCICIOS = {
    ignacio: {
        nivel: 2,
        paraQuien: "Te ayuda si estás ante una decisión importante, si sentís que vivís en piloto automático o si querés conocer a Jesús de un modo más personal.",
        frutos: ["Claridad para decidir", "Una relación personal con Jesús", "Libertad interior frente a los apegos"],
        consejos: [
            "No tomes decisiones importantes en un momento de desolación: San Ignacio aconseja no hacer cambios en ese tiempo, sino mantenerse firme en lo que se había decidido antes (Ejercicios, 318).",
            "Si la imaginación te cuesta, no fuerces: alcanza con leer despacio y quedarte mirando un solo detalle de la escena.",
            "Al terminar, anotá en pocas palabras qué sentiste. Con los días aparecen patrones que ayudan a discernir."
        ],
        breve: "Examen de 3 minutos: 1) Agradecé un regalo de hoy. 2) Pedí luz para ver tu día como Dios lo ve. 3) Repasalo: ¿dónde sentiste paz? ¿dónde inquietud? 4) Pedí perdón por lo que haga falta. 5) Proponete algo concreto para mañana.",
        profunda: "Recorré en pequeño las cuatro «semanas» de los Ejercicios durante un mes: 1) la misericordia de Dios en tu historia; 2) la vida de Jesús (nacimiento, llamado, parábolas); 3) la Pasión; 4) la Resurrección. Existen también los Ejercicios en la vida cotidiana (anotación 19), pensados para quien no puede retirarse: pedí acompañamiento.",
        necesidades: { decision: 3, biblia: 2, habitos: 2, gratitud: 1, cotidiano: 1 },
        razones: {
            decision: "Sus reglas de discernimiento (consolación y desolación) fueron pensadas para elegir bien ante decisiones importantes.",
            biblia: "La contemplación ignaciana te hace entrar con la imaginación en las escenas del Evangelio.",
            habitos: "El examen diario de cinco pasos es una de las herramientas más simples para ordenar la vida.",
            gratitud: "El examen ignaciano empieza siempre dando gracias.",
            cotidiano: "Propone «buscar y hallar a Dios en todas las cosas»."
        }
    },
    sales: {
        nivel: 1,
        paraQuien: "Te ayuda si tenés poco tiempo y mucho trabajo, o si te desanimás fácilmente con tus propios errores.",
        frutos: ["Paz y mansedumbre", "Oración integrada al día", "Paciencia con uno mismo"],
        consejos: [
            "Elegí resoluciones pequeñas: es mejor una cumplida que diez soñadas.",
            "Cuando caigas, volvé con suavidad: él aconsejaba corregirse sin enojarse con uno mismo.",
            "Usá momentos fijos del día (abrir la computadora, subir al colectivo, lavar los platos) para volver a tu «ramillete»."
        ],
        breve: "Al despertar, ofrecé el día a Dios y elegí una frase para llevar. Repetila tres veces durante la jornada. A la noche, dá gracias por un momento concreto.",
        profunda: "Leé la Filotea de a un capítulo por día. La segunda parte enseña a orar; la tercera, a vivir las virtudes en lo cotidiano. Practicá el «retiro espiritual» que propone: breves momentos de recogimiento interior en medio de tus ocupaciones.",
        necesidades: { cotidiano: 3, empezar: 2, paz: 2, habitos: 2, lucha: 1, servicio: 1 },
        razones: {
            cotidiano: "Escribió la Filotea para laicos ocupados: enseña a rezar en medio del trabajo y la familia.",
            empezar: "Su método es breve, amable y pensado para quienes comienzan.",
            paz: "Insiste en la dulzura y en no inquietarse por las propias faltas.",
            habitos: "El «ramillete espiritual» crea hábitos pequeños y sostenibles.",
            lucha: "Propone corregir los defectos con paciencia, sin violencia contra uno mismo.",
            servicio: "Enseña que la verdadera devoción se nota en la caridad con los de cerca."
        }
    },
    teresa: {
        nivel: 1,
        paraQuien: "Te ayuda si sentís soledad en la oración, si te distraés mucho o si buscás una relación más cálida y cercana con Jesús.",
        frutos: ["Amistad con Jesús", "Recogimiento interior", "Perseverancia"],
        consejos: [
            "Las distracciones son normales: Teresa misma confiesa que su pensamiento andaba suelto. No pelees: volvé a mirarlo.",
            "Una imagen de Jesús o un texto breve ayudan a recogerse; ella usó durante años un libro para empezar su oración.",
            "Fijá un tiempo y cumplilo aun cuando sientas sequedad: la «determinada determinación» es la clave."
        ],
        breve: "Cerrá los ojos e imaginá a Jesús a tu lado. Decí muy despacio «Padre nuestro…» y quedate en esas dos palabras. Terminá diciendo: «Nada te turbe; solo Dios basta».",
        profunda: "Leé los capítulos 26 a 29 de Camino de perfección, donde enseña la oración de recogimiento. Después empezá Las Moradas por las primeras moradas, de a poco, preguntándote en cuál estás.",
        necesidades: { empezar: 3, silencio: 2, paz: 2, dolor: 1, eucaristia: 1 },
        razones: {
            empezar: "Enseña a orar como quien habla con un amigo: no exige técnicas, sino amistad.",
            silencio: "La oración de recogimiento te lleva al centro del alma, donde Dios habita.",
            paz: "«Nada te turbe, nada te espante… solo Dios basta».",
            dolor: "Vivió largos años de sequedad y enfermedad, y enseña a perseverar.",
            eucaristia: "Recomendaba recogerse con Jesús después de comulgar."
        }
    },
    juancruz: {
        nivel: 3,
        paraQuien: "Te ayuda si atravesás sequedad en la oración, una crisis de fe o una pérdida, o si sentís que Dios te pide soltar algo.",
        frutos: ["Libertad interior", "Una fe más pura y confiada", "Un amor que no depende de sentir"],
        consejos: [
            "La sequedad no siempre es un fracaso: él da señales para reconocer cuándo dejar la meditación y pasar a la contemplación (Subida II, 13).",
            "No confundas la «noche oscura» con la depresión: si hay una angustia persistente, buscá también ayuda profesional además del acompañamiento espiritual.",
            "Empezá por sus poemas: son una puerta de entrada más accesible que sus tratados."
        ],
        breve: "Decí despacio: «Señor, aquí estoy». Soltá en sus manos un pensamiento, una preocupación o un deseo. Quedate un minuto en silencio, solo mirándolo con amor.",
        profunda: "Leé el poema «Noche oscura» y después el «Cántico espiritual», una estrofa por día. Con acompañamiento espiritual, la Subida del Monte Carmelo ayuda a trabajar el desapego de forma concreta.",
        necesidades: { dolor: 3, silencio: 3, lucha: 1, paz: 1 },
        razones: {
            dolor: "Enseña que la «noche oscura» —sequedad, oscuridad, pérdida de gustos— puede ser el modo en que Dios purifica y acerca.",
            silencio: "Propone dejar el mucho pensar y permanecer en una atención amorosa a Dios.",
            lucha: "Ayuda a reconocer y soltar los apegos que quitan libertad.",
            paz: "Su camino lleva a una paz que no depende de las circunstancias."
        }
    },
    desierto: {
        nivel: 2,
        paraQuien: "Te ayuda si vivís con ansiedad, si tu mente no para o si buscás una oración que puedas llevar a todas partes.",
        frutos: ["Calma interior", "Oración continua", "Humildad"],
        consejos: [
            "Respirá con naturalidad: no es una técnica de respiración, es una oración. La respiración solo le da ritmo.",
            "Podés usar un rosario o una cuerda de nudos, como hacen los monjes de Oriente, para acompañar las invocaciones.",
            "Si la frase completa te resulta larga, alcanza con «Jesús, ten piedad»."
        ],
        breve: "Durante tres minutos repetí: «Jesús, ten piedad». Cuando la mente se vaya, volvé a la invocación sin juzgarte.",
        profunda: "Leé los «Relatos de un peregrino ruso», que narran cómo aprender esta oración. Leé un apotegma de los Padres del Desierto por día y llevalo como palabra para la jornada.",
        necesidades: { paz: 3, silencio: 3, misericordia: 2, lucha: 1 },
        razones: {
            paz: "La oración de Jesús, unida a una respiración serena, aquieta el cuerpo y el corazón.",
            silencio: "Es la escuela más antigua de quietud interior de la Iglesia.",
            misericordia: "Su centro es pedir piedad, no desde la culpa sino confiando en la misericordia.",
            lucha: "Los Padres enseñan a vigilar los pensamientos antes de que se vuelvan acciones."
        }
    },
    guigo: {
        nivel: 1,
        paraQuien: "Te ayuda si querés conocer la Biblia rezándola, si te cuesta concentrarte sin un texto o si buscás una oración para hacer en grupo.",
        frutos: ["Familiaridad con la Palabra", "Una oración que nace de Dios y no solo de mí", "Decisiones concretas"],
        consejos: [
            "Usá el Evangelio de la misa del día: así rezás en sintonía con toda la Iglesia.",
            "Menos es más: una frase rumiada vale más que un capítulo leído de corrido.",
            "En grupo: después de la lectura, cada uno comparte la palabra que lo tocó, sin debatir ni explicar."
        ],
        breve: "Leé el Evangelio del día. Elegí una palabra. Repetila tres veces en tu interior. Decile a Dios una frase. Quedate un minuto en silencio.",
        profunda: "Hacé Lectio Divina todos los días durante un mes con el Evangelio de la misa, anotando la frase de cada día. Al final del mes, releé tu cuaderno: vas a descubrir un camino.",
        necesidades: { biblia: 3, empezar: 2, silencio: 2, cotidiano: 1 },
        razones: {
            biblia: "Es el método clásico para rezar con la Biblia, que la Iglesia sigue recomendando a todos.",
            empezar: "Sus cuatro pasos son claros y fáciles de recordar.",
            silencio: "Termina en la contemplación: descansar en Dios.",
            cotidiano: "El último paso, la acción, lleva la Palabra a la vida."
        }
    },
    cisneros: {
        nivel: 2,
        paraQuien: "Te ayuda si te cuesta la constancia, si te gusta tener un plan o si querés una oración con estructura.",
        frutos: ["Constancia", "Orden interior", "Progreso gradual"],
        consejos: [
            "El horario fijo importa más que la duración: mejor diez minutos siempre que una hora de vez en cuando.",
            "No te quedes solo en la purificación: la meta del camino es el amor.",
            "Escribí tu plan semanal y dejalo a la vista."
        ],
        breve: "A la misma hora de siempre: un minuto para reconocer una falta, un minuto para agradecer un regalo y un minuto para decirle a Dios que lo amás. Las tres vías en tres minutos.",
        profunda: "Inspirado en su Ejercitatorio, armá tu semana: lunes y martes, vía purgativa (la misericordia); miércoles y jueves, vía iluminativa (la vida de Cristo y los beneficios de Dios); viernes, la Pasión; sábado, María; domingo, la Resurrección y la unión con Dios.",
        necesidades: { habitos: 3, misericordia: 2, gratitud: 1, empezar: 1 },
        razones: {
            habitos: "Propone un horario fijo y materias para cada día: ideal para crear constancia.",
            misericordia: "La vía purgativa ayuda a reconocer las faltas confiando en el perdón.",
            gratitud: "La vía iluminativa medita los beneficios recibidos de Dios.",
            empezar: "Da un plan claro a quien no sabe por dónde empezar."
        }
    },
    kempis: {
        nivel: 1,
        paraQuien: "Te ayuda si te importa demasiado lo que piensan los demás o si buscás una lectura espiritual breve para cada día.",
        frutos: ["Humildad", "Interioridad", "Libertad frente a la opinión ajena"],
        consejos: [
            "No lo leas de corrido: una página por día, con lápiz en mano.",
            "Algunas expresiones son propias de su época (como el «desprecio del mundo»): leelas como invitación a la libertad, no al rechazo de la vida.",
            "Antes de comulgar, leé un capítulo del libro cuarto, dedicado a la Eucaristía."
        ],
        breve: "Abrí La imitación de Cristo en el capítulo del día. Leé un párrafo. Preguntate: ¿qué cambiaría hoy si lo viviera?",
        profunda: "Leé el libro segundo («Avisos para la vida interior») a lo largo de un mes, un capítulo por día, y anotá una frase de cada uno.",
        necesidades: { lucha: 2, habitos: 2, cotidiano: 2, empezar: 1, eucaristia: 1 },
        razones: {
            lucha: "Ayuda a desenmascarar el orgullo y la búsqueda de aprobación.",
            habitos: "Sus capítulos breves invitan a una lectura diaria que va formando actitudes.",
            cotidiano: "Lleva el seguimiento de Cristo a los gestos más simples.",
            empezar: "Es un libro sencillo, leído por generaciones de cristianos.",
            eucaristia: "Su cuarto libro es una hermosa preparación para la comunión."
        }
    },
    alcantara: {
        nivel: 1,
        paraQuien: "Te ayuda si querés un esquema completo para tu oración, sobre todo en Cuaresma, en Semana Santa o en un momento de sufrimiento.",
        frutos: ["Amor agradecido", "Compasión", "Oración ordenada"],
        consejos: [
            "Fue un hombre de gran austeridad, pero su método es muy amable: no hace falta ser asceta para usarlo.",
            "Si un paso te llena, quedate ahí: el esquema sirve a la oración, no al revés.",
            "Alterná: algunos días la Pasión, otros los beneficios de Dios en tu vida."
        ],
        breve: "Un minuto mirando a Jesús en la cruz. Un minuto de gracias. Un minuto ofreciéndole tu día y pidiéndole una gracia.",
        profunda: "Durante una semana, meditá cada día un momento de la Pasión: Getsemaní, el arresto, la flagelación, la corona de espinas, el camino al Calvario, la crucifixión y la sepultura.",
        necesidades: { empezar: 2, misericordia: 2, gratitud: 2, biblia: 1, dolor: 1 },
        razones: {
            empezar: "Su método en seis partes es una guía completa y simple para iniciar la oración mental.",
            misericordia: "Meditar la Pasión muestra hasta dónde llega el amor de Dios por nosotros.",
            gratitud: "Incluye siempre un momento explícito de acción de gracias.",
            biblia: "Parte de la lectura de los relatos de la Pasión.",
            dolor: "Unir el propio sufrimiento a la Pasión de Cristo le da sentido al dolor."
        }
    },
    buenaventura: {
        nivel: 2,
        paraQuien: "Te ayuda si te gusta la naturaleza, si la belleza te ayuda a rezar o si sentís que perdiste la capacidad de asombro.",
        frutos: ["Asombro y alabanza", "Cuidado de la creación", "Paz franciscana"],
        consejos: [
            "Hacelo al aire libre si podés: una plaza, un patio o una ventana alcanzan.",
            "Acompañalo con el Cántico de las criaturas de San Francisco de Asís.",
            "Unilo a la encíclica Laudato si’: la creación es don y también responsabilidad."
        ],
        breve: "Salí o mirá por la ventana. Elegí una cosa creada. Decí: «Alabado seas, mi Señor, por…». Quedate un momento en gratitud.",
        profunda: "Leé el Itinerario de la mente hacia Dios, un capítulo por semana (son siete). Acompañalo con caminatas en las que practiques el primer grado: ver a Dios en sus huellas.",
        necesidades: { gratitud: 3, silencio: 2, paz: 1, cotidiano: 1 },
        razones: {
            gratitud: "Enseña a reconocer a Dios en la belleza de la creación y a responder con alabanza.",
            silencio: "Su itinerario termina en el silencio y la paz de Dios.",
            paz: "Contemplar la creación serena el ánimo.",
            cotidiano: "Cualquier cosa creada puede volverse ocasión de oración."
        }
    },
    nube: {
        nivel: 2,
        paraQuien: "Te ayuda si las palabras te sobran en la oración, si pensás demasiado o si buscás una oración de pura confianza.",
        frutos: ["Simplicidad", "Amor desnudo", "Descanso en Dios"],
        consejos: [
            "La palabra no es mágica ni un mantra: es un signo de tu intención de estar con Dios.",
            "Practicala dos veces al día unos minutos: es la base de la llamada «oración centrante».",
            "No busques experiencias especiales: el fruto se ve en la vida, no en la oración."
        ],
        breve: "Elegí tu palabra. Durante tres minutos, cada vez que notes un pensamiento, volvé a ella con la suavidad de una pluma.",
        profunda: "Leé el libro en sus capítulos breves (son setenta y cinco). Practicá veinte minutos de oración silenciosa cada mañana durante un mes, con la palabra elegida.",
        necesidades: { silencio: 3, paz: 2, dolor: 1 },
        razones: {
            silencio: "Es una de las grandes obras sobre la oración silenciosa: amar a Dios más allá de las palabras.",
            paz: "Una sola palabra repetida con suavidad aquieta la mente.",
            dolor: "Enseña a amar a Dios aun cuando no se lo siente."
        }
    },
    gertrudis: {
        nivel: 2,
        paraQuien: "Te ayuda si querés vivir mejor la misa, si necesitás experimentar la ternura de Dios o si te gusta una oración afectiva.",
        frutos: ["Confianza en el amor de Dios", "Amor a la liturgia", "Alegría en la alabanza"],
        consejos: [
            "Llevá a tu oración una frase de la misa del domingo.",
            "Renovar las promesas del bautismo es un gran ejercicio para Pascua o para tu aniversario de bautismo.",
            "Si no sabés la fecha de tu bautismo, averiguala y celebrala cada año."
        ],
        breve: "Hacé la señal de la cruz despacio, recordando tu bautismo. Decí: «Jesús, mi corazón descansa en el tuyo». Quedate en silencio.",
        profunda: "Sus Ejercicios espirituales son siete: renovación del bautismo, conversión, desposorio espiritual, renovación de la profesión, amor, alabanza y preparación para la muerte. Recorré uno por semana.",
        necesidades: { eucaristia: 2, misericordia: 2, gratitud: 2, dolor: 1 },
        razones: {
            eucaristia: "Su espiritualidad nace de la liturgia, y es pionera de la devoción al Sagrado Corazón.",
            misericordia: "Experimentó la ternura del Corazón de Jesús, que acoge sin condiciones.",
            gratitud: "Su oración es una alabanza continua.",
            dolor: "Descansar en el Corazón de Jesús consuela en la prueba."
        }
    },
    ligorio: {
        nivel: 1,
        paraQuien: "Te ayuda si estás empezando, si sufrís escrúpulos o si querés crecer en el amor a la Eucaristía y a la Virgen.",
        frutos: ["Confianza filial", "Amor a la Eucaristía", "Devoción a María"],
        consejos: [
            "Pasá por la Capilla aunque sea dos minutos: una visita breve es oración verdadera.",
            "Si no podés ir a misa, la comunión espiritual te une a Jesús.",
            "Rezá tres Avemarías cada noche, una devoción que él difundió."
        ],
        breve: "Hacé la comunión espiritual y rezá un Avemaría muy despacio.",
        profunda: "Leé una de sus Visitas al Santísimo Sacramento por día (son treinta y una, una para cada día del mes), si es posible delante del sagrario.",
        necesidades: { eucaristia: 3, empezar: 3, misericordia: 2, paz: 1 },
        razones: {
            eucaristia: "Sus Visitas al Santísimo y la comunión espiritual son caminos sencillos de amor a la Eucaristía y a María.",
            empezar: "Enseña que la oración es posible para todos, con palabras simples y confiadas.",
            misericordia: "Pastor de la misericordia, ayuda a superar los escrúpulos y el miedo.",
            paz: "Hablar con Dios como con un amigo alivia el corazón."
        }
    },
    climaco: {
        nivel: 2,
        paraQuien: "Te ayuda si querés trabajar un defecto concreto o si sentís estancamiento y necesitás un plan gradual.",
        frutos: ["Conocimiento de uno mismo", "Avance gradual", "Compunción alegre"],
        consejos: [
            "No intentes subir todos los peldaños a la vez: elegí uno por mes.",
            "Los vicios se vencen con su virtud contraria: ira con mansedumbre, avaricia con generosidad, orgullo con humildad.",
            "En los monasterios de Oriente se lee en Cuaresma: es un buen tiempo para empezar."
        ],
        breve: "Nombrá un vicio. Nombrá su virtud contraria. Pedí la gracia. Elegí un acto concreto para hoy.",
        profunda: "Tomá un peldaño por semana durante la Cuaresma: obediencia, penitencia, recuerdo de la muerte, mansedumbre, sencillez, humildad, discernimiento… Cerrá con el último: la caridad.",
        necesidades: { lucha: 3, habitos: 2, decision: 2, misericordia: 1, silencio: 1 },
        razones: {
            lucha: "Su Escala describe con realismo los vicios y cómo vencerlos paso a paso.",
            habitos: "Propone avanzar un peldaño por vez, con constancia.",
            decision: "Dedica un peldaño entero (el 26) al discernimiento: distinguir lo que viene de Dios de lo que no.",
            misericordia: "Valora las lágrimas de compunción como fuente de alegría.",
            silencio: "Dedica peldaños a la quietud y a la oración."
        }
    },
    scupoli: {
        nivel: 2,
        paraQuien: "Te ayuda si luchás con una tentación recurrente, si caés y te desanimás o si te cuesta la fuerza de voluntad.",
        frutos: ["Fortaleza", "Confianza", "Paz después de la caída"],
        consejos: [
            "Prepará la batalla antes: anticipá la situación en la que solés caer y decidí qué vas a hacer.",
            "Después de una caída, un acto de humildad y confianza vale más que horas de culpa.",
            "Celebrá las pequeñas victorias con gratitud a Dios."
        ],
        breve: "Pensá en la próxima situación difícil del día. Imaginate respondiendo bien. Decí: «Por mí mismo no puedo; con vos, Señor, sí».",
        profunda: "Leé un capítulo del Combate espiritual por día. Anotá tus tres batallas principales y revisalas cada domingo.",
        necesidades: { lucha: 3, paz: 2, habitos: 1 },
        razones: {
            lucha: "Es un manual práctico de combate interior: cuatro armas para cada tentación.",
            paz: "Insiste en no perder la paz del corazón, ni siquiera después de una caída.",
            habitos: "Ejercitar la voluntad en lo pequeño forma hábitos firmes."
        }
    },
    benito: {
        nivel: 1,
        paraQuien: "Te ayuda si tu vida está desordenada, si vivís a las corridas o si querés santificar tu trabajo y tu casa.",
        frutos: ["Equilibrio", "Estabilidad", "Hospitalidad"],
        consejos: [
            "Elegí dos momentos fijos para rezar: al comenzar y al terminar el día.",
            "Trabajá con cuidado: la Regla pide tratar los utensilios del monasterio como vasos sagrados del altar (RB 31,10).",
            "Buscá la medida: ni exceso de trabajo ni de descanso."
        ],
        breve: "Detenete. Decí: «Dios mío, ven en mi auxilio» (así empieza cada Hora). Ofrecé la tarea que vas a hacer y hacela con atención.",
        profunda: "Rezá Laudes y Vísperas de la Liturgia de las Horas durante un mes. Leé un fragmento de la Regla por día: tradicionalmente se divide para leerla entera tres veces al año.",
        necesidades: { cotidiano: 3, habitos: 3, paz: 2, servicio: 1, biblia: 1 },
        razones: {
            cotidiano: "«Ora et labora»: el trabajo y la casa se vuelven lugar de encuentro con Dios.",
            habitos: "La Regla da ritmo, medida y estabilidad a la vida.",
            paz: "La «paz benedictina» nace del equilibrio entre oración, trabajo y descanso.",
            servicio: "Pide recibir a todo huésped como a Cristo.",
            biblia: "La Liturgia de las Horas es rezar con los salmos."
        }
    },
    claret: {
        nivel: 1,
        paraQuien: "Te ayuda si querés crecer en una virtud concreta, si te gustan las metas claras o si sentís el llamado a anunciar tu fe.",
        frutos: ["Constancia", "Celo apostólico", "Virtudes concretas"],
        consejos: [
            "Una virtud por vez durante un mes: no más.",
            "Escribí el propósito en un lugar visible.",
            "Revisá con gratitud, no con culpa: contá las victorias, no solo las caídas."
        ],
        breve: "Elegí la virtud de este mes. Escribí un acto concreto para hoy. A la noche preguntate: ¿cuántas veces lo practiqué?",
        profunda: "Armá un plan de vida espiritual: horario de oración, lectura, examen particular y un apostolado concreto. Revisalo cada mes con un acompañante.",
        necesidades: { habitos: 3, lucha: 2, servicio: 2, eucaristia: 1 },
        razones: {
            habitos: "El examen particular y los propósitos escritos son herramientas concretas para crecer día a día.",
            lucha: "Trabajar una virtud por vez es una forma eficaz de vencer un defecto.",
            servicio: "Su oración desemboca en el anuncio y la misión.",
            eucaristia: "Vivió un gran amor a la Eucaristía y al Corazón de María."
        }
    },
    vicente: {
        nivel: 1,
        paraQuien: "Te ayuda si querés que tu fe se haga obra, si servís en Cáritas o en la comunidad, o si sentís que tu oración quedó encerrada en vos.",
        frutos: ["Caridad concreta", "Humildad y sencillez", "Ver a Cristo en los demás"],
        consejos: [
            "Empezá cerca: la persona necesitada puede estar en tu propia casa.",
            "Servir no es solo dar cosas: es escuchar, respetar y devolver dignidad.",
            "Sumate a algún servicio de la Capilla, como el ropero comunitario o Cáritas."
        ],
        breve: "Pensá en alguien que sufre. Rezá por esa persona por su nombre. Decidí un gesto para hoy, aunque sea un mensaje.",
        profunda: "Durante un mes, sumate a un servicio concreto una vez por semana y, antes de ir, rezá cinco minutos con Mateo 25,31-40.",
        necesidades: { servicio: 3, cotidiano: 2, gratitud: 1 },
        razones: {
            servicio: "Encuentra a Cristo en el pobre: oración y caridad son inseparables.",
            cotidiano: "Su espiritualidad es práctica, para gente ocupada en servir.",
            gratitud: "Servir abre los ojos a todo lo que recibimos."
        }
    },
    chantal: {
        nivel: 1,
        paraQuien: "Te ayuda si atravesás un duelo, una pérdida o un cansancio grande, o si sos madre o padre y tenés poco tiempo.",
        frutos: ["Abandono confiado", "Paz en la prueba", "Fortaleza serena"],
        consejos: [
            "No hace falta decir nada: estar es suficiente.",
            "Llevá el dolor tal como es; ella no fingía estar bien.",
            "Si estás en duelo, pedí también acompañamiento: no tenés que atravesarlo en soledad."
        ],
        breve: "Decí: «Señor, aquí estoy, tal como estoy. Te entrego esto». Respirá y quedate un minuto en silencio.",
        profunda: "Leé las cartas que intercambió con San Francisco de Sales: son una escuela de acompañamiento espiritual. Practicá cada día diez minutos de oración de simple presencia.",
        necesidades: { dolor: 3, paz: 3, cotidiano: 2, decision: 1, servicio: 1, silencio: 1 },
        razones: {
            dolor: "Viuda joven, conoció el duelo y la oscuridad interior, y enseña a abandonarse en Dios.",
            paz: "Su oración de simple entrega es descanso para corazones cargados.",
            cotidiano: "Vivió la santidad como esposa y madre de familia.",
            decision: "Discernió su vocación con la ayuda de un acompañante espiritual, San Francisco de Sales.",
            servicio: "La Visitación nació para visitar y cuidar a enfermos y pobres.",
            silencio: "Su oración es simple presencia, sin muchas palabras."
        }
    },
    bernardo: {
        nivel: 2,
        paraQuien: "Te ayuda si querés crecer en el amor a Dios, si atravesás una tormenta interior o si querés conocer más a la Virgen.",
        frutos: ["Un amor purificado", "Ternura con María", "Gusto por la Palabra"],
        consejos: [
            "Los cuatro grados del amor son un buen examen: ¿amo a Dios por lo que me da o por quién es?",
            "Cuando te invada la ansiedad, tené a mano un Avemaría.",
            "En Adviento, leé un fragmento de sus homilías sobre la Anunciación («Missus est»)."
        ],
        breve: "Rezá un Avemaría muy despacio. Después decí: «Miro la estrella» y entregale a María lo que te inquieta.",
        profunda: "Leé su tratado Sobre el amor de Dios (es breve) y examiná durante una semana en qué grado del amor está tu oración.",
        necesidades: { eucaristia: 2, biblia: 2, paz: 1, dolor: 1, gratitud: 1 },
        razones: {
            eucaristia: "Es el gran cantor de María: «Mira la estrella, invoca a María».",
            biblia: "Sus sermones sobre el Cantar enseñan a gustar la Escritura como palabra de amor.",
            paz: "En las tormentas interiores invita a mirar a María.",
            dolor: "Enseña a no hundirse en la tristeza, levantando la mirada.",
            gratitud: "Su oración está llena de alabanza y dulzura."
        }
    },
    granada: {
        nivel: 1,
        paraQuien: "Te ayuda si buscás una oración que te acompañe todo el día o un método de meditación sencillo y completo.",
        frutos: ["Oración continua", "Asombro ante Dios", "Confianza en la necesidad"],
        consejos: [
            "Casiano enseña que este versículo sirve para todo: la tentación, la alegría, la tristeza y el cansancio.",
            "Escribilo y llevalo con vos, o ponelo como fondo de pantalla del celular.",
            "Fray Luis propone meditaciones para la noche y para la mañana: probá cinco minutos en cada momento."
        ],
        breve: "Repetí durante tres minutos: «Dios mío, ven en mi auxilio; Señor, date prisa en socorrerme».",
        profunda: "Seguí el plan de Fray Luis en el Libro de la oración y meditación: siete meditaciones para las noches de la semana (el conocimiento de uno mismo, las miserias de la vida, la muerte, el juicio, el infierno, la gloria y los beneficios de Dios) y siete para las mañanas (la Pasión y la Resurrección de Cristo).",
        necesidades: { empezar: 2, gratitud: 2, paz: 2, cotidiano: 2, decision: 1, silencio: 1 },
        razones: {
            empezar: "Fray Luis escribió para el pueblo sencillo: su método es claro y completo.",
            gratitud: "Su Introducción del Símbolo de la fe es un canto de asombro ante la creación.",
            paz: "El versículo de Casiano es un ancla para los momentos de angustia.",
            cotidiano: "Es una oración breve que se puede repetir en cualquier lugar.",
            decision: "Casiano dedica una de sus Colaciones a la discreción, «madre de las virtudes», y aconseja abrir el corazón a un guía.",
            silencio: "Casiano llevó a Occidente la oración de los monjes del desierto."
        }
    }
};

// Fusión con el catálogo principal
MAESTROS_EJERCICIOS.forEach((m) => Object.assign(m, GUIA_EJERCICIOS[m.id] || {}));
