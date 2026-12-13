// Examen de conciencia por edades. Nada de lo que se marca se guarda ni se envía.
const EXAMEN = {
    ninos: {
        nombre: 'Chicos', sub: 'de 7 a 11 años', icono: 'fa-child-reaching',
        intro: 'Antes de confesarte, pensá en silencio cómo te portaste con Dios, con tu familia y con los demás. No tengas miedo: Jesús te quiere muchísimo y está feliz de perdonarte.',
        grupos: [
            { t: 'Con Dios', ic: 'fa-cross', p: [
                '¿Me olvidé de rezar, a la mañana o a la noche?',
                '¿Falté a Misa el domingo por pereza o por jugar?',
                '¿Me porté mal o estuve distraído a propósito en Misa?',
                '¿Dije el nombre de Dios o de la Virgen con enojo o en broma?'] },
            { t: 'Con mi familia', ic: 'fa-house', p: [
                '¿Desobedecí a mis papás o a quienes me cuidan?',
                '¿Les contesté mal, les grité o hice berrinches?',
                '¿Me peleé con mis hermanos o les pegué?',
                '¿Me negué a ayudar en casa cuando me lo pidieron?'] },
            { t: 'Con los demás', ic: 'fa-children', p: [
                '¿Dije mentiras?',
                '¿Me burlé de algún compañero o lo dejé solo a propósito?',
                '¿Pegué, empujé o insulté a alguien?',
                '¿Tomé algo que no era mío sin permiso? ¿Lo devolví?',
                '¿Me copié en una prueba o hice trampa en un juego?',
                '¿Tuve envidia de lo que tienen otros?'] },
            { t: 'Conmigo', ic: 'fa-heart', p: [
                '¿Fui perezoso con la tarea o con mis obligaciones?',
                '¿Miré cosas en la tele, la compu o el celular que sé que no estaban bien?',
                '¿Fui egoísta y no quise compartir?'] }
        ]
    },
    jovenes: {
        nombre: 'Adolescentes y jóvenes', sub: 'de 12 a 20 años', icono: 'fa-bolt',
        intro: 'El examen de conciencia no es para sentirte mal, sino para mirarte con la verdad y con la mirada de Jesús. Tomate unos minutos en silencio y elegí con sinceridad.',
        grupos: [
            { t: 'Dios en mi vida', ic: 'fa-cross', p: [
                '¿Le dedico tiempo a Dios, o solo me acuerdo de Él cuando necesito algo?',
                '¿Falté a Misa los domingos sin un motivo serio?',
                '¿Me dio vergüenza mostrarme creyente delante de mis amigos?',
                '¿Comulgué sin estar preparado o teniendo pecados graves sin confesar?',
                '¿Busqué respuestas en horóscopos, tarot, «energías» o cosas parecidas?',
                '¿Usé el nombre de Dios en vano o me burlé de cosas sagradas?'] },
            { t: 'Familia', ic: 'fa-house', p: [
                '¿Respeto a mis padres, o les falto el respeto, les miento o los ignoro?',
                '¿Colaboro en casa o espero que todo me lo hagan?',
                '¿Hago sentir mal a mis hermanos o a alguien de mi familia?'] },
            { t: 'Amigos, escuela y redes', ic: 'fa-mobile-screen', p: [
                '¿Me burlé, excluí o hice bullying a alguien, en persona o en redes?',
                '¿Compartí fotos, capturas o comentarios que lastiman o ridiculizan a otros?',
                '¿Hablé mal de alguien a sus espaldas o difundí chismes?',
                '¿Mentí para quedar bien, salir de un problema o engañar a mis padres?',
                '¿Me copié, plagié o hice trampa en el estudio?',
                '¿Me dejé llevar por el grupo para hacer algo que sabía que estaba mal?',
                '¿Tomé o rompí cosas ajenas?'] },
            { t: 'Mi cuerpo y mi corazón', ic: 'fa-heart', p: [
                '¿Miré pornografía o contenido sexual?',
                '¿Traté al otro como un objeto, en lo que digo, miro o hago?',
                '¿Tuve conductas sexuales que no respetan el plan de Dios para el amor?',
                '¿Tomé alcohol en exceso o consumí drogas?',
                '¿Pongo en riesgo mi vida o mi salud (por ejemplo, manejando mal o comiendo de forma dañina)?',
                '¿Paso tantas horas con el celular o los juegos que descuido lo importante?'] },
            { t: 'Mi actitud', ic: 'fa-person-walking', p: [
                '¿Fui soberbio, creyéndome más que los demás?',
                '¿Tuve envidia, rencor o ganas de vengarme?',
                '¿Fui indiferente con quien necesitaba ayuda?',
                '¿Desperdicié mis talentos o mi tiempo por pereza?'] }
        ]
    },
    adultos: {
        nombre: 'Adultos', sub: 'según los Diez Mandamientos', icono: 'fa-scroll',
        intro: 'Este examen recorre los Diez Mandamientos y el mandamiento del amor. Leé con calma, en un lugar tranquilo, y pedile al Espíritu Santo luz para ver tu vida con verdad y esperanza.',
        grupos: [
            { t: '1. Amarás a Dios sobre todas las cosas', ic: 'fa-1', p: [
                '¿Dejé de rezar o vivo como si Dios no existiera?',
                '¿Puse en primer lugar la plata, el trabajo, el éxito o el placer?',
                '¿Dudé voluntariamente de la fe o la rechacé?',
                '¿Recurrí a la adivinación, el curanderismo, el tarot, la brujería o supersticiones?',
                '¿Recibí la Comunión en pecado grave o callé un pecado grave en la Confesión?'] },
            { t: '2. No tomarás el nombre de Dios en vano', ic: 'fa-2', p: [
                '¿Usé el nombre de Dios, de la Virgen o de los santos sin respeto?',
                '¿Juré en falso o sin necesidad?',
                '¿Hice promesas a Dios y no las cumplí?'] },
            { t: '3. Santificarás las fiestas', ic: 'fa-3', p: [
                '¿Falté a Misa los domingos o las fiestas de precepto sin un motivo grave?',
                '¿Llegué tarde o estuve sin atención ni respeto?',
                '¿Hice trabajar a otros el domingo sin necesidad, o no dejé tiempo para el descanso y la familia?',
                '¿Cumplí con el ayuno y la abstinencia que pide la Iglesia?'] },
            { t: '4. Honrarás a tu padre y a tu madre', ic: 'fa-4', p: [
                '¿Trato a mis padres con respeto y los cuido en su vejez o enfermedad?',
                '¿Dedico tiempo, paciencia y cariño a mi pareja y a mis hijos?',
                '¿Me preocupo por la educación cristiana de mis hijos y les doy buen ejemplo?',
                '¿Cumplo mis deberes como ciudadano y respeto a las autoridades legítimas?'] },
            { t: '5. No matarás', ic: 'fa-5', p: [
                '¿Tuve odio, rencor o deseos de venganza? ¿Me niego a perdonar?',
                '¿Insulté, humillé, golpeé o maltraté a alguien, también en mi familia?',
                '¿Participé en un aborto, lo aconsejé o lo facilité?',
                '¿Puse en riesgo mi vida o la de otros, por ejemplo manejando alcoholizado o a gran velocidad?',
                '¿Abusé del alcohol, la comida, los medicamentos o las drogas?',
                '¿Escandalicé a otros o los llevé a pecar con mi ejemplo?'] },
            { t: '6 y 9. No cometerás actos impuros ni consentirás pensamientos impuros', ic: 'fa-heart', p: [
                '¿Fui infiel a mi esposa o a mi esposo, de hecho o con el deseo?',
                '¿Consumí pornografía o alimenté fantasías y deseos impuros?',
                '¿Tuve relaciones sexuales fuera del matrimonio?',
                '¿Me cerré a la vida en el matrimonio con métodos que la Iglesia no acepta?',
                '¿Traté a otras personas como objetos, en mis miradas, palabras o actos?'] },
            { t: '7 y 10. No robarás ni codiciarás los bienes ajenos', ic: 'fa-scale-balanced', p: [
                '¿Robé o me quedé con algo que no era mío? ¿Lo devolví o reparé el daño?',
                '¿Fui deshonesto en el trabajo, en los negocios, con los impuestos o con las deudas?',
                '¿Pagué un salario injusto o trabajé mal y a desgano?',
                '¿Despilfarré, aposté o malgasté lo necesario para mi familia?',
                '¿Fui avaro o indiferente con los pobres?',
                '¿Viví con envidia de lo que tienen los demás?'] },
            { t: '8. No darás falso testimonio ni mentirás', ic: 'fa-8', p: [
                '¿Mentí o engañé?',
                '¿Hablé mal de otros, revelé sus defectos sin necesidad o los calumnié?',
                '¿Difundí chismes o noticias falsas, también en redes y grupos de WhatsApp?',
                '¿Juzgué temerariamente o no defendí la buena fama de alguien?',
                '¿Revelé un secreto que debía guardar?'] },
            { t: 'El mandamiento del amor', ic: 'fa-hand-holding-heart', p: [
                '¿Fui orgulloso, impaciente, perezoso o egoísta?',
                '¿Pasé de largo ante alguien que sufría o necesitaba ayuda?',
                '¿Me cuesta pedir perdón o reconocer mis errores?',
                '¿Cuido la creación y los bienes que Dios me confió?'] }
        ]
    }
};
