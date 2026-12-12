// Textos del planeta «Escritos». Generado a partir de escritos/seleccion-corregida.md
// (español) y escritos/selection-en.md (inglés). Para cambiar un texto, editá esos
// archivos y volvé a generar, o tocá este directamente.
const ESCRITOS_OBRAS = {
  gris: {
    nombre: 'Gris',
    tipo: { es: 'Novela en progreso', en: 'Novel in progress' },
    desc: {
      es: 'Fantasía oscura en una ciudad industrial cubierta de nieve y hollín. Gris, un inmortal que camina entre las cenizas, busca matar a los señores de la sangre para quedarse con su poder. Dos fragmentos del libro.',
      en: 'Dark fantasy in an industrial city buried in snow and soot. Gris, an immortal who walks the ashes, hunts the Lords of Blood to take their power. Two excerpts from the book.',
    },
  },
  alice: {
    nombre: 'Alice',
    tipo: { es: 'Cuento · origen del juego', en: 'Short story · origin of the game' },
    desc: {
      es: 'Una psicóloga entrevista a una niña condenada en un manicomio de Chester. Una versión oscura y mafiosa de Alicia en el país de las maravillas, y el cuento que dio origen al juego. Tres fragmentos.',
      en: 'A psychologist interviews a condemned girl in a Chester asylum. A dark, gangster retelling of Alice in Wonderland, and the story that gave rise to the game. Three excerpts.',
    },
    href: 'https://theshininggames.itch.io/alicenotmore',
    hrefTexto: { es: 'Jugar Alice Not More →', en: 'Play Alice Not More →' },
  },
};

