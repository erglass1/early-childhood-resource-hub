// caring.js
// Caring for Our World (Cuidando nuestro mundo)
// Projects: All About Birds, Bug Safari, The Story of Water
// Load AFTER extra-projects.js, our-senses.js, and rhythms.js. Uses push so it never overwrites other files.

window.EXTRA_PROJECTS = window.EXTRA_PROJECTS || [];
window.EXTRA_PROJECTS.push(

  /* ==========================================================
     1. ALL ABOUT BIRDS / TODO SOBRE LAS AVES
     ========================================================== */
  {
    id: "all-about-birds",
    area: "caring",
    name: { en: "All About Birds", es: "Todo sobre las aves" },
    description: {
      en: "This project invites young learners to explore the fascinating world of birds through observation, storytelling, creative building, and community engagement. Children will learn about bird characteristics, habitats, songs, and the importance of conservation. Through hands-on activities and real-world connections, the project fosters curiosity, creativity, and environmental awareness. Colombia has the most biodiverse population of birds in the world! This makes our country an ideal setting to inspire children to appreciate and protect these incredible species.",
      es: "Este proyecto invita a los jóvenes a explorar el fascinante mundo de las aves a través de la observación, la narración, la construcción creativa y la participación comunitaria. Los niños aprenderán sobre las características de las aves, sus hábitats, sus cantos y la importancia de la conservación. A través de actividades prácticas y conexiones con el mundo real, el proyecto fomenta la curiosidad, la creatividad y la conciencia ambiental. ¡Colombia tiene la población de aves más biodiversa del mundo! Esto convierte a nuestro país en un entorno ideal para inspirar a los niños a apreciar y proteger estas increíbles especies."
    },
    drivingQuestions: {
      en: [
        "Why do birds have feathers and not hair?",
        "How do birds fly? Do all birds fly?",
        "Where do birds live and why do they choose those places?",
        "Why do birds come in so many colors and sizes?",
        "What do birds eat and how do they get their food?",
        "What would happen if there were no birds in our neighborhood?"
      ],
      es: [
        "¿Por qué los pájaros tienen plumas y no pelo?",
        "¿Cómo vuelan los pájaros? ¿Todos los pájaros vuelan?",
        "¿Dónde viven los pájaros y por qué eligen esos lugares?",
        "¿Por qué los pájaros tienen tantos colores y tamaños?",
        "¿Qué comen los pájaros y cómo consiguen su comida?",
        "¿Qué pasaría si no hubiera pájaros en nuestro barrio?"
      ]
    },
    activities: [
      {
        title: { en: "Bird Watching Around the Campus", es: "Observación de aves alrededor del campus" },
        ages: { en: "1–5 years", es: "1–5 años" },
        younger: {
          en: "Take younger children on a short walk or look out the window to spot birds. Use simple prompts like “Do you see a bird?” or “What color is it?” Encourage pointing and naming colors or sounds to build attention and early vocabulary, while connecting children to nature through a calm, daily routine.",
          es: "Lleva a los niños pequeños a dar un paseo corto o mira por la ventana para ver aves. Usa indicaciones sencillas como “¿Ves un pájaro?” o “¿De qué color es?” Fomenta señalar y nombrar colores o sonidos para desarrollar la atención y el vocabulario inicial, mientras conectas a los niños con la naturaleza a través de una rutina diaria tranquila."
        },
        resources: {
          en: ["Binoculars", "Paper and notebook", "Crayons or colored pencils"],
          es: ["Binoculares", "Papel y cuaderno", "Crayones o lápices de colores"]
        },
        goals: {
          en: "Develop curiosity and observation skills in children; develop scientific inquiry; foster awareness of the environment.",
          es: "Desarrollar la curiosidad y las habilidades de observación infantil; desarrollar la indagación científica; fomentar la conciencia ambiental."
        },
        steps: {
          en: [
            "Organize an outdoor walk on campus.",
            "Have children observe the birds: What colors do they have? What sounds do they make? What are they doing?",
            "Have children draw what they see and share it with the group.",
            "Use any of the guiding questions to extend the activity: Do all birds fly? Why do birds have feathers and not hair? Where do birds get their food?"
          ],
          es: [
            "Organiza una caminata al aire libre en el campus.",
            "Haz que los niños observen las aves: ¿Qué colores tienen? ¿Qué sonidos hacen? ¿Qué están haciendo?",
            "Pide a los niños que dibujen lo que ven y lo compartan con el grupo.",
            "Usa cualquiera de las preguntas orientadoras para ampliar la actividad: ¿Todas las aves vuelan? ¿Por qué las aves tienen plumas y no pelo? ¿De dónde obtienen su alimento las aves?"
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: emergent inquiry; the environment as third teacher through outdoor observation.",
            "Nature-Based: experiential learning fosters ecological awareness and resilience.",
            "Montessori: structured independence in observing and recording details.",
            "Play-Based Learning: wonder and delight in spotting birds and sharing discoveries.",
            "Making Learning Visible: document observations with drawings and group reflections.",
            "Honoring Choice and Agency: children choose which birds to draw and which questions to explore."
          ],
          es: [
            "Reggio Emilia: indagación emergente; el ambiente como tercer maestro a través de la observación al aire libre.",
            "Educación Basada en la Naturaleza: el aprendizaje experiencial fomenta la conciencia ecológica y la resiliencia.",
            "Montessori: independencia estructurada en la observación y el registro de detalles.",
            "Aprendizaje Basado en el Juego: asombro y alegría al observar aves y compartir descubrimientos.",
            "Hacer Visible el Aprendizaje: documentar observaciones con dibujos y reflexiones grupales.",
            "Honrar la Elección y la Agencia: los niños eligen qué aves dibujar y qué preguntas explorar."
          ]
        }
      },
      {
        title: { en: "Read a Book and Create Your Own Story", es: "Lee un libro y crea tu propia historia" },
        ages: { en: "1–5 years", es: "1–5 años" },
        younger: {
          en: "Choose a sturdy board book with big, colorful bird pictures. After reading together, invite children to pick a favorite bird and imitate its sound. Instead of writing, let them decorate paper with bird stickers or stamps. This sensory approach supports language development and creativity in a playful way.",
          es: "Elige un libro de cartón resistente con grandes y coloridas imágenes de pájaros. Después de leer juntos, invita a los niños a elegir un pájaro favorito e imitar su sonido. En lugar de escribir, déjales decorar el papel con pegatinas o sellos de pájaros. Este enfoque sensorial apoya el desarrollo del lenguaje y la creatividad de forma lúdica."
        },
        resources: {
          en: ["Book about birds", "Paper", "Crayons or colored pencils", "Stickers or stamps (for younger children)"],
          es: ["Libro sobre aves", "Papel", "Crayones o lápices de colores", "Pegatinas o sellos (para niños pequeños)"]
        },
        goals: {
          en: "Encourage imagination and language development; strengthen comprehension skills; introduce narrative structure.",
          es: "Fomentar la imaginación y el desarrollo del lenguaje; fortalecer las habilidades de comprensión; introducir la estructura narrativa."
        },
        steps: {
          en: [
            "Select a book about birds.",
            "Pose a question related to the book, for example: What if the bird were your friend? Imagine you are a bird flying over the city. What do you see?",
            "Each child writes a story and illustrates it. The story can take the form of a comic book.",
            "Make a mural with all the stories."
          ],
          es: [
            "Selecciona un libro sobre aves.",
            "Propón una pregunta relacionada con el libro, por ejemplo: ¿Y si el pájaro fuera tu amigo? Imagina que eres un pájaro volando sobre la ciudad. ¿Qué ves?",
            "Cada niño escribe una historia e ilustra. La historia puede tomar la forma de un cómic.",
            "Haz un mural con todas las historias."
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: project-based inquiry; stories emerge from children’s interpretations.",
            "Waldorf: imaginative play and rhythm through storytelling rituals.",
            "Play-Based Learning: joyful engagement in creating and illustrating stories.",
            "Individual Expression: multiple languages of learning: art, writing, and oral storytelling.",
            "Bilingualism: encourage writing or labeling in two languages for cultural connection.",
            "Making Learning Visible: display stories in a mural for collective appreciation."
          ],
          es: [
            "Reggio Emilia: indagación basada en proyectos; las historias surgen de las interpretaciones de los niños.",
            "Waldorf: juego imaginativo y ritmo a través de rituales de narración.",
            "Aprendizaje Basado en el Juego: participación alegre en la creación e ilustración de historias.",
            "Expresión Individual: múltiples lenguajes de aprendizaje: arte, escritura y narración oral.",
            "Bilingüismo: fomentar la escritura o el etiquetado en dos idiomas para la conexión cultural.",
            "Hacer Visible el Aprendizaje: exponer las historias en un mural para la apreciación colectiva."
          ]
        }
      },
      {
        title: { en: "Build a Bird House or Nest", es: "Construye una casita o nido para pájaros" },
        ages: { en: "2–5 years", es: "2–5 años" },
        younger: {
          en: "Provide soft materials like yarn, cotton balls, and paper strips in a basket. Let children explore textures and place items inside to create a simple nest. Add a pretend egg and encourage gentle care: “Let’s keep the egg safe.” This activity promotes fine motor skills and introduces empathy through role play.",
          es: "Proporciona materiales suaves como lana, bolas de algodón y tiras de papel en una cesta. Deja que los niños exploren texturas y coloquen objetos dentro para crear un nido sencillo. Añade un huevo imaginario y fomenta el cuidado delicado: “Vamos a mantener el huevo seguro.” Esta actividad promueve la motricidad fina e introduce la empatía a través del juego de roles."
        },
        resources: {
          en: ["Twigs, leaves, bits of yarn, shredded paper", "Non-toxic glue", "Paper plate as a base", "Plastic eggs of different sizes"],
          es: ["Ramitas, hojas, trozos de hilo, papel triturado", "Pegamento no tóxico", "Plato de papel como base", "Huevos de plástico de diferentes tamaños"]
        },
        goals: {
          en: "Understand how birds use natural materials; encourage collaboration; explore engineering concepts (structure, stability, material choice); practice fine motor skills.",
          es: "Entender cómo las aves utilizan materiales naturales; fomentar la colaboración; explorar conceptos de ingeniería (estructura, estabilidad, elección de materiales); practicar habilidades motoras finas."
        },
        steps: {
          en: [
            "Show examples of different nests (in trees, in rocks, on the ground, etc.).",
            "Have each group of children draw its own plan for the nest. Ask: What bird lives in this nest?",
            "Review the plans and think about materials.",
            "Invite children to build nests.",
            "Extend the activity by asking children how birds care for their eggs. Bring plastic eggs of different sizes and place them in the nests."
          ],
          es: [
            "Muestra ejemplos de diferentes nidos (en árboles, rocas, en el suelo, etc.).",
            "Que cada grupo de niños dibuje su propio plan para el nido. Pregunta: ¿Qué ave vive en este nido?",
            "Revisa los planos y piensa en los materiales.",
            "Invita a los niños a construir nidos.",
            "Amplía la actividad preguntando cómo cuidan las aves sus huevos. Trae huevos de plástico de diferentes tamaños y colócalos en sus nidos."
          ]
        },
        pedagogy: {
          en: [
            "Constructionism: learning by making and tinkering with real materials.",
            "Montessori: practical life skills through planning and building.",
            "Nature-Based: natural materials connect children with sustainability.",
            "Play-Based Learning: active engagement and imaginative role play with nests and eggs.",
            "Environment as Third Teacher: a workshop space designed to provoke creativity.",
            "Making Learning Visible: document plans and finished nests for portfolios."
          ],
          es: [
            "Construccionismo: aprender haciendo y experimentando con materiales reales.",
            "Montessori: habilidades prácticas de vida mediante la planificación y la construcción.",
            "Basado en la Naturaleza: usar materiales naturales para conectar con la sostenibilidad.",
            "Aprendizaje Basado en el Juego: participación activa y juego imaginativo con nidos y huevos.",
            "El Ambiente como Tercer Maestro: un espacio de taller diseñado para provocar creatividad.",
            "Hacer Visible el Aprendizaje: documentar planes y nidos terminados para portafolios."
          ]
        }
      },
      {
        title: { en: "Sort Birds by Color and Size", es: "Clasifica las aves por color y tamaño" },
        ages: { en: "1–5 years", es: "1–5 años" },
        younger: {
          en: "Use large, colorful bird cards or toys. Start with two colors, like red and blue, and let children group them. Celebrate with a simple song after sorting. This playful activity introduces early math concepts and visual discrimination in a hands-on way.",
          es: "Utiliza tarjetas grandes y coloridas de aves o juguetes. Empieza con dos colores, como rojo y azul, y deja que los niños los agrupen. Celebra con una canción sencilla después de ordenar. Esta actividad lúdica introduce conceptos matemáticos tempranos y la discriminación visual de forma práctica."
        },
        resources: {
          en: ["Picture cards of birds"],
          es: ["Tarjetas con imágenes de aves"]
        },
        goals: {
          en: "Introduce math concepts (sorting and grouping); introduce data representation.",
          es: "Introducir conceptos matemáticos (ordenación y agrupación); introducir la representación de datos."
        },
        steps: {
          en: [
            "Print cards with different kinds of birds (from open educational resources).",
            "Ask children what they notice about the birds. What is different?",
            "Form small groups and ask children to group the birds in different ways: by color (red, blue, green) or by size (big, medium, small).",
            "Make a simple chart on paper with the groups."
          ],
          es: [
            "Imprime tarjetas con diferentes tipos de aves (desde recursos educativos abiertos).",
            "Pregunta a los niños qué notan de los pájaros. ¿Qué es diferente?",
            "Forma pequeños grupos y pide a los niños que agrupen las aves de diferentes maneras: por color (rojo, azul, verde) o por tamaño (grande, mediano, pequeño).",
            "Haz un gráfico sencillo en papel con los grupos."
          ]
        },
        pedagogy: {
          en: [
            "Montessori: sequenced classification promotes logical thinking and independence.",
            "Reggio Emilia: inquiry-based grouping and discussion of differences.",
            "Play-Based Learning: collaborative sorting sparks joy and social interaction.",
            "Complementary Curriculum: explicit presentation with responsive scaffolding.",
            "Making Learning Visible: create charts and display group work."
          ],
          es: [
            "Montessori: la clasificación secuenciada promueve el pensamiento lógico y la independencia.",
            "Reggio Emilia: agrupación basada en la indagación y discusión de diferencias.",
            "Aprendizaje Basado en el Juego: la clasificación colaborativa despierta alegría e interacción social.",
            "Currículo Complementario: presentación explícita con andamiaje receptivo.",
            "Hacer Visible el Aprendizaje: crear gráficos y mostrar el trabajo grupal."
          ]
        }
      },
      {
        title: { en: "Connect With a Local Organization to Learn About City Birds", es: "Contacta con una organización local para saber más sobre las aves de la ciudad" },
        ages: { en: "1–5 years", es: "1–5 años" },
        younger: {
          en: "Invite a guest to bring a bird puppet or photo instead of giving a long talk. Keep the interaction short and sensory-based. For example, children can touch feathers or listen to bird sounds. This builds community connection and curiosity in a developmentally appropriate way.",
          es: "Invita a un colaborador a traer un títere o una foto de pájaro en lugar de dar una charla larga. Mantén la interacción corta y basada en los sentidos. Por ejemplo, los niños pueden tocar plumas o escuchar los sonidos de los pájaros. Esto fomenta la conexión comunitaria y la curiosidad de una manera adecuada para su desarrollo."
        },
        resources: {
          en: ["Information about the partner organization", "Open educational resource materials about birds", "Bird puppets", "Feathers", "Audio equipment"],
          es: ["Información sobre la organización asociada", "Materiales de recursos educativos abiertos sobre aves", "Títeres de aves", "Plumas", "Equipo de audio"]
        },
        goals: {
          en: "Build awareness, empathy, and responsibility by helping children understand that birds need care and protection; connect with the wider community by learning about organizations that care for different species; develop inquiry skills by encouraging children to ask many questions.",
          es: "Fomentar la conciencia, la empatía y la responsabilidad, ayudando a los niños a comprender que las aves necesitan cuidado y protección; conectar con la comunidad en general conociendo organizaciones dedicadas a cuidar diferentes especies, incluidas las aves; desarrollar habilidades de indagación animando a los niños a hacer muchas preguntas."
        },
        steps: {
          en: [
            "Contact local organizations in the city and invite them to visit the center: 1) the Sociedad Antioqueña de Ornitología (SAO), dedicated to studying and protecting birds in Antioquia; 2) the Parque de Conservación in Medellín, formerly the city zoo, now a sanctuary focused on rehabilitating and protecting endangered species, including birds.",
            "Use driving questions to organize the visit and model curiosity for children. Examples: Where do birds live? Why do they need our help? What would happen if there were no birds in our neighborhood? Why do birds have feathers and not hair?"
          ],
          es: [
            "Contacta con organizaciones locales de la ciudad e invítalas a visitar el centro: 1) la Sociedad Antioqueña de Ornitología (SAO), dedicada al estudio y protección de las aves en Antioquia; 2) el Parque de Conservación en Medellín, antes zoológico de la ciudad y hoy un santuario dedicado a la rehabilitación y protección de especies en peligro de extinción, incluidas las aves.",
            "Usa preguntas orientadoras para organizar la visita y modela curiosidad para los niños. Ejemplos: ¿Dónde viven los pájaros? ¿Por qué necesitan nuestra ayuda? ¿Qué pasaría si no hubiera pájaros en nuestro barrio? ¿Por qué los pájaros tienen plumas y no pelo?"
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: project-based inquiry through real-world experts.",
            "Nature-Based: outdoor learning and conservation awareness.",
            "Play-Based Learning: role play and imitation during interactive sessions.",
            "Complementary Curriculum: compelling materials and guided questioning.",
            "Honoring Choice and Agency: children ask their own questions and share reflections.",
            "Making Learning Visible: document the visit with photos and children’s comments."
          ],
          es: [
            "Reggio Emilia: indagación basada en proyectos con expertos del mundo real.",
            "Educación Basada en la Naturaleza: aprendizaje al aire libre y conciencia de conservación.",
            "Aprendizaje Basado en el Juego: juego de roles e imitación durante sesiones interactivas.",
            "Currículo Complementario: materiales atractivos y preguntas guiadas.",
            "Honrar la Elección y la Agencia: los niños hacen sus propias preguntas y comparten reflexiones.",
            "Hacer Visible el Aprendizaje: documentar la visita con fotos y comentarios de los niños."
          ]
        }
      },
      {
        title: { en: "Listen to and Record Bird Songs", es: "Escucha y graba cantos de aves" },
        ages: { en: "2–5 years", es: "2–5 años" },
        younger: {
          en: "Play short bird sounds during circle time and ask, “Is it loud or soft?” Invite children to flap their arms like wings or hop like birds. Combining sound with movement makes learning fun and helps younger children develop auditory discrimination and gross motor skills.",
          es: "Toca pequeños sonidos de pájaro durante el círculo y pregunta: “¿Es fuerte o suave?” Invita a los niños a batir los brazos como alas o a saltar como pájaros. Combinar sonido con movimiento hace que aprender sea divertido y ayuda a que los niños más pequeños desarrollen la discriminación auditiva y las habilidades motoras gruesas."
        },
        resources: {
          en: ["Phone or digital recorder", "Instruments (shakers, flute, drum, etc.)"],
          es: ["Teléfono o grabadora digital", "Instrumentos (agitadores, flauta, tambor, etc.)"]
        },
        goals: {
          en: "Develop listening skills; introduce technology as a tool for science (recorder, phone); build an emotional connection to nature.",
          es: "Desarrollar habilidades de escucha; introducir la tecnología como herramienta para la ciencia (grabadora, teléfono); construir una conexión emocional con la naturaleza."
        },
        steps: {
          en: [
            "Take children outside to listen to bird sounds. This can connect to earlier observation activities or visits from local organizations.",
            "If possible, record the sounds and play them back in class.",
            "Ask: Is the sound fast or slow? Is it loud or soft?",
            "Form groups and have children work on their own song.",
            "Extend the activity by organizing a bird song concert performed by the children."
          ],
          es: [
            "Lleva a los niños al aire libre a escuchar los sonidos de los pájaros. Puede relacionarse con actividades de observación previas o con visitas de organizaciones locales.",
            "Si es posible, graba los sonidos y reprodúcelos en clase.",
            "Pregunta: ¿El sonido es rápido o lento? ¿Es fuerte o suave?",
            "Forma grupos y pide a los niños que trabajen en su propia canción.",
            "Amplía la actividad organizando un concierto de cantos de pájaros por parte de los niños."
          ]
        },
        pedagogy: {
          en: [
            "Waldorf: rhythm and sensory-rich experience through sound and movement.",
            "Reggio Emilia: emergent inquiry; the environment as third teacher through soundscapes.",
            "Play-Based Learning: joyful imitation and a collaborative “bird song concert.”",
            "Constructionism: children create their own songs inspired by recordings.",
            "Making Learning Visible: recordings and group compositions displayed or shared.",
            "Individual Expression: music and movement as languages of learning."
          ],
          es: [
            "Waldorf: ritmo y experiencia sensorial rica a través del sonido y el movimiento.",
            "Reggio Emilia: indagación emergente; el ambiente como tercer maestro mediante paisajes sonoros.",
            "Aprendizaje Basado en el Juego: imitación alegre y un “concierto de cantos de aves” colaborativo.",
            "Construccionismo: los niños crean sus propias canciones inspiradas en grabaciones.",
            "Hacer Visible el Aprendizaje: grabaciones y composiciones grupales exhibidas o compartidas.",
            "Expresión Individual: la música y el movimiento como lenguajes de aprendizaje."
          ]
        }
      }
    ]
  },

  /* ==========================================================
     2. BUG SAFARI / SAFARI DE INSECTOS
     ========================================================== */
  {
    id: "bug-safari",
    area: "caring",
    name: { en: "Bug Safari", es: "Safari de insectos" },
    description: {
      en: "Investigate the world of bugs through observation, exploration, and discovery. What roles do different bugs play in our ecosystem? How do they move? What do they look like?",
      es: "Investiga el mundo de los insectos mediante la observación, la exploración y el descubrimiento. ¿Qué papel juegan los diferentes insectos en nuestro ecosistema? ¿Cómo se mueven? ¿Cómo son?"
    },
    drivingQuestions: {
      en: [
        "What kinds of bugs live in our environment?",
        "How do bugs help plants and animals? What role do they play in our ecosystem?",
        "What do bugs eat, and where do they find their food?",
        "How do bugs move?",
        "What kinds of bugs live in different parts of the world?"
      ],
      es: [
        "¿Qué tipo de insectos viven en nuestro entorno?",
        "¿Cómo ayudan los insectos a las plantas y a los animales? ¿Qué papel desempeñan en nuestro ecosistema?",
        "¿Qué comen los bichos y dónde encuentran su comida?",
        "¿Cómo se mueven los bichos?",
        "¿Qué tipos de insectos viven en diferentes partes del mundo?"
      ]
    },
    activities: [
      {
        title: { en: "Nature Walk", es: "Paseo por la naturaleza" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Take a walk outside and look for bugs. Point out colors and shapes, then draw pictures of what you saw.",
          es: "Sal a pasear fuera y busca insectos. Señala colores y formas, luego dibuja imágenes de lo que viste."
        },
        resources: {
          en: ["Bug-collection jars (for observation only)", "Magnifying glasses", "Drawing paper and crayons", "Chart paper for a “Bug Map”"],
          es: ["Frascos para recoger insectos (solo para observación)", "Lupas", "Papel de dibujo y crayones", "Papel grande para el mapa de insectos"]
        },
        goals: {
          en: "Observe bugs in their natural environment; develop observation and recording skills; learn where bugs live and what they look like.",
          es: "Observar insectos en su entorno natural; desarrollar habilidades de observación y registro; aprender dónde viven los insectos y cómo son."
        },
        steps: {
          en: [
            "Go on a nature walk with bug-collection jars (for observation only, then release the bugs).",
            "Use magnifying glasses to look closely at bug features.",
            "Record observations by drawing bugs and noting where they were found (grass, flowers, soil, etc.).",
            "Create a class “Bug Map” showing where different bugs were discovered."
          ],
          es: [
            "Haz un paseo por la naturaleza con frascos para recoger insectos (solo para observación; luego se liberan).",
            "Usa lupas para observar de cerca las características de los insectos.",
            "Registra las observaciones dibujando insectos y anotando dónde se encontraron (hierba, flores, tierra, etc.).",
            "Crea un “Mapa de insectos” de la clase que muestre dónde se descubrió cada insecto."
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: emergent inquiry during the nature walk; the environment as third teacher.",
            "Nature-Based: outdoor experiential learning.",
            "Making Learning Visible: document observations through drawings and maps.",
            "Play-Based Learning: joyful exploration and discovery."
          ],
          es: [
            "Reggio Emilia: indagación emergente durante un paseo por la naturaleza; el ambiente como tercer maestro.",
            "Educación Basada en la Naturaleza: aprendizaje experiencial al aire libre.",
            "Hacer Visible el Aprendizaje: documentar las observaciones mediante dibujos y mapas.",
            "Aprendizaje Basado en el Juego: exploración y descubrimiento alegres."
          ]
        }
      },
      {
        title: { en: "How Bugs Move", es: "Cómo se mueven los insectos" },
        ages: { en: "3–5 years", es: "3–5 años" },
        younger: {
          en: "Watch a bug crawl or fly and talk about what you see. Play a movement game where children crawl like ants, flutter like butterflies, or hop like grasshoppers.",
          es: "Mira a un insecto arrastrarse o volar y habla sobre lo que ves. Juega a un juego de movimiento donde los niños gatean como hormigas, revolotean como mariposas o saltan como grillos."
        },
        resources: {
          en: ["Videos of bugs moving", "Space for movement games", "Chart paper for a movement chart"],
          es: ["Videos de insectos moviéndose", "Espacio para juegos de movimiento", "Papel grande para el gráfico de movimiento"]
        },
        goals: {
          en: "Explore different bug movements; understand how movement helps bugs survive; encourage physical activity and role play.",
          es: "Explorar diferentes movimientos de insectos; entender cómo el movimiento ayuda a que los insectos sobrevivan; fomentar la actividad física y el juego de roles."
        },
        steps: {
          en: [
            "Observe bugs in different environments and compare their movements: crawl, fly, hop, wiggle.",
            "Use slow-motion videos to see the details of bug movement.",
            "Create a movement chart: Which bugs fly? Which crawl? Which jump?",
            "Design an obstacle course where children move like different bugs to solve challenges."
          ],
          es: [
            "Observa insectos en diferentes entornos y compara sus movimientos: gatear, volar, saltar, moverse.",
            "Usa videos en cámara lenta para ver los detalles del movimiento de los insectos.",
            "Crea un gráfico de movimiento: ¿Qué insectos vuelan? ¿Cuáles se arrastran? ¿Cuáles saltan?",
            "Diseña un circuito de obstáculos donde los niños se muevan como diferentes insectos para resolver desafíos."
          ]
        },
        pedagogy: {
          en: [
            "Waldorf: imaginative play and movement.",
            "Montessori: structured independence in observing and categorizing movements.",
            "Play-Based Learning: active engagement through role play.",
            "Constructionism: children create obstacle courses to represent bug movements."
          ],
          es: [
            "Waldorf: juego imaginativo y movimiento.",
            "Montessori: independencia estructurada en la observación y categorización de los movimientos.",
            "Aprendizaje Basado en el Juego: participación activa a través del juego de roles.",
            "Construccionismo: los niños crean circuitos de obstáculos para representar los movimientos de los insectos."
          ]
        }
      },
      {
        title: { en: "Bug Homes", es: "Casas de insectos" },
        ages: { en: "3–5 years", es: "3–5 años" },
        younger: {
          en: "Explore where bugs live. Build bug homes with blocks and/or crafts. Collect natural materials to build bug homes.",
          es: "Explora dónde viven los insectos. Construye casas para insectos con bloques y/o manualidades. Recoge materiales naturales para construir casas para insectos."
        },
        resources: {
          en: ["Natural materials (sticks, leaves, clay)", "Blocks and craft supplies", "Photos of bug homes", "Paper for a class book"],
          es: ["Materiales naturales (palos, hojas, arcilla)", "Bloques y materiales de manualidades", "Fotos de casas de insectos", "Papel para el cuaderno de clase"]
        },
        goals: {
          en: "Learn why bugs need homes and what makes them safe; compare bug homes to human homes; foster creativity through building.",
          es: "Descubrir por qué los insectos necesitan hogares y qué los hace seguros; comparar las casas de insectos con las de las personas; fomentar la creatividad a través de la construcción."
        },
        steps: {
          en: [
            "Explore natural bug habitats outside and discuss why bugs choose these spots.",
            "Build miniature bug homes using sticks, leaves, and clay, thinking about what bugs need (shelter and food).",
            "Compare bug homes to human homes. What is similar and what is different?",
            "Make a class book called “Homes for Bugs” with photos and drawings."
          ],
          es: [
            "Explora hábitats naturales de insectos al aire libre y comenta por qué eligen estos lugares.",
            "Construye pequeñas casas para insectos usando palos, hojas y arcilla, pensando en lo que necesitan los insectos (refugio y comida).",
            "Compara las casas de insectos con las de las personas. ¿Qué es similar y qué es diferente?",
            "Haz un cuaderno de clase titulado “Hogares para bichos” con fotos y dibujos."
          ]
        },
        pedagogy: {
          en: [
            "Constructionism: hands-on building of bug homes; children learn by making.",
            "Reggio Emilia: project-based inquiry into habitats; the environment as third teacher.",
            "Complementary Curriculum: responsive scaffolding during building and material exploration."
          ],
          es: [
            "Construccionismo: construcción práctica de casas para insectos; los niños aprenden haciendo.",
            "Reggio Emilia: indagación basada en proyectos sobre hábitats; el ambiente como tercer maestro.",
            "Currículo Complementario: andamiaje receptivo durante la construcción y la exploración de materiales."
          ]
        }
      },
      {
        title: { en: "Pollinators", es: "Polinizadores" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Look at flowers and pretend to be bees moving “pollen” (cotton balls or pom-poms) from one flower to another. Talk about how bees help flowers grow.",
          es: "Mira las flores y finge ser abejas que mueven polen (bolas de algodón o pompones) de una flor a otra. Habla de cómo las abejas ayudan a que las flores crezcan."
        },
        resources: {
          en: ["Real or artificial flowers", "Powdered sugar or colored chalk for pollen simulation", "Cotton balls or pom-poms", "Honey samples"],
          es: ["Flores reales o artificiales", "Azúcar glas o tiza de colores para simular el polen", "Bolas de algodón o pompones", "Muestras de miel"]
        },
        goals: {
          en: "Understand pollination and its importance; observe pollinators in action; connect bugs to plant life cycles.",
          es: "Entender la polinización y su importancia; observar a los polinizadores en acción; conectar los insectos con los ciclos de vida de las plantas."
        },
        steps: {
          en: [
            "Investigate how pollination works using real flowers and powdered sugar or colored chalk to mimic pollen transfer.",
            "Observe bees or butterflies outside (or through videos) and note which flowers they visit.",
            "Plant flowers in a small garden and predict which bugs will come.",
            "Taste honey and talk about the process from flower to hive to jar."
          ],
          es: [
            "Investiga cómo funciona la polinización usando flores reales y azúcar glas o tiza de colores para imitar la transferencia de polen.",
            "Observa abejas o mariposas afuera (o a través de videos) y anota qué flores visitan.",
            "Planta flores en un pequeño jardín y predice qué insectos vendrán.",
            "Prueba la miel y habla del proceso desde la flor hasta la colmena y el frasco."
          ]
        },
        pedagogy: {
          en: [
            "Nature-Based Learning: outdoor observation of pollinators and planting flowers.",
            "Montessori: sequenced activity (simulate pollination, taste honey) with real materials.",
            "Play-Based Learning: pretend play as bees moving pollen.",
            "Making Learning Visible: document predictions and observations."
          ],
          es: [
            "Aprendizaje Basado en la Naturaleza: observación al aire libre de polinizadores y plantación de flores.",
            "Montessori: actividad secuenciada (simular la polinización, probar la miel) con materiales reales.",
            "Aprendizaje Basado en el Juego: juego simbólico de abejas que mueven polen.",
            "Hacer Visible el Aprendizaje: documentar predicciones y observaciones."
          ]
        }
      },
      {
        title: { en: "Bug Jobs", es: "Trabajos de insectos" },
        ages: { en: "3–5 years", es: "3–5 años" },
        younger: {
          en: "Explain that bugs help plants and animals by carrying pollen or cleaning up leaves. Pretend to do bug jobs (see the main activity). Invent new jobs for bugs.",
          es: "Explica que los insectos ayudan a las plantas y a los animales transportando polen o limpiando hojas. Finge hacer trabajos de insectos (ver la actividad principal). Inventa nuevos trabajos para los bichos."
        },
        resources: {
          en: ["Pictures of bugs doing jobs", "Compost bin (optional)", "Art supplies for a mural", "Pom-poms and paper leaves for role play"],
          es: ["Fotos de insectos haciendo trabajos", "Compostera (opcional)", "Materiales de arte para un mural", "Pompones y hojas de papel para el juego de roles"]
        },
        goals: {
          en: "Learn the roles bugs play in ecosystems; encourage imaginative thinking about bug jobs; connect bug roles to environmental health.",
          es: "Aprender el papel que juegan los insectos en los ecosistemas; fomentar el pensamiento creativo sobre los trabajos de los insectos; conectar los roles de los insectos con la salud ambiental."
        },
        steps: {
          en: [
            "Sort bugs into categories, such as pollinators, decomposers, and helpers (and others).",
            "Do a compost bin observation to see decomposers at work.",
            "Act out bug jobs: for example, carry “pollen” (pom-poms), clean up “dead leaves,” or pretend to be food for birds.",
            "Create a mural showing bugs doing their jobs in nature.",
            "Imagine how bug jobs translate into human jobs."
          ],
          es: [
            "Clasifica los insectos en categorías, como polinizadores, descomponedores y ayudantes (y otros).",
            "Haz una observación en una compostera para ver a los descomponedores en acción.",
            "Dramatiza los trabajos de los bichos: por ejemplo, llevar polen (pompones), limpiar hojas muertas o fingir ser comida para las aves.",
            "Crea un mural que muestre a los insectos haciendo su trabajo en la naturaleza.",
            "Imagina cómo los trabajos de los insectos se parecen a los trabajos de las personas."
          ]
        },
        pedagogy: {
          en: [
            "Waldorf: imaginative role play, acting out bug jobs.",
            "Reggio Emilia: emergent inquiry into ecological roles.",
            "Play-Based Learning: active engagement through acting out jobs.",
            "Individual Expression: inventing new bug jobs fosters creativity and agency."
          ],
          es: [
            "Waldorf: juego de roles imaginativo al interpretar trabajos de insectos.",
            "Reggio Emilia: indagación emergente sobre los roles ecológicos.",
            "Aprendizaje Basado en el Juego: participación activa al interpretar trabajos.",
            "Expresión Individual: inventar nuevos trabajos para los insectos fomenta la creatividad y la autonomía."
          ]
        }
      },
      {
        title: { en: "Beautiful Bugs", es: "Hermosos bichos" },
        ages: { en: "3–5 years", es: "3–5 años" },
        younger: {
          en: "Show colorful bug pictures and talk about patterns and shapes. Make bug paintings and sculptures and set up a bug museum. Create bug costumes based on real bugs and have a bug parade.",
          es: "Muestra imágenes coloridas de insectos y habla sobre patrones y formas. Haz pinturas y esculturas de insectos y crea un museo de insectos. Crea disfraces de insectos basados en bichos reales y organiza un desfile de insectos."
        },
        resources: {
          en: ["Close-up bug photos", "Paints, clay, craft supplies", "Natural materials (leaves, sticks)", "Space for a “Bug Gallery” or parade"],
          es: ["Fotos de insectos en primer plano", "Pinturas, arcilla, materiales de manualidades", "Materiales naturales (hojas, palos)", "Espacio para una “Galería de bichos” o un desfile"]
        },
        goals: {
          en: "Appreciate diversity and beauty in bugs; explore patterns and symmetry in nature; foster creativity through art and design.",
          es: "Apreciar la diversidad y la belleza de los insectos; explorar patrones y simetría en la naturaleza; fomentar la creatividad a través del arte y el diseño."
        },
        steps: {
          en: [
            "Examine close-up photos of bugs and identify patterns, colors, and symmetry.",
            "Talk about why bugs are so colorful and have so many shapes and patterns.",
            "Create bug art using natural materials (leaves, sticks) and craft supplies.",
            "Make 3D bug models with clay and label the body parts.",
            "Set up a “Bug Gallery” where children display and explain their creations."
          ],
          es: [
            "Examina fotos en primer plano de los insectos e identifica patrones, colores y simetría.",
            "Habla de por qué los bichos son tan coloridos y tienen tantas formas y patrones.",
            "Crea arte con insectos usando materiales naturales (hojas, palos) y materiales de manualidades.",
            "Haz modelos 3D de insectos con arcilla y etiqueta sus partes del cuerpo.",
            "Monta una Galería de bichos para que los niños expongan y expliquen sus creaciones."
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: multiple languages of learning through art and design.",
            "Waldorf: sensory-rich creative experiences (painting, sculpting, costume-making).",
            "Constructionism: making 3D bug models and costumes.",
            "Making Learning Visible: display bug art in a gallery or parade."
          ],
          es: [
            "Reggio Emilia: múltiples lenguajes de aprendizaje a través del arte y el diseño.",
            "Waldorf: experiencias creativas ricas en sensaciones (pintura, escultura, confección de disfraces).",
            "Construccionismo: crear modelos 3D y disfraces de insectos.",
            "Hacer Visible el Aprendizaje: exhibir el arte de los insectos en una galería o desfile."
          ]
        }
      }
    ]
  },

  /* ==========================================================
     3. THE STORY OF WATER / LA HISTORIA DEL AGUA
     ========================================================== */
  {
    id: "the-story-of-water",
    area: "caring",
    name: { en: "The Story of Water", es: "La historia del agua" },
    description: {
      en: "This project invites children to discover the path of water in nature, its importance for life, and the ways in which we interact with it every day. From a transdisciplinary approach, water is explored through sensory, artistic, scientific, and narrative experiences. Children investigate its cycle, its states, its sounds, and its uses, connecting learning to the community, the natural environment, and everyday life. The project fosters curiosity, early scientific thinking, ecological awareness, and an understanding that water is a vital resource that we must care for.",
      es: "Este proyecto invita a los niños y niñas a descubrir el recorrido del agua en la naturaleza, su importancia para la vida y las formas en que interactuamos con ella cada día. Desde un enfoque transdisciplinario, el agua se explora a través de experiencias sensoriales, artísticas, científicas y narrativas. Los niños investigan su ciclo, sus estados, sus sonidos y sus usos, conectando el aprendizaje con la comunidad, el entorno natural y la vida cotidiana. El proyecto fomenta la curiosidad, el pensamiento científico temprano, la conciencia ecológica y la comprensión de que el agua es un recurso vital que debemos cuidar."
    },
    drivingQuestions: {
      en: [
        "Where does the water we use every day come from?",
        "How does water change when it is cold or hot?",
        "What would plants, animals, and people need without water?",
        "How can we take care of our planet’s water?",
        "Where do we find water in our community?"
      ],
      es: [
        "¿De dónde viene el agua que usamos todos los días?",
        "¿Cómo cambia el agua cuando hace frío o cuando hace calor?",
        "¿Qué necesitarían las plantas, los animales y las personas sin agua?",
        "¿Cómo podemos cuidar el agua de nuestro planeta?",
        "¿Dónde encontramos agua en nuestra comunidad?"
      ]
    },
    activities: [
      {
        title: { en: "The Journey of an Adventurous Drop: Story and Water Cycle", es: "El viaje de una gota aventurera: narrativa y ciclo del agua" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Explore water on trays while listening to a very short story about a droplet. They can glue cotton (clouds) and blue fabric (river) onto a large piece of paper.",
          es: "Explora agua en bandejas mientras escuchan una historia muy breve sobre una gotita. Pueden pegar algodón (nubes) y tela azul (río) en un papel grande."
        },
        resources: {
          en: ["Large kraft paper", "Tempera, brushes, cotton, small stones, blue fabrics", "Cardboard droplets"],
          es: ["Papel kraft grande", "Témperas, pinceles, algodón, piedras pequeñas, telas azules", "Gotitas de cartón"]
        },
        goals: {
          en: "Understand the water cycle in a symbolic way; express ideas through art and storytelling; promote sequential thinking.",
          es: "Comprender el ciclo del agua de manera simbólica; expresar ideas a través del arte y la narración; potenciar el pensamiento secuencial."
        },
        steps: {
          en: [
            "Listen to or co-create a story about a drop traveling through rivers, clouds, and mountains.",
            "Discuss what happens to water during its journey (evaporation, condensation, precipitation).",
            "Create a collective mural showing the drop’s path, or build a 3D model of the water cycle using clay and recycled materials.",
            "Add labels for each stage (river, cloud, mountain) and arrows to show movement.",
            "Set up a “Water Cycle Gallery” where children explain their artwork."
          ],
          es: [
            "Escucha o co-crea una historia sobre una gota que viaja por ríos, nubes y montañas.",
            "Conversa sobre lo que le ocurre al agua durante su recorrido (evaporación, condensación, precipitación).",
            "Crea un mural colectivo que muestre el camino de la gota, o construye un modelo 3D del ciclo del agua usando arcilla y materiales reciclados.",
            "Añade etiquetas para cada etapa (río, nube, montaña) y flechas para mostrar el movimiento.",
            "Organiza una “Galería del ciclo del agua” para que los niños expliquen sus obras."
          ]
        },
        pedagogy: {
          en: [
            "Constructionism: creating a meaningful model.",
            "Reggio Emilia: emergent inquiry through storytelling and a collaborative mural or model; the environment as third teacher with visual provocations.",
            "Waldorf: imaginative play and rhythm through narrative and dramatization.",
            "Play-Based Learning: joyful engagement in creating and acting out the drop’s journey.",
            "Individual Expression: multiple languages of learning: art, movement, and oral storytelling."
          ],
          es: [
            "Construccionismo: crear un modelo significativo.",
            "Reggio Emilia: indagación emergente a través de la narración y el mural o modelo colaborativo; el ambiente como tercer maestro con provocaciones visuales.",
            "Waldorf: juego imaginativo y ritmo mediante la narrativa y la dramatización.",
            "Aprendizaje Basado en el Juego: participación alegre en la creación y representación del viaje de la gota.",
            "Expresión Individual: múltiples lenguajes de aprendizaje: arte, movimiento y narración oral."
          ]
        }
      },
      {
        title: { en: "Water States Laboratory: Sensory Science Experience", es: "Laboratorio de los estados del agua: experiencia científica sensorial" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Introduce children to trays with ice and water only. They explore temperatures and textures without complex explanations.",
          es: "Presenta a los niños y niñas solo bandejas con hielo y agua. Exploran temperaturas y texturas sin explicaciones complejas."
        },
        resources: {
          en: ["Ice", "Warm water and cold water", "Transparent containers", "An indirect steamer (adult handled)"],
          es: ["Hielo", "Agua tibia y agua fría", "Recipientes transparentes", "Una olla con vapor indirecto (manejada por un adulto)"]
        },
        goals: {
          en: "Observe material transformations; make simple predictions; expand scientific vocabulary.",
          es: "Observar transformaciones materiales; formular predicciones simples; ampliar el vocabulario científico."
        },
        steps: {
          en: [
            "Experiment with ice, liquid water, and steam under safe conditions.",
            "Touch, heat, and observe the changes: melting, evaporation, condensation.",
            "Use magnifying glasses to look closely at droplets and steam.",
            "Record observations in a science journal with drawings and words.",
            "Extend by making a “States of Water Chart” with photos or sketches."
          ],
          es: [
            "Experimenta con hielo, agua líquida y vapor en condiciones seguras.",
            "Toca, calienta y observa los cambios: derretimiento, evaporación, condensación.",
            "Usa lupas para observar de cerca las gotas y el vapor.",
            "Registra las observaciones en un diario científico con dibujos y palabras.",
            "Amplía creando un “Cuadro de los estados del agua” con fotos o bocetos."
          ]
        },
        pedagogy: {
          en: [
            "Constructionism: hands-on experimentation with ice, liquid, and steam.",
            "Reggio Emilia: inquiry-based exploration of physical changes; the environment as third teacher with sensory stations.",
            "Montessori: sequenced steps for observation and prediction.",
            "Play-Based Learning: wonder and delight in sensory experiences.",
            "Complementary Curriculum: explicit presentation with responsive scaffolding during experiments."
          ],
          es: [
            "Construccionismo: experimentación práctica con hielo, líquido y vapor.",
            "Reggio Emilia: exploración basada en la indagación sobre cambios físicos; el ambiente como tercer maestro con estaciones sensoriales.",
            "Montessori: pasos secuenciados para la observación y la predicción.",
            "Aprendizaje Basado en el Juego: asombro y alegría en experiencias sensoriales.",
            "Currículo Complementario: presentación explícita con andamiaje receptivo durante los experimentos."
          ]
        }
      },
      {
        title: { en: "Painting with Water, Sun, and Shadow", es: "Pintando con agua, sol y sombra" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "With younger children, this is simply painting with water on the floor or with large brushes. Watch together as the marks disappear.",
          es: "Con los niños más pequeños sería solo pintar con agua en el piso o con brochas grandes. Observar juntos cómo desaparecen las marcas."
        },
        resources: {
          en: ["Brushes and sponges", "Containers of water", "Thick paper", "Leaves, stones, and other natural objects"],
          es: ["Pinceles y esponjas", "Recipientes con agua", "Papel grueso", "Hojas, piedras y objetos naturales"]
        },
        goals: {
          en: "Explore physical changes in water; use nature as a source of inspiration; strengthen creative expression.",
          es: "Explorar los cambios físicos del agua; usar la naturaleza como fuente de inspiración; fortalecer la expresión creativa."
        },
        steps: {
          en: [
            "Paint on paper using only water and watch how sunlight changes the marks.",
            "Use stones, leaves, and sticks to create shadow patterns.",
            "Try painting at different times of day to compare the effects.",
            "Display the paintings and analyze their similarities and differences as a group."
          ],
          es: [
            "Pinta en papel usando solo agua y observa cómo el sol modifica las marcas.",
            "Usa piedras, hojas y palos para crear patrones de sombra.",
            "Prueba pintar en diferentes momentos del día para comparar los efectos.",
            "Exhibe las pinturas y analiza en grupo sus semejanzas y diferencias."
          ]
        },
        pedagogy: {
          en: [
            "Nature/Forest Education: outdoor exploration.",
            "Reggio Emilia: the environment as third teacher; sunlight and natural objects provoke inquiry.",
            "Waldorf: sensory-rich artistic experience and rhythm through outdoor painting.",
            "Play-Based Learning: joyful exploration of patterns and transformations.",
            "Individual Expression: art as a language of learning."
          ],
          es: [
            "Educación en la Naturaleza/Bosque: exploración al aire libre.",
            "Reggio Emilia: el ambiente como tercer maestro; la luz solar y los objetos naturales provocan la indagación.",
            "Waldorf: experiencia artística rica en sensaciones y ritmo mediante la pintura al aire libre.",
            "Aprendizaje Basado en el Juego: exploración alegre de patrones y transformaciones.",
            "Expresión Individual: el arte como lenguaje de aprendizaje."
          ]
        }
      },
      {
        title: { en: "The Guardians of Water in the Community", es: "Los guardianes del agua en la comunidad" },
        ages: { en: "3–5 years", es: "3–5 años" },
        younger: {
          en: "Children are invited to a very brief exploration: they look at water in plants and in a small container, then point to it and name it.",
          es: "Se invita a los niños a una exploración muy breve: observan el agua en plantas y en un pequeño recipiente, y luego la señalan y la nombran."
        },
        resources: {
          en: ["Magnifiers", "Exploration cards", "Camera or tablet (if allowed)", "Pencils, notebooks, or sheets of paper"],
          es: ["Lupas", "Tarjetas de exploración", "Cámara o tableta (si está permitido)", "Lápices, cuadernos u hojas de papel"]
        },
        goals: {
          en: "Understand everyday uses of water; recognize the importance of caring for it; develop observation and recording.",
          es: "Comprender los usos cotidianos del agua; reconocer la importancia de cuidarla; desarrollar la observación y el registro."
        },
        steps: {
          en: [
            "Explore the classroom or outdoor space to find water sources: taps, puddles, plants.",
            "Take photos or make sketches of each discovery.",
            "Create a map of the water spots and discuss how water is used in each place.",
            "Role-play as “Water Guardians” and make posters about saving water."
          ],
          es: [
            "Explora el aula o el espacio exterior para encontrar fuentes de agua: grifos, charcos, plantas.",
            "Toma fotos o haz bocetos de cada hallazgo.",
            "Crea un mapa de los puntos de agua y conversa sobre cómo se usa el agua en cada lugar.",
            "Representa roles de “Guardianes del Agua” y haz carteles sobre el ahorro de agua."
          ]
        },
        pedagogy: {
          en: [
            "Nature-Based: outdoor experiential learning fosters ecological awareness and responsibility.",
            "Reggio Emilia: project-based inquiry; mapping water sources in the environment.",
            "Montessori: structured independence in observation and recording.",
            "Play-Based Learning: active engagement in exploration and role play as “guardians,” a mission-style quest."
          ],
          es: [
            "Educación Basada en la Naturaleza: el aprendizaje experiencial al aire libre fomenta la conciencia ecológica y la responsabilidad.",
            "Reggio Emilia: indagación basada en proyectos; mapeo de fuentes de agua en el entorno.",
            "Montessori: independencia estructurada en la observación y el registro.",
            "Aprendizaje Basado en el Juego: participación activa en la exploración y el juego de roles como “guardianes”, una misión tipo búsqueda."
          ]
        }
      },
      {
        title: { en: "Sounds of Water", es: "Sonidos del agua" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Children are invited to shake bottles of water and listen to simple sounds. Free play without structure.",
          es: "Se invita a los niños a agitar botellas con agua y escuchar sonidos simples. Juego libre sin estructura."
        },
        resources: {
          en: ["Bottles of water", "Metal, plastic, and glass containers", "Spoons, droppers", "Optional recordings"],
          es: ["Botellas con agua", "Recipientes de metal, plástico y vidrio", "Cucharas, goteros", "Grabaciones opcionales"]
        },
        goals: {
          en: "Identify variations in sound; develop attentive listening; express emotions through music.",
          es: "Identificar variaciones de sonido; desarrollar la escucha atenta; expresar emociones a través de la música."
        },
        steps: {
          en: [
            "Experiment with water sounds: dripping, splashing, bubbling, pouring.",
            "Use containers, straws, and natural materials to create different effects.",
            "Form a “Water Orchestra” and record a group composition.",
            "Add movement or dance to match the sounds."
          ],
          es: [
            "Experimenta con sonidos de agua: goteo, salpicaduras, burbujeo, vertido.",
            "Usa recipientes, pajitas (popotes) y materiales naturales para crear diferentes efectos.",
            "Forma una “Orquesta de agua” y graba una composición grupal.",
            "Añade movimiento o danza para acompañar los sonidos."
          ]
        },
        pedagogy: {
          en: [
            "Constructionism: children create instruments and soundscapes inspired by water.",
            "Reggio Emilia: inquiry through sound exploration; the environment as third teacher with water provocations.",
            "Play-Based Learning: joyful experimentation and a collaborative “water orchestra.”",
            "Individual Expression: music and movement as languages of learning."
          ],
          es: [
            "Construccionismo: los niños crean instrumentos y paisajes sonoros inspirados en el agua.",
            "Reggio Emilia: indagación a través de la exploración sonora; el ambiente como tercer maestro con provocaciones acuáticas.",
            "Aprendizaje Basado en el Juego: experimentación alegre y una “orquesta de agua” colaborativa.",
            "Expresión Individual: la música y el movimiento como lenguajes de aprendizaje."
          ]
        }
      },
      {
        title: { en: "The Water That Feeds Life", es: "El agua que alimenta la vida" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "They use a small watering can to wet soil and watch it change color. No record-keeping is required.",
          es: "Van a utilizar una regadera pequeña para mojar la tierra y observar cómo cambia de color. No requiere registro."
        },
        resources: {
          en: ["Pots", "Seeds or small plants", "Watering cans", "Journal or observation cards"],
          es: ["Macetas", "Semillas o plantas pequeñas", "Regaderas", "Diario o tarjetas de observación"]
        },
        goals: {
          en: "Understand the relationship between water and life; form habits of responsibility and ethical care; observe natural changes.",
          es: "Comprender la relación entre el agua y la vida; formar hábitos de responsabilidad y ética del cuidado; observar cambios naturales."
        },
        steps: {
          en: [
            "Each child plants a seedling.",
            "Care for the plant throughout the project, watering it regularly.",
            "Observe and record changes in a graphic diary with drawings and dates.",
            "Compare with a plant that receives less water (a controlled experiment).",
            "Create a “Plant Growth Timeline” for display."
          ],
          es: [
            "Cada niño siembra una plántula.",
            "Cuida una planta durante todo el proyecto, regándola con regularidad.",
            "Observa y registra los cambios en un diario gráfico con dibujos y fechas.",
            "Compara con una planta que recibe menos agua (experimento controlado).",
            "Crea una “Línea de tiempo del crecimiento de la planta” para exhibir."
          ]
        },
        pedagogy: {
          en: [
            "Nature-Based: connect care routines to ecological responsibility; observe plant growth.",
            "Reggio Emilia: emergent inquiry through observation and documentation.",
            "Montessori: practical life skills in watering and caring for plants.",
            "Play-Based Learning: joyful engagement in gardening tasks.",
            "Making Learning Visible: the graphic diary documents changes over time."
          ],
          es: [
            "Educación Basada en la Naturaleza: conectar las rutinas de cuidado con la responsabilidad ecológica; observar el crecimiento de las plantas.",
            "Reggio Emilia: indagación emergente mediante la observación y la documentación.",
            "Montessori: habilidades prácticas de vida en el riego y el cuidado de las plantas.",
            "Aprendizaje Basado en el Juego: participación alegre en tareas de jardinería.",
            "Hacer Visible el Aprendizaje: el diario gráfico documenta los cambios a lo largo del tiempo."
          ]
        }
      }
    ]
  }

);