const ESCRITOS = [
 {
  "id": "gris-1",
  "obra": "gris",
  "titulo": {
   "es": "Vienes vestido de tomate",
   "en": "You're Dressed Like a Tomato"
  },
  "ref": {
   "es": "Cap. 1",
   "en": "Ch. 1"
  },
  "texto": {
   "es": [
    "Gris miró hacia adelante y vio a una persona sentada en uno de los sillones de su casa: camisa blanca sin corbata y un traje de un rojo radiante. Sin decir nada, el hombre le lanzó varias espinas de un oscuro bordó al pecho. Gris salió impulsado hacia atrás y golpeó contra la puerta; soltó un gemido de dolor y, al mirarse el pecho, vio que las púas desaparecían. No se tomó tiempo de revisar las heridas: sacó su revólver y disparó rápidamente, ayudándose con la otra mano para martillar más rápido. Dos tiros al torso y cuatro directos a la frente. El hombre salió empujado contra la pared por el impacto.",
    "Gris avanzó mientras dejaba salir el tambor para que los casquillos cayeran al suelo; volvió a meter la cámara en su lugar y seis proyectiles reaparecieron dentro. El hombre no se movía, pero la sangre brotaba de su pecho y le manchaba toda la camisa. Gris se acercó más y vio cómo las partes impactadas se cerraban a toda velocidad. Tenía el rostro largo y pálido, y por el largo de sus piernas debía de pasar el metro noventa sin problemas.",
    "Gris se preparó para disparar otra vez, pero el cuerpo se convirtió en un enjambre de bichos que lo golpeó y le hizo soltar el revólver. El hombre del traje volvió a materializarse junto al otro sillón, todavía ensangrentado pero ya sanado. Ahora que estaba de pie, su figura se veía con claridad: demasiado esbelto, casi anoréxico, aunque de hombros y brazos fuertes. El pelo negro azabache resaltaba contra la piel pálida, pero lo que más llamaba la atención eran sus ojos, de un violeta intenso. Lo miró con cara de decepción.",
    "—¿Esa es tu manera de recibir a las visitas?",
    "Gris lo miró sin moverse. ¿Quién era? ¿Cómo había sobrevivido a esos disparos? ¿Cómo se había transformado en insectos? Se había enfrentado a bestias más grandes, pero este parecía una simple persona: extravagante, pero simple. Al parecer, sus llamadas de atención empezaban a funcionar.",
    "—Por lo general las visitas tocan la puerta y esperan a que se les dé permiso para entrar. Creo que te saltaste varias reglas para ser categorizado como «visita» —respondió Gris mientras acercaba una banqueta para sentarse—. Además, la gente suele asustarse cuando ve a un extraño sentado en su sillón.",
    "—No veo que te haya causado mucho miedo.",
    "—Vienes vestido de tomate.",
    "—¿Y eso qué significa exactamente?",
    "—Que para ser uno de los señores de la sangre eres bastante decepcionante. Pero, por otra parte, veo que por fin funcionaron mis esfuerzos por contactarlos.",
    "—Sí, bueno, por lo general no atendemos a ciudadanos, pero tú eres algo diferente, ¿no es cierto, Nerenk?",
    "Gris lo miró. El hombre sonreía con malicia. Ese nombre no se pronunciaba desde hacía muchos años, y eso lo volvía peligroso. Desenfundó el otro revólver y descargó una andanada sobre él. Cuando se acabaron las balas, tiró los casquillos, generó nuevos y siguió disparando sin esperar a que se levantara. Repitió el proceso dos veces más, y esperó. Al cabo de un rato el hombre levantó la cabeza y se estiró el cuello; los huecos de bala dejaban caer los proyectiles al piso mientras se cerraban. Lo miró con indignación.",
    "—¿Una segunda pistola, en serio? —se agarró la ropa—. ¿Sabes cuánto adoraba esta camisa? Me la regaló alguien especial.",
    "Gris se encogió de hombros.",
    "—Siempre hay que estar preparado.",
    "[…]",
    "—Bien —dijo el hombre, incorporándose con una pequeña inclinación a modo de saludo—. Hechas las presentaciones pertinentes, querría invitarte a cenar con toda mi familia, si prometes una cosa.",
    "—¿Presentaciones?",
    "—Bueno, yo sé tu nombre, y los veinticuatro tiros pueden tomarse casi como un apretón de manos."
   ],
   "en": [
    "Gris looked ahead and saw someone sitting in one of the armchairs in his home: white shirt, no tie, and a suit of a radiant red. Without a word, the man hurled several dark burgundy thorns at his chest. Gris was thrown back against the door. He let out a groan of pain, and when he looked down at his chest he saw the spines vanishing. He didn't stop to check the wounds: he drew his revolver and fired fast, using his other hand to thumb the hammer even quicker. Two shots to the torso, four straight to the forehead. The impact slammed the man into the wall.",
    "Gris advanced, swinging the cylinder out so the casings fell to the floor; he snapped it back into place and six rounds reappeared inside. The man didn't move, but blood poured from his chest and soaked his shirt. Gris stepped closer and watched the bullet holes close at a frightening speed. The man had a long, pale face, and judging by the length of his legs he had to be over six foot three.",
    "Gris got ready to fire again, but the body burst into a swarm of insects that struck him and knocked the revolver from his hand. The man in the suit re-formed beside the other armchair, still bloodied but already healed. Standing now, his frame was clear: far too thin, almost anorexic, though strong in the shoulders and arms. His jet-black hair stood out against his pale skin, but what drew the eye were his eyes, an intense violet. He looked at Gris with disappointment.",
    "\"Is that how you welcome guests?\"",
    "Gris stared at him without moving. Who was this? How had he survived those shots? How had he turned into insects? He had faced bigger beasts, but this one looked like a simple man: eccentric, but simple. It seemed his calls for attention were starting to work.",
    "\"Guests usually knock and wait for permission to come in. I think you skipped a few rules to qualify as a 'guest,'\" Gris answered, dragging over a stool to sit. \"Also, people tend to get scared when they find a stranger sitting in their armchair.\"",
    "\"You don't seem very scared.\"",
    "\"You're dressed like a tomato.\"",
    "\"And what's that supposed to mean?\"",
    "\"That for one of the Lords of Blood, you're pretty disappointing. Then again, it looks like my efforts to reach you finally paid off.\"",
    "\"Yes, well, we don't usually receive ordinary citizens, but you're something different, aren't you, Nerenk?\"",
    "Gris looked at him. The man was smiling, malicious. That name hadn't been spoken in many years, and that made him dangerous. Gris drew his other revolver and unloaded a barrage into him. When the bullets ran out, he dumped the casings, conjured new rounds, and kept firing without waiting for the man to rise. He repeated it twice more, then waited. After a while the man lifted his head and stretched his neck; the bullet holes pushed the slugs out onto the floor as they closed. He looked at Gris, indignant.",
    "\"A second gun? Seriously?\" He clutched his clothes. \"Do you know how much I loved this shirt? Someone special gave it to me.\"",
    "Gris shrugged.",
    "\"You have to be prepared.\"",
    "[…]",
    "\"Well,\" said the man, rising with a small bow in greeting. \"Now that the proper introductions are made, I'd like to invite you to dinner with my whole family, if you promise me one thing.\"",
    "\"Introductions?\"",
    "\"Well, I know your name, and twenty-four shots can almost count as a handshake.\""
   ]
  }
 },
 {
  "id": "gris-2",
  "obra": "gris",
  "titulo": {
   "es": "La puerta de servicio",
   "en": "The Service Door"
  },
  "ref": {
   "es": "Cap. 5",
   "en": "Ch. 5"
  },
  "texto": {
   "es": [
    "Se plantó delante de la inmensa puerta. Si no fuera porque había visto a Dhigle, pensaría que estos «dioses» eran gigantes. Estiró la mano hacia la aldaba y, al posar los dedos, vio que tenía forma de luna, pero solo la mitad: no daba toda la vuelta. Golpeó varias veces con la media luna. Sintió cómo el eco rebotaba por todo el interior de la casa y le subía desde los pies hasta la coronilla. Todo su cuerpo se estremeció; de no ser porque estaba hueco, habría pensado que era miedo.",
    "Unos minutos después sonó un crujido. Gris se alejó un poco y la puerta comenzó a abrirse, lenta. El gigantesco bloque de metal se quedó a medio abrir; hubo un tirón para tratar de continuar, pero no fue fructífero.",
    "—¿Me das una mano? —dijo una voz desde dentro de la casa.",
    "Gris se quedó mirando. No se movió.",
    "—Vamos, hace años que esta puerta no se abre.",
    "—¿Y por dónde suelen salir los inquilinos que viven en esta casa?",
    "—Los que salen lo hacen por la puerta de servicio, y a veces por la ventana.",
    "—Puedo entrar por la de servicio, si le parece más cómodo.",
    "—Bien pensado, está allí, a la derecha —dijo la voz, mientras una mano se asomaba para señalar. La piel tenía un tinte casi blanco y una forma esquelética, con manchas verdes y violetas repartidas por la carne. Parecía podrida—. Ve, te abriré esa puerta.",
    "Tras decir eso, el portón se cerró poco a poco. Gris miró hacia un costado en busca de la puerta y, en el medio de ese barrido, se encontró con uno de los ventanales. Las piedras que sostenían los cristales tenían marcas de desgaste, como si las pisaran con frecuencia. Se acercó, dio un salto y empezó a escalar. Se puso en cuclillas en el borde, intentó abrirla, pero no fue fructífero. Se quedó allí, quieto, pensando.",
    "Dentro, la casa estaba sumida en la oscuridad; parecía que cada rincón se ocultaba de la luz y se aferraba al silencio. No había ruido de nada: ni una gota, ni una brisa, ni pasos, ni palabras. Un estallido inundó la serenidad del lugar. El estruendo estremeció toda la casa y los cristales cayeron por el suelo generando réplicas del primer ruido. Se oyó un grito cerca.",
    "—¡¿Qué haces?! —gritó la voz, recuperándose del susto—. Dije que te abriría la puerta de servicio.",
    "Gris se asomó por el ventanal roto, se agachó para pasar y miró hacia el fondo de la casa.",
    "—¿Ustedes saben lo que es la luz? Se ve muy poco —preguntó mientras saltaba al piso. Cayó sin hacer ruido: una gran alfombra amortiguó el golpe.",
    "—Ahora tengo más trabajo que hacer, gracias —exclamó la voz desde la sombra.",
    "—De nada, encantado de ayudar.",
    "—Estaba siendo sarcástico.",
    "—Oh, ¿tiene permitido mentir? ¿Acaso los dioses no deberían ser el ejemplo puro de la humanidad?",
    "—¿Dioses? Solo soy un simple sirviente. Me dijeron que vendría una persona; de haber sabido que romperías parte de la infraestructura, te habría recibido con una escopeta y te habría disparado apenas tocaste la puerta.",
    "—Buena táctica: dispara primero, pregunta después."
   ],
   "en": [
    "He planted himself in front of the enormous door. If he hadn't seen Dhigle, he would have thought these \"gods\" were giants. He reached for the knocker and, as his fingers touched it, saw it was shaped like a moon, but only half of one: the curve didn't close. He struck the door several times with the half-moon. He felt the echo bounce through the whole house and climb from his feet to the crown of his head. His whole body shuddered; if he hadn't been hollow, he would have called it fear.",
    "A few minutes later there was a creak. Gris stepped back and the door began to open, slowly. The giant slab of metal stopped halfway; there was a tug, as if it were trying to go on, but it didn't get anywhere.",
    "\"Could you give me a hand?\" said a voice from inside the house.",
    "Gris stared. He didn't move.",
    "\"Come on, this door hasn't opened in years.\"",
    "\"And how do the people who live in this house usually get out?\"",
    "\"The ones who leave do it through the service door. Sometimes through the window.\"",
    "\"I can come in through the service door, if that's more convenient.\"",
    "\"Good thinking. It's over there, on the right,\" said the voice, as a hand reached out to point. The skin was almost white and the shape skeletal, with green and violet blotches spread across the flesh. It looked rotten. \"Go on, I'll open that door for you.\"",
    "With that, the gate swung slowly shut. Gris looked to the side for the door and, in the middle of that sweep, spotted one of the windows. The stones holding the glass were worn, as if stepped on often. He went over, jumped, and started to climb. He crouched on the sill and tried to open it, but it didn't work. He stayed there, still, thinking.",
    "Inside, the house was drowned in darkness; every corner seemed to hide from the light and cling to the silence. Not a sound: not a drop, not a breeze, not footsteps, not words. A blast flooded the calm of the place. The roar shook the whole house, and glass fell across the floor in echoes of the first noise. A shout came from close by.",
    "\"What are you doing?!\" the voice cried, recovering from the shock. \"I said I'd open the service door for you.\"",
    "Gris looked in through the broken window, ducked down to climb through, and peered toward the back of the house.",
    "\"Do you people know what light is? You can barely see,\" he asked as he dropped to the floor. He landed without a sound: a great rug cushioned the fall.",
    "\"Now I have more work to do. Thanks,\" the voice said from the shadows.",
    "\"Don't mention it. Happy to help.\"",
    "\"I was being sarcastic.\"",
    "\"Oh, so you're allowed to lie? Shouldn't gods be the pure example of humanity?\"",
    "\"Gods? I'm just a simple servant. They told me someone would be coming. If I'd known you'd wreck part of the building, I'd have greeted you with a shotgun and shot you the moment you knocked.\"",
    "\"Good tactic: shoot first, ask questions later.\""
   ]
  }
 },
 {
  "id": "alice-3",
  "obra": "alice",
  "titulo": {
   "es": "Ese nombre desapareció junto a la última campanada",
   "en": "That Name Vanished With the Last Bell"
  },
  "ref": {
   "es": "inicio",
   "en": "opening"
  },
  "texto": {
   "es": [
    "Era de tarde, pero, como solía pasar en gran parte de las islas del Reino Unido, estaba nublado; parecía que el destino quisiera darle a este asunto un color más siniestro del que ya tenía. La larga caminata por el pasillo principal del establecimiento era interminablemente tenebrosa. Los azulejos blancos y negros, típicos de estos lugares, parecían sacados de un cuento. Los guardias, con uniformes azules tan gastados que parecían grises, se mantenían atentos mientras de las celdas llegaban voces y, cada tanto, algún golpe contra una puerta. Y, como si fuera poco, varias luces titilaban, casi como si se hubieran esforzado para que la gente se mantuviera lejos de estos lugares. En sus casi veinticinco años de carrera como psicóloga, ya se había preguntado varias veces si un «hospital psiquiátrico» cumplía alguna función aparte de atormentar a la gente.",
    "Los guardias que la acompañaban se detuvieron en una de las últimas puertas del pasillo. Claro: no podía estar al principio, para no tener que recorrer todo el lugar; era necesario que quedara claro que esto era «peligroso». […]",
    "La sala era, por algún motivo, de forma hexagonal. Una mesa de metal en el medio, una pequeña lámpara que colgaba de un cable oscuro muy finito, y al fondo una ventana con barrotes por la que no se veía gran cosa: un poco de llanura y, a lo lejos, algo de mar. Había dos sillas de madera. En una de ellas estaba la niña a la que se había condenado a muerte. […]",
    "Cuando los guardias cerraron la puerta de metal, la chica la estaba mirando directo a los ojos. Era linda, rubia, de iris celeste y piel muy pálida; se la veía algo desnutrida, pero era una de esas niñas que todo el mundo amaría. Claro que estaba en un manicomio.",
    "—Buenos días, Alicia. Soy la doctora…",
    "—Ese no es mi nombre —contestó secamente la chica.",
    "—En los documentos figuras con ese nombre. —Sacó unos papeles del bolso y le mostró una ficha con todos sus datos—. ¿Ves? Dice «Alicia».",
    "—Ese nombre desapareció junto a la última campanada —dijo, dándose la vuelta para mirar por la ventana.",
    "—Para el juez, para el estrado y para el público serás Alicia, pero en esta charla puedo llamarte como quieras.",
    "—¿Eso es esto? ¿Una charla? Ya leí la sentencia.",
    "—La que leíste es preliminar. Se me concedió a mí la última palabra: puedo cambiar lo que suceda, niña.",
    "Pareció que esas palabras le llamaban la atención, porque la chica se volvió hacia ella con una mirada intrigada que le habría dado miedo a cualquiera que no conociera el contexto. Incluso a ella, que sí lo conocía, le dio un escalofrío.",
    "—Entonces, doctora, viene a salvar al «alma descarriada del condado». Leí los diarios: todos en Chester piensan que estoy loca.",
    "—Lo que yo ponga en este papel depende de ti. No vengo ni a salvar ni a condenar a nadie.",
    "—Si no ayuda, ¿para qué es psicóloga? ¿Para qué sirven los doctores?",
    "—«Doctor» es solo un título. Soy psicóloga, y mi trabajo es que entiendas cómo ayudarte. No puedo simplemente sacarte los problemas de encima. ¿Por qué crees que se prohibió la lobotomía?",
    "—Porque era una manera aburrida de matar gente —respondió, jugando con los pies; casi parecía que sonreía."
   ],
   "en": [
    "It was afternoon, but, as was common across much of the British Isles, the sky was overcast, as if fate wanted to give this affair an even more sinister color than it already had. The long walk down the main corridor of the institution was endlessly dreadful. The black-and-white tiles, typical of these places, looked like something out of a storybook. The guards, in blue uniforms so worn they looked gray, stayed on alert while voices drifted from the cells and, every so often, a blow against a door. And as if that weren't enough, several lights flickered, almost as if someone had worked hard to keep people away from places like this. In her nearly twenty-five years as a psychologist she had asked herself more than once whether a \"psychiatric hospital\" served any purpose beyond tormenting people.",
    "The guards escorting her stopped at one of the last doors in the corridor. Of course: it couldn't be near the entrance, or she wouldn't have had to walk the whole place; it had to be made clear that this was \"dangerous.\" […]",
    "The room was, for some reason, hexagonal. A metal table in the middle, a small lamp hanging from a very thin dark cord, and at the back a barred window that showed little: a stretch of plain and, far off, a bit of sea. There were two wooden chairs. In one sat the girl who had been sentenced to death. […]",
    "When the guards shut the metal door, the girl was looking straight into her eyes. She was pretty, blonde, with pale blue irises and very pale skin; she looked a little underfed, but she was one of those girls everyone would love. Of course, she was in an asylum.",
    "\"Good morning, Alice. I'm Doctor…\"",
    "\"That's not my name,\" the girl said curtly.",
    "\"That's the name on your papers.\" She took some documents from her bag and showed her a file with all her details. \"See? It says 'Alice.'\"",
    "\"That name vanished with the last bell,\" she said, turning to look out the window.",
    "\"For the judge, for the court, and for the public, you'll be Alice. But in this conversation I can call you whatever you like.\"",
    "\"Is that what this is? A conversation? I've already read the sentence.\"",
    "\"What you read was preliminary. I've been granted the last word. I can change what happens, child.\"",
    "It seemed those words caught her attention, because the girl turned toward her with an intrigued look that would have frightened anyone who didn't know the context. Even the doctor, who did, felt a chill.",
    "\"So, Doctor, you've come to save the 'wayward soul of the county.' I read the papers: everyone in Chester thinks I'm mad.\"",
    "\"What I write on this paper depends on you. I'm not here to save anyone or to condemn anyone.\"",
    "\"If you don't help, what's a psychologist for? What are doctors for?\"",
    "\"'Doctor' is only a title. I'm a psychologist, and my job is for you to understand how to help yourself. I can't just take your problems away. Why do you think lobotomy was banned?\"",
    "\"Because it was a boring way to kill people,\" she answered, swinging her feet; she almost seemed to smile."
   ]
  }
 },
 {
  "id": "alice-4",
  "obra": "alice",
  "titulo": {
   "es": "Los panqueques no tenían miel",
   "en": "The Pancakes Had No Honey"
  },
  "ref": {
   "es": "",
   "en": ""
  },
  "texto": {
   "es": [
    "—¿Vas a llegar a cómo conociste a tu amigo, o vas a hacer una reconstrucción de todo lo que comiste ese día?",
    "—Calla, tengo que poner en situación. Y ese día no comí porque los panqueques no tenían miel. ¡¿Cómo no van a tener miel?! —hizo una pausa para tomar aire—. Bueno, como decía…",
    "Las flores ya cubrían gran parte del jardín, de muchos colores. Mis favoritas eran las azules; no tengo nada en contra de las rojas y las amarillas, pero las azules eran más simpáticas.",
    "Ese mismo día trágico, en que los panqueques no tenían miel, estaba yo sentada en el borde del balcón. La piedra era dura, como toda la casona: gris, de piedra. De noche daba miedo; bueno, a mí me daba miedo de día, porque de noche estaba oscuro y no la podía ver. Nunca entendí por qué la gente le tiene miedo a la oscuridad: si no lo ves, ¿a qué le puedes tener miedo? Piénsalo. ¿Qué es más tenebroso: un loco con un machete de noche, acechando, o alguien que se levanta temprano para matar? Quién se atrevería a tal cosa, levantarse temprano. Esos son los que dan miedo."
   ],
   "en": [
    "\"Are you going to get to how you met your friend, or are you going to give me a reconstruction of everything you ate that day?\"",
    "\"Hush, I have to set the scene. And that day I didn't eat because the pancakes had no honey. How can pancakes not have honey?!\" She paused to catch her breath. \"Anyway, as I was saying…\"",
    "The flowers already covered much of the garden, in lots of colors. My favorites were the blue ones; I've got nothing against the red and the yellow, but the blue ones were friendlier.",
    "That same tragic day, the day the pancakes had no honey, I was sitting on the edge of the balcony. The stone was hard, like the whole house: gray, made of stone. At night it was scary; well, to me it was scary in the daytime, because at night it was dark and I couldn't see it. I never understood why people are afraid of the dark: if you can't see it, what is there to be afraid of? Think about it. What's scarier: a madman with a machete at night, lurking, or someone who gets up early to kill? Who would dare do such a thing, getting up early? Those are the ones to fear."
   ]
  }
 },
 {
  "id": "alice-5",
  "obra": "alice",
  "titulo": {
   "es": "¿Puedes decirme hacia dónde tengo que ir?",
   "en": "Would You Tell Me Which Way I Ought to Go?"
  },
  "ref": {
   "es": "",
   "en": ""
  },
  "texto": {
   "es": [
    "—Es una buena persona —dijo una voz.",
    "—¿Quién dijo eso? —preguntó Alicia, sorprendida.",
    "—La única voz que siempre te sigue, querida.",
    "—¿Cheshire?",
    "—El mismo.",
    "—¿Cómo llegaste hasta aquí? —Se acercó a los barrotes y alcanzó a distinguir vagamente su cara; tampoco había mucho más que ver.",
    "—Fue complicado, pero siempre me las apaño. Perdón por todo lo que pasó; no pensé que se descontrolara tanto.",
    "—No es tu culpa, yo tomé mi decisión. —Se quedó en silencio un rato—. ¿Crees que la doctora es buena?",
    "—El bien y el mal son puntos de vista, pero sé que ella trata de ayudarte. Puedes confiar en lo que hace.",
    "—Antes de irse me dijo que era mejor que aprendiera a parchar mi pasado, a sanar, a no esconderme de él.",
    "—Tiene razón.",
    "—Puede, pero ¿cómo? ¿Qué camino tengo que seguir? Estoy perdida, Cheshire.",
    "—¿Y quién no lo está?",
    "—¿Puedes decirme hacia dónde tengo que ir?",
    "—Eso, querida, depende de adónde quieras llegar.",
    "—Es igual, mientras esté mejor.",
    "—Entonces no importa qué camino tomes.",
    "—No tiene sentido. Tiene que haber algún lugar mejor.",
    "—Si no lo imaginas, nunca podrás llegar a nada. Si no crees que puedes llegar… —Mientras decía esto, comenzó a desaparecer—. Tengo que irme, querida. Te deseo suerte en tu camino.",
    "—Espera, ¿volverás?",
    "—Sí. Siempre estaré cuando me necesites.",
    "Y desapareció por completo."
   ],
   "en": [
    "\"She's a good person,\" said a voice.",
    "\"Who said that?\" Alice asked, startled.",
    "\"The only voice that always follows you, dear.\"",
    "\"Cheshire?\"",
    "\"The very same.\"",
    "\"How did you get in here?\" She went to the bars and could just make out his face; there wasn't much more to see.",
    "\"It was complicated, but I always manage. I'm sorry about everything that happened; I didn't think it would get so out of hand.\"",
    "\"It isn't your fault. I made my own choice.\" She was quiet for a while. \"Do you think the doctor is good?\"",
    "\"Good and bad are points of view, but I know she's trying to help you. You can trust what she does.\"",
    "\"Before she left she told me it was better to learn to patch up my past, to heal, not to hide from it.\"",
    "\"She's right.\"",
    "\"Maybe. But how? Which road should I take? I'm lost, Cheshire.\"",
    "\"And who isn't?\"",
    "\"Can you tell me which way I ought to go?\"",
    "\"That, dear, depends on where you want to get to.\"",
    "\"It doesn't matter, as long as I'm better off.\"",
    "\"Then it doesn't matter which road you take.\"",
    "\"That makes no sense. There must be somewhere better.\"",
    "\"If you can't imagine it, you'll never get anywhere. If you don't believe you can get there…\" As he said this, he began to fade. \"I have to go, dear. I wish you luck on your way.\"",
    "\"Wait, will you come back?\"",
    "\"Yes. I'll always be here when you need me.\"",
    "And he vanished completely."
   ]
  }
 }
];
