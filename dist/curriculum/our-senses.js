// our-senses.js
// Our Senses (Nuestros Sentidos): How Feelings Feel, Adventures in Cooking, Weather Detectives, Five Senses Scavenger Hunt
// Load AFTER extra-projects.js. Uses push so it never overwrites other project files.

window.EXTRA_PROJECTS = window.EXTRA_PROJECTS || [];
window.EXTRA_PROJECTS.push(

  /* ==========================================================
     1. HOW FEELINGS FEEL / CÓMO SE SIENTEN LOS SENTIMIENTOS
     ========================================================== */
  {
    id: "how-feelings-feel",
    area: "our-senses",
    name: { en: "How Feelings Feel", es: "Cómo se sienten los sentimientos" },
    description: {
      en: "This project is designed for children to explore their emotions in an authentic, creative way that is close to their daily lives. Through play, inquiry and working with meaningful materials, children discover how they feel, how their emotional state changes and how they can express it using the body, art, nature and language.",
      es: "Es un proyecto pensado para que los niños y niñas exploren sus emociones de manera auténtica, creativa y cercana a su vida cotidiana. A través del juego, la indagación y el trabajo con materiales significativos, los pequeños descubren cómo se sienten, cómo cambia su estado emocional y cómo pueden expresarlo usando el cuerpo, el arte, la naturaleza y el lenguaje."
    },
    drivingQuestions: {
      en: [
        "How do I feel today?",
        "Where do I feel that emotion in my body?",
        "Do my emotions change during the day?",
        "What do I need when I have this emotion?",
        "What colors, shapes, or materials represent how I feel?",
        "How can I show my emotion with my body, my voice, or my hands?",
        "What stories can my emotions tell?",
        "How can I tell how someone else is feeling?",
        "What can I do to help a friend when they are feeling difficult?",
        "How can I transform my emotion into art, music, movement, or an object that I create?"
      ],
      es: [
        "¿Cómo me siento hoy?",
        "¿Dónde siento esa emoción en mi cuerpo?",
        "¿Cambian mis emociones durante el día?",
        "¿Qué necesito cuando tengo esta emoción?",
        "¿Qué colores, formas o materiales representan cómo me siento?",
        "¿Cómo puedo mostrar mi emoción con mi cuerpo, mi voz o mis manos?",
        "¿Qué historias pueden contar mis emociones?",
        "¿Cómo puedo saber cómo se siente otra persona?",
        "¿Qué puedo hacer para ayudar a un amigo cuando se siente mal?",
        "¿Cómo puedo transformar mi emoción en arte, música, movimiento o un objeto que yo cree?"
      ]
    },
    activities: [
      {
        title: { en: "The Wall of Feelings", es: "El Muro de las Emociones" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "This activity is also designed for younger children, since it uses a variety of materials that can be within their reach under the guidance of the teacher.",
          es: "Esta actividad también está diseñada para realizarla con niños y niñas más pequeños, ya que contiene diversidad de materiales que puede estar a su alcance bajo la orientación de la docente."
        },
        resources: {
          en: ["Large kraft paper", "Paints, markers, fabrics, scraps of paper", "Natural elements: leaves, small stones, dried flowers", "Tape, glue"],
          es: ["Papel kraft grande", "Pinturas, marcadores, telas, pedacitos de papel", "Elementos naturales: hojas, piedras pequeñas, flores secas", "Cinta, pegamento"]
        },
        goals: {
          en: "Identify emotions using verbal and non-verbal language; represent feelings through concrete materials; promote collaboration and group listening.",
          es: "Identificar emociones usando lenguaje verbal y no verbal; representar sentimientos a través de materiales concretos; promover colaboración y escucha grupal."
        },
        steps: {
          en: [
            "Begin by exploring a variety of images, colors, and textures. Invite children to choose materials that “feel like” their current emotion.",
            "As they add to the mural, prompt: “What emotion is your heart experiencing right now?” and “Where in your body do you notice this feeling?”",
            "Throughout the day, encourage children to revisit and transform the mural as their emotions shift. Ask: “Do your feelings change as the hours go by?” and “What things help you when this emotion appears?”",
            "Add a “Feelings Key” where children label colors or textures with emotions. For each emotion written on a card and drawn, ask children to match it with the colors and textures you present."
          ],
          es: [
            "Comienza explorando una variedad de imágenes, colores y texturas. Invita a los niños a elegir materiales que “se sientan como” su emoción actual.",
            "Mientras agregan al mural, pregunta: “¿Qué emoción está experimentando tu corazón en este momento?” y “¿En qué parte de tu cuerpo notas esta sensación?”",
            "Durante el día, anima a los niños a volver y transformar el mural a medida que sus emociones cambian. Pregunta: “¿Cambian tus emociones a lo largo de las horas?” y “¿Qué cosas te ayudan cuando aparece esta emoción?”",
            "Agrega una “Clave de Emociones” donde los niños etiqueten colores o texturas con emociones. Con cada emoción escrita en tarjetas y dibujada, pide a los niños que asocien emociones con los colores y las texturas que les presentes."
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: symbolic expression, documentation and the environment as a provocation.",
            "Constructionism: creating a meaningful artifact.",
            "SEL: emotional recognition.",
            "Montessori: structured independence in choosing materials and expressing emotions.",
            "Waldorf: rhythm and sensory-rich experience through color and texture.",
            "Play-Based Learning: joyful exploration of feelings through art and movement.",
            "Individual Expression: multiple languages of learning: visual art, gesture, storytelling.",
            "Making Learning Visible: document the mural’s transformations over time."
          ],
          es: [
            "Reggio Emilia: expresión simbólica, documentación y el ambiente como provocación.",
            "Construccionismo: creación de un artefacto significativo.",
            "SEL (aprendizaje social y emocional): reconocimiento emocional.",
            "Montessori: independencia estructurada en la elección de materiales y expresión de emociones.",
            "Waldorf: ritmo y experiencia sensorial rica a través del color y la textura.",
            "Aprendizaje Basado en el Juego: exploración alegre de sentimientos mediante arte y movimiento.",
            "Expresión Individual: múltiples lenguajes de aprendizaje: arte visual, gesto, narración.",
            "Hacer Visible el Aprendizaje: documentar las transformaciones del mural a lo largo del tiempo."
          ]
        }
      },
      {
        title: { en: "Emotion Thermometer and Sensory Stations", es: "Termómetro de Emociones y Estaciones Sensoriales" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Children use photo cards of themselves expressing these emotions. They place the cards in a space where they can choose the emotion they feel, then put it on the thermometer under the teacher’s guidance.",
          es: "Utilizan tarjetas fotográficas de ellos mismos expresando estas emociones, las ubican en un espacio que les permita elegir la emoción que sienten y, de acuerdo a esta, la ubican en el termómetro bajo la orientación de la docente."
        },
        resources: {
          en: ["Real and simple emotion cards", "Colored emotion thermometer", "Tweezers, tokens", "Sensory stations: calming jars, sand, soft fabrics, play dough, sandpaper, cotton, sponges, stones"],
          es: ["Tarjetas de emociones reales y sencillas", "“Termómetro” de emociones a color", "Pinzas, fichas", "Estaciones sensoriales: frascos de calma, arena, telas suaves, plastilina, papel de lija, algodón, esponjilla, piedras"]
        },
        goals: {
          en: "Recognize physical sensations associated with emotions; develop independence in identifying and regulating emotions; encourage classification and self-observation.",
          es: "Reconocer sensaciones físicas asociadas a emociones; desarrollar independencia en identificar y regular emociones; fomentar la clasificación y la autoobservación."
        },
        steps: {
          en: [
            "Introduce emotion cards (joy, sadness, anger, surprise, calm). Have children place a token on a large thermometer to show the intensity of their feeling. Ask: “Where do you feel this emotion in your body?” and “Which emotion feels higher or lower today?”",
            "Guide children through sensory stations (calming textures, energizing movement, breathing exercises). At each station, prompt: “What helps you feel calmer or more lively?”",
            "End with a group reflection: compare how the thermometer changed after the stations."
          ],
          es: [
            "Introduce tarjetas de emociones (alegría, tristeza, enojo, sorpresa, calma). Pide a los niños colocar una ficha en un termómetro grande para mostrar la intensidad de su emoción. Pregunta: “¿Dónde sientes esta emoción en tu cuerpo?” y “¿Qué emoción se siente más alta o más baja hoy?”",
            "Guía a los niños por estaciones sensoriales (texturas calmantes, movimiento energizante, ejercicios de respiración). En cada estación, pregunta: “¿Qué te ayuda a sentirte más calmado o más animado?”",
            "Termina con una reflexión grupal: compara cómo cambió el termómetro después de las estaciones."
          ]
        },
        pedagogy: {
          en: [
            "Montessori: sequenced materials and self-exploration.",
            "SEL: emotional self-regulation.",
            "Play-Based Learning: meaningful sensory exploration.",
            "Reggio Emilia: inquiry-based exploration of emotional states and regulation.",
            "Complementary Curriculum: explicit presentation with responsive scaffolding.",
            "Honoring Choice and Agency: children select strategies to regulate emotions."
          ],
          es: [
            "Montessori: materiales secuenciados y autoexploración.",
            "SEL (aprendizaje social y emocional): autorregulación emocional.",
            "Aprendizaje Basado en el Juego: exploración sensorial significativa.",
            "Reggio Emilia: exploración basada en la indagación de estados emocionales y regulación.",
            "Currículo Complementario: presentación explícita con andamiaje receptivo.",
            "Honrar la Elección y la Agencia: los niños seleccionan estrategias para regular emociones."
          ]
        }
      },
      {
        title: { en: "Theater of Emotions", es: "Teatro de las Emociones" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Children play at representing different emotions with their bodies, gestures and movements. Using colored cloaks or scarves, they imitate how an emotion such as joy, calm, surprise or anger walks, moves or sounds. The goal is for them to explore how they feel inside and learn to express those sensations creatively, in a calm, imaginative and playful environment.",
          es: "Los niños y niñas juegan a representar distintas emociones usando su cuerpo, gestos y movimientos. A través de mantos o pañuelos de colores, imitan cómo camina, se mueve o suena una emoción como la alegría, la calma, la sorpresa o el enojo. El objetivo es que exploren cómo se sienten por dentro y aprendan a expresar esas sensaciones de manera creativa, en un ambiente tranquilo, imaginativo y lleno de juego."
        },
        resources: {
          en: ["Colored scarves or cloaks", "Soft instrumental music", "Simple puppets"],
          es: ["Pañuelos o mantos de colores", "Música suave e instrumental", "Títeres simples"]
        },
        goals: {
          en: "Express emotions through the body and movement; develop empathy by representing different emotional states; stimulate creativity and imagination.",
          es: "Expresar emociones a través del cuerpo y el movimiento; desarrollar empatía al representar diferentes estados emocionales; estimular la creatividad y la imaginación."
        },
        steps: {
          en: [
            "Read a short story and identify the emotions in it.",
            "Children choose an emotion and create movements, gestures, and sounds to express it.",
            "During the dramatization, ask: “How would a cheerful person walk?” “What sound would surprise make?” “How does your body change when you feel calm?”",
            "Add complexity: pair children to create short scenes showing how emotions interact (e.g., joy meets sadness)."
          ],
          es: [
            "Lee un cuento corto e identifica las emociones en él.",
            "Los niños eligen una emoción y crean movimientos, gestos y sonidos para expresarla.",
            "Pregunta durante la dramatización: “¿Cómo caminaría una persona alegre?” “¿Qué sonido haría la sorpresa?” “¿Cómo cambia tu cuerpo cuando te sientes tranquilo?”",
            "Añade complejidad: forma parejas para crear escenas cortas que muestren cómo interactúan las emociones (por ejemplo, alegría se encuentra con tristeza)."
          ]
        },
        pedagogy: {
          en: [
            "Waldorf: rhythm, artistic expression, imagination.",
            "SEL: emotional awareness and expression.",
            "Reggio Emilia: emergent narratives inspired by stories and gestures.",
            "Play-Based Learning: active engagement and social interaction through role play.",
            "Individual Expression: movement and sound as languages of learning."
          ],
          es: [
            "Waldorf: ritmo, expresión artística, imaginación.",
            "SEL (aprendizaje social y emocional): conciencia y expresión emocional.",
            "Reggio Emilia: narrativas emergentes inspiradas en historias y gestos.",
            "Aprendizaje Basado en el Juego: participación activa e interacción social mediante juego de roles.",
            "Expresión Individual: movimiento y sonido como lenguajes de aprendizaje."
          ]
        }
      },
      {
        title: { en: "Walk of Feelings", es: "Caminata de los Sentimientos" },
        ages: { en: "3–5 years", es: "3–5 años" },
        younger: {
          en: "Children go outside to observe nature and pick out an object, like a leaf, rock, or flower, that looks like how they feel that day. They share it with the group, using the natural environment to express and recognize their emotions in a simple, sensory way.",
          es: "Los niños salen al jardín o al espacio exterior para observar la naturaleza y escoger un objeto, como una hoja, una piedra o una flor, que se parezca a cómo se sienten ese día. Luego lo comparten con el grupo, usando el entorno natural para expresar y reconocer sus emociones de manera sencilla y sensorial."
        },
        resources: {
          en: ["Collection bags or baskets", "Natural objects (stones, leaves, flowers)", "Notebook, paper, and drawing materials", "Camera (optional)"],
          es: ["Bolsas o cestas para recolectar", "Objetos naturales (piedras, hojas, flores)", "Cuaderno, papel y materiales de dibujo", "Cámara (opcional)"]
        },
        goals: {
          en: "Connect emotions with objects from nature; express feelings through symbolic objects; build emotional vocabulary; foster awareness and calm in natural spaces.",
          es: "Conectar emociones con objetos de la naturaleza; expresar sentimientos a través de objetos simbólicos; construir vocabulario emocional; fomentar la conciencia y la calma en los espacios naturales."
        },
        steps: {
          en: [
            "Take a mindful walk outdoors. Invite children to collect objects (stones, leaves, flowers) that represent their feelings.",
            "While collecting, ask: “Why does this object reflect your emotion?” and “Where in your body do you feel this emotion?”",
            "Back in class, create a “Feelings Nature Table” and have children explain their choices. Extend by drawing or photographing their objects and writing a short caption about the emotion."
          ],
          es: [
            "Haz una caminata consciente al aire libre. Invita a los niños a recolectar objetos (piedras, hojas, flores) que representen sus emociones.",
            "Mientras recolectan, pregunta: “¿Por qué este objeto refleja tu emoción?” y “¿En qué parte de tu cuerpo sientes esta emoción?”",
            "De regreso en clase, crea una “Mesa de Emociones Naturales” y pide a los niños explicar sus elecciones. Extiende la actividad dibujando o fotografiando los objetos y escribiendo un breve pie de foto sobre la emoción."
          ]
        },
        pedagogy: {
          en: [
            "Constructionism: learning by creating.",
            "Nature-Based: outdoor experiential learning fosters emotional awareness and connection to nature.",
            "Reggio Emilia: the environment as third teacher; natural objects provoke inquiry.",
            "Play-Based Learning: joyful exploration and sharing of symbolic objects.",
            "Individual Expression: children articulate feelings through chosen objects."
          ],
          es: [
            "Construccionismo: aprender creando.",
            "Educación Basada en la Naturaleza: aprendizaje experiencial al aire libre que fomenta la conciencia emocional y la conexión con la naturaleza.",
            "Reggio Emilia: el ambiente como tercer maestro; los objetos naturales provocan indagación.",
            "Aprendizaje Basado en el Juego: exploración alegre y compartir objetos simbólicos.",
            "Expresión Individual: los niños articulan sentimientos a través de objetos elegidos."
          ]
        }
      },
      {
        title: { en: "This Is What My Emotion Sounds Like", es: "Así suena mi emoción" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Children create sounds using simple instruments (maracas, drums, or sticks) to act out an emotion. They explore what joy, calm, or surprise sounds like, discovering that each emotion can also be expressed through rhythms and sounds.",
          es: "Los niños crean sonidos usando instrumentos sencillos (maracas, tambores o palitos) para representar una emoción. Exploran cómo suena la alegría, la calma o la sorpresa, descubriendo que cada emoción puede expresarse también a través de ritmos y sonidos."
        },
        resources: {
          en: ["Small bottles, rice, caps, sticks", "Boxes, drum cans", "Bilingual emotion cards"],
          es: ["Botellas pequeñas, arroz, tapas, palitos", "Cajas, latas para tambores", "Tarjetas de emociones bilingües"]
        },
        goals: {
          en: "Connect emotions with rhythm and sound; create meaningful artifacts; introduce emotional vocabulary in two languages; develop coordination and creative expression.",
          es: "Conectar emociones con ritmo y sonido; crear artefactos significativos; introducir vocabulario emocional en dos idiomas; desarrollar coordinación y expresión creativa."
        },
        steps: {
          en: [
            "Children create simple instruments (maracas, drums, rhythm sticks).",
            "Challenge them to produce sounds for different emotions. While playing, ask: “Does joy sound the same as calm?” “What sound would anger make?” “What color is your emotion today?”",
            "Add complexity: record the sounds and create an “Emotion Soundtrack” for the classroom."
          ],
          es: [
            "Los niños crean instrumentos simples (maracas, tambores, palos rítmicos).",
            "Desafíalos a producir sonidos para diferentes emociones. Mientras tocan, pregunta: “¿Suena igual la alegría que la calma?” “¿Qué sonido haría el enojo?” “¿De qué color es tu emoción hoy?”",
            "Añade complejidad: graba los sonidos y crea una “Banda Sonora de Emociones” para el aula."
          ]
        },
        pedagogy: {
          en: [
            "Constructionism: hands-on creation of instruments to represent emotions.",
            "Play-Based Learning: joyful experimentation with sound and rhythm.",
            "Reggio Emilia: inquiry through soundscapes and bilingual naming.",
            "Individual Expression: music as a language of learning.",
            "Bilingualism: naming emotions and sounds in two languages."
          ],
          es: [
            "Construccionismo: creación práctica de instrumentos para representar emociones.",
            "Aprendizaje Basado en el Juego: experimentación alegre con sonido y ritmo.",
            "Reggio Emilia: indagación a través de paisajes sonoros y nombramiento bilingüe.",
            "Expresión Individual: la música como lenguaje de aprendizaje.",
            "Bilingüismo: nombrar emociones y sonidos en dos idiomas."
          ]
        }
      },
      {
        title: { en: "My Book of Emotions", es: "Mi Libro de Emociones" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Each child builds a small book where they glue pictures, colors, or textures that represent basic emotions. With the adult’s help, they identify an emotion and express it through strokes, stickers, or sensory materials, creating a personal memory of how they feel.",
          es: "Cada niño construye un pequeño libro donde pega dibujos, colores o texturas que representen emociones básicas. Con ayuda del adulto, identifica una emoción y la expresa mediante trazos, pegatinas o materiales sensoriales, creando un recuerdo personal de cómo se siente."
        },
        resources: {
          en: ["Folded book-style cardstock", "Classroom photos and archival materials", "Textures: felt, tissue paper, wool", "Markers, stickers"],
          es: ["Cartulina doblada tipo libro", "Fotos del aula y materiales de archivo", "Texturas: fieltro, papel seda, lana", "Marcadores, pegatinas"]
        },
        goals: {
          en: "Make emotional learning visible; encourage self-reflection; build positive emotional memory; promote autonomy in the choice of materials.",
          es: "Hacer visible el aprendizaje emocional; fomentar la autorreflexión; construir memoria emocional positiva; promover la autonomía en la elección de materiales."
        },
        steps: {
          en: [
            "Over several days, children create a mini-book with pages for different emotions.",
            "On each page, they draw, glue materials, and write answers to embedded prompts: “What happens in your day when you’re happy?” “What helps you when something bothers or saddens you?” “What emotion do you want to remember today?”",
            "Extend by adding photos, handprints, and captions in two languages (English and Spanish)."
          ],
          es: [
            "Durante varios días, los niños crean un mini-libro con páginas para diferentes emociones.",
            "En cada página, dibujan, pegan materiales y escriben respuestas a preguntas integradas: “¿Qué pasa en tu día cuando estás feliz?” “¿Qué te ayuda cuando algo te molesta o entristece?” “¿Qué emoción quieres recordar hoy?”",
            "Extiende la actividad agregando fotos, huellas de manos y textos en dos idiomas (inglés y español)."
          ]
        },
        pedagogy: {
          en: [
            "Complementary Curriculum: attractive materials plus responsive scaffolding.",
            "SEL: self-awareness and emotional metacognition.",
            "Reggio Emilia: project-based inquiry; the book evolves over time.",
            "Montessori: structured independence in creating and sequencing pages.",
            "Waldorf: rhythm and ritual in daily reflection.",
            "Play-Based Learning: joyful engagement in art and storytelling.",
            "Making Learning Visible: the book serves as documentation of emotional growth.",
            "Individual Expression: art, photos, and words as multiple languages of learning.",
            "Bilingualism: captions in two languages."
          ],
          es: [
            "Currículo Complementario: materiales atractivos más andamiaje receptivo.",
            "SEL (aprendizaje social y emocional): autoconciencia y metacognición emocional.",
            "Reggio Emilia: indagación basada en proyectos; el libro evoluciona con el tiempo.",
            "Montessori: independencia estructurada en la creación y secuenciación de páginas.",
            "Waldorf: ritmo y ritual en la reflexión diaria.",
            "Aprendizaje Basado en el Juego: participación alegre en arte y narración.",
            "Hacer Visible el Aprendizaje: el libro sirve como documentación del crecimiento emocional.",
            "Expresión Individual: arte, fotos y palabras como múltiples lenguajes de aprendizaje.",
            "Bilingüismo: textos en dos idiomas."
          ]
        }
      }
    ]
  },

  /* ==========================================================
     2. ADVENTURES IN COOKING / AVENTURAS EN LA COCINA
     ========================================================== */
  {
    id: "adventures-in-cooking",
    area: "our-senses",
    name: { en: "Adventures in Cooking", es: "Aventuras en la cocina" },
    description: {
      en: "Children participate in sensory cooking experiences using local foods to discover flavors, smells, and cultural connections through simple, hands-on recipes that they encounter in their everyday lives.",
      es: "Los niños participan en experiencias de cocina sensorial utilizando alimentos locales para descubrir sabores, olores y conexiones culturales a través de recetas sencillas y prácticas que encuentran en su vida diaria."
    },
    drivingQuestions: {
      en: [
        "What kinds of foods do you like to eat?",
        "What do different foods smell and taste like?",
        "How do we cook the foods we like to eat?",
        "How do foods change when we cook them?",
        "What foods are important to our community and our cultures?",
        "How can we make healthy choices when cooking?"
      ],
      es: [
        "¿Qué tipo de alimentos te gusta comer?",
        "¿A qué huelen y saben los diferentes alimentos?",
        "¿Cómo cocinamos los alimentos que nos gustan comer?",
        "¿Cómo cambian los alimentos cuando los cocinamos?",
        "¿Qué alimentos son importantes para nuestra comunidad y nuestras culturas?",
        "¿Cómo podemos tomar decisiones saludables al cocinar?"
      ]
    },
    activities: [
      {
        title: { en: "Tastes, Smells, Textures, and Flavors", es: "Sabores, olores, texturas y matices" },
        ages: { en: "All ages", es: "Todas las edades" },
        younger: {
          en: "Use the same tasting stations with small portions and simple words like sweet, salty, sour, or bitter.",
          es: "Usa las mismas estaciones de degustación con porciones pequeñas y palabras sencillas como dulce, salado, ácido o amargo."
        },
        resources: {
          en: ["Variety of foods (sweet, salty, sour, bitter)", "Spices, salt, herbs", "Plates, spoons, napkins, etc.", "Paper for recording observations"],
          es: ["Variedad de alimentos (dulces, salados, ácidos, amargos)", "Especias, sal, hierbas", "Platos, cucharas, servilletas, etc.", "Papel para registrar observaciones"]
        },
        goals: {
          en: "Explore sensory experiences of taste, smell, and texture; understand how flavors and textures can change.",
          es: "Explorar experiencias sensoriales sobre el gusto, el olfato y la textura; entender cómo pueden cambiar los sabores y las texturas."
        },
        steps: {
          en: [
            "Do a series of taste tests. Talk about foods that are visually similar and different, talk about smells, then explore taste.",
            "Explore the extremes of tastes, smells, and flavors.",
            "Experiment with ways to change the taste of food. Add spices, salt, and other ingredients to change the way things taste.",
            "Explore what happens when you combine flavors. How do we make new flavors?",
            "Explore food textures. How do they feel in your hands? How do they feel when you eat them? How can we change the textures of foods?"
          ],
          es: [
            "Haz una serie de pruebas de sabor. Habla de alimentos visualmente similares y diferentes, habla de olores y luego explora el sabor.",
            "Explora los extremos de sabores, olores y aromas.",
            "Experimenta con formas de cambiar el sabor de la comida. Añade especias, sal y otros ingredientes para cambiar el sabor.",
            "Explora qué ocurre cuando combinas sabores. ¿Cómo hacemos nuevos sabores?",
            "Explora las texturas de los alimentos. ¿Cómo se sienten en tus manos? ¿Cómo se sienten cuando los comes? ¿Cómo podemos cambiar la textura de los alimentos?"
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: emergent inquiry through sensory exploration; the environment as third teacher with organized tasting stations.",
            "Montessori: structured independence in tasting and sorting flavors; prepared environment with sequenced materials.",
            "Waldorf: sensory-rich experiences and rhythm through repeated tasting rituals.",
            "Play-Based Learning: joyful experimentation with flavors and textures; active engagement through choice.",
            "Constructionism: children learn by mixing, altering, and creating new flavor combinations.",
            "Individual Expression: encourage children to describe tastes using art or movement."
          ],
          es: [
            "Reggio Emilia: indagación emergente a través de la exploración sensorial; el ambiente como tercer maestro con estaciones de degustación organizadas.",
            "Montessori: independencia estructurada al probar y clasificar sabores; ambiente preparado con materiales secuenciados.",
            "Waldorf: experiencias sensoriales ricas y ritmo mediante rituales repetidos de degustación.",
            "Aprendizaje Basado en el Juego: experimentación alegre con sabores y texturas; participación activa mediante la elección.",
            "Construccionismo: los niños aprenden mezclando, alterando y creando nuevas combinaciones de sabores.",
            "Expresión Individual: animar a los niños a describir los sabores usando arte o movimiento."
          ]
        }
      },
      {
        title: { en: "Local Food Journey", es: "Viaje gastronómico local" },
        ages: { en: "3–5 years", es: "3–5 años" },
        younger: {
          en: "Show foods from different places and ask, “Have you eaten this?” Visit the cafeteria and taste foods. Set up a pretend market with play food for role play.",
          es: "Muestra alimentos de diferentes sitios y pregunta: “¿Has comido esto?” Visita la cafetería y prueba la comida. Monta un mercado imaginario con comida de juguete para juegos de roles."
        },
        resources: {
          en: ["Map of Colombia", "Play food for market role play", "Access to cafeteria or kitchen staff", "Local food samples"],
          es: ["Mapa de Colombia", "Comida de juguete para jugar al mercado", "Acceso al personal de cafetería o cocina", "Muestras de comida local"]
        },
        goals: {
          en: "Learn where local foods come from and how they reach our plates; explore cultural connections through food.",
          es: "Aprender de dónde vienen los alimentos locales y cómo llegan a nuestros platos; explorar conexiones culturales a través de la gastronomía."
        },
        steps: {
          en: [
            "Using a map of Colombia, talk about what kinds of foods are found in different regions.",
            "Set up a grocery store or market in the classroom for dramatic role play. What kinds of foods are familiar at the market, and what is new?",
            "Go to the campus cafeteria and interview the people who cook there. Learn what kinds of foods are served, where they come from, how they are made, etc.",
            "Explore the journey our food takes from where it is grown to our plate.",
            "Do simple cooking activities that highlight local foods."
          ],
          es: [
            "Usando un mapa de Colombia, habla sobre qué tipos de alimentos se encuentran en diferentes regiones.",
            "Monta un supermercado o un mercado en el aula para juegos de roles dramáticos. ¿Qué tipos de alimentos son familiares en el mercado y qué hay de nuevo?",
            "Ve a la cafetería del campus y entrevista a la gente que cocina allí. Aprende qué tipos de alimentos se sirven, de dónde vienen, cómo se elaboran, etc.",
            "Explora el viaje que hace nuestra comida desde donde se cultiva hasta nuestro plato.",
            "Realiza actividades culinarias sencillas que destaquen la comida local."
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: project-based inquiry; mapping foods to regions sparks dialogue.",
            "Montessori: practical life skills through role play in a classroom market.",
            "Nature-Based: explore food origins and sustainability.",
            "Play-Based Learning: dramatic play in the market fosters social interaction and joy.",
            "Complementary Curriculum: compelling materials (maps, local foods) and responsive scaffolding during interviews."
          ],
          es: [
            "Reggio Emilia: indagación basada en proyectos; mapear alimentos por regiones genera diálogo.",
            "Montessori: habilidades de vida práctica mediante juego de roles en un mercado del aula.",
            "Educación Basada en la Naturaleza: explorar el origen de los alimentos y la sostenibilidad.",
            "Aprendizaje Basado en el Juego: el juego dramático en el mercado fomenta la interacción social y la alegría.",
            "Currículo Complementario: materiales atractivos (mapas, alimentos locales) y andamiaje receptivo durante las entrevistas."
          ]
        }
      },
      {
        title: { en: "Family Recipes", es: "Recetas familiares" },
        ages: { en: "3–5 years", es: "3–5 años" },
        younger: {
          en: "Invite families to share a favorite snack idea and make a simple class book with pictures. Make a recipe together.",
          es: "Invita a las familias a compartir una idea favorita para un mecato y haz un cuaderno sencillo de clase con imágenes. Hagan una receta juntos."
        },
        resources: {
          en: ["Craft materials", "Cooking materials (bowls, spoons, ingredients)", "Books about family meals", "Paper for class recipe book"],
          es: ["Materiales de manualidades", "Materiales para cocinar (cuencos, cucharas, ingredientes)", "Libros sobre comidas familiares", "Papel para el libro de recetas de clase"]
        },
        goals: {
          en: "Understand how recipes are shared across families and cultures; practice collaboration through cooking.",
          es: "Entender cómo se comparten las recetas entre familias y culturas; practicar la colaboración a través de la cocina."
        },
        steps: {
          en: [
            "Create a class recipe book using recipes from children’s families or recipes of things they like to eat.",
            "Read books about family gatherings.",
            "Talk about how recipes are passed down through cultures. Think about how recipes change over time.",
            "Pick a few recipes to test at school. Collaborate with the kitchen staff to prepare meals using those recipes.",
            "Have children interview children from other classes to see what they like to eat.",
            "Work with the kitchen staff to design the menu for the week."
          ],
          es: [
            "Crea un libro de recetas para la clase usando recetas de las familias de los niños o recetas de cosas que les gusta comer.",
            "Lee libros sobre reuniones familiares.",
            "Habla de cómo las recetas se transmiten a través de las culturas. Piensa en cómo cambian las recetas con el tiempo.",
            "Elige algunas recetas para probar en el colegio. Colabora con el personal de cocina para preparar las comidas usando esas recetas.",
            "Que los niños entrevisten a niños de otras clases para ver qué cosas les gusta comer.",
            "Trabaja con el personal de cocina para diseñar el menú de la semana."
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: emergent curriculum through family contributions; the environment as third teacher with recipe displays.",
            "Waldorf: rhythm and cultural storytelling through food traditions.",
            "Play-Based Learning: joyful collaboration in cooking and sharing recipes.",
            "Individual Expression: children express identity through family dishes.",
            "Honoring Choice and Agency: children select recipes and help design menus."
          ],
          es: [
            "Reggio Emilia: currículo emergente mediante contribuciones familiares; el ambiente como tercer maestro con exhibición de recetas.",
            "Waldorf: ritmo y narración cultural a través de tradiciones alimentarias.",
            "Aprendizaje Basado en el Juego: colaboración alegre en cocinar y compartir recetas.",
            "Expresión Individual: los niños expresan identidad mediante platos familiares.",
            "Honrar la Elección y la Agencia: los niños seleccionan recetas y ayudan a diseñar menús."
          ]
        }
      },
      {
        title: { en: "Cooking Is Science!", es: "¡Cocinar es ciencia!" },
        ages: { en: "3–5 years", es: "3–5 años" },
        younger: {
          en: "Freeze fruit or melt chocolate and talk about what changed. Let children mix ingredients like flour and water to see what happens.",
          es: "Congela fruta o derrite chocolate y habla sobre qué ha cambiado. Deja que los niños mezclen ingredientes como harina y agua para ver qué pasa."
        },
        resources: {
          en: ["Cooking ingredients (flour, chocolate, eggs, butter)", "Cooking tools (whisks, bowls, measuring cups, freezer)", "Microscope or magnifying glass"],
          es: ["Ingredientes de cocina (harina, chocolate, huevos, mantequilla)", "Utensilios de cocina (batidores, cuencos, tazas medidoras, congelador)", "Microscopio o lupa"]
        },
        goals: {
          en: "Discover scientific changes in food (melting, freezing, mixing); learn how heat and cold affect food.",
          es: "Descubrir cambios científicos en los alimentos (derretir, congelar, mezclar); aprender cómo el calor y el frío afectan a la comida."
        },
        steps: {
          en: [
            "Explore the different reactions that happen when food is cooked. Talk about heat, cold, acid, etc.",
            "What happens when food is heated? Talk about how flavors mix, why some foods are not edible without cooking, and how foods change texture.",
            "Look at food under a microscope.",
            "Explore melting, freezing, blending, whipping, mixing, and other preparation techniques. Talk about what happens to the structure of the food as it is prepared.",
            "Explore egg whites.",
            "What happens when you mix chocolate and water?",
            "Make butter from scratch.",
            "Make bread from scratch and talk about yeast."
          ],
          es: [
            "Explora las diferentes reacciones que ocurren cuando se cocina la comida. Habla de calor, frío, ácido, etc.",
            "¿Qué pasa cuando se calienta la comida? Habla de cómo se mezclan los sabores, de por qué algunos alimentos no son comestibles sin cocinar y de cómo los alimentos cambian de textura.",
            "Observa la comida bajo un microscopio.",
            "Explora técnicas de derretido, congelación, batido, mezcla y otras técnicas de preparación. Habla sobre lo que ocurre con la estructura de la comida mientras se prepara.",
            "Explora las claras de huevo.",
            "¿Qué pasa cuando mezclas chocolate y agua?",
            "Prepara mantequilla desde cero.",
            "Prepara pan desde cero y habla de la levadura."
          ]
        },
        pedagogy: {
          en: [
            "Constructionism: hands-on learning through experiments like melting, mixing, and making butter.",
            "Reggio Emilia: inquiry-based exploration of chemical and physical changes.",
            "Montessori: sequenced steps for cooking and observing reactions.",
            "Play-Based Learning: joyful engagement in experiments and predictions.",
            "Complementary Curriculum: explicit presentation of scientific concepts with responsive scaffolding."
          ],
          es: [
            "Construccionismo: aprendizaje práctico mediante experimentos como derretir, mezclar y hacer mantequilla.",
            "Reggio Emilia: exploración basada en la indagación de cambios químicos y físicos.",
            "Montessori: pasos secuenciados para cocinar y observar reacciones.",
            "Aprendizaje Basado en el Juego: participación alegre en experimentos y predicciones.",
            "Currículo Complementario: presentación explícita de conceptos científicos con andamiaje receptivo."
          ]
        }
      },
      {
        title: { en: "Where Does Our Food Come From?", es: "¿De dónde viene nuestra comida?" },
        ages: { en: "All ages", es: "Todas las edades" },
        younger: {
          en: "Let children touch and smell the raw forms of foods they usually see processed (such as cacao, coconut, coffee, or cinnamon) at their own pace, and name what they notice.",
          es: "Deja que los niños toquen y huelan las formas crudas de alimentos que suelen ver procesados (como cacao, coco, café o canela) a su propio ritmo, y que nombren lo que notan."
        },
        resources: {
          en: ["Raw food samples (cacao, coconut, beans, spices)", "World map", "Cooking materials and tools", "Paper for mapping food origins"],
          es: ["Muestras de alimentos crudos (cacao, coco, alubias, especias)", "Mapa mundial", "Materiales y herramientas de cocina", "Papel para cartografiar los orígenes de los alimentos"]
        },
        goals: {
          en: "Understand food origins and processes; explore global food connections and plant sources.",
          es: "Comprender los orígenes y procesos de los alimentos; explorar las conexiones alimentarias globales y las fuentes vegetales."
        },
        steps: {
          en: [
            "Explore the journey our food takes from where it is grown to our plate.",
            "Let children explore the raw forms of foods they typically see after they have been processed (for example: cacao, coconut, beans, coffee, cinnamon). Talk about texture, taste, and the processes foods go through to become what we buy and see every day.",
            "Make foods from scratch.",
            "Explore how food moves around the world and which foods are native to different parts of the world.",
            "Taste different spices and talk about what plants they come from.",
            "What fruits and vegetables are related to each other? Make a map."
          ],
          es: [
            "Explora el camino que hace nuestra comida desde donde se cultiva hasta nuestro plato.",
            "Deja que los niños exploren las formas crudas de los alimentos que suelen ver después de ser procesados (por ejemplo: cacao, coco, alubias, café, canela). Habla de textura, sabor y los procesos que los alimentos deben seguir para convertirse en lo que compramos y vemos a diario.",
            "Preparen comida desde cero.",
            "Explora cómo se mueve la comida por el mundo y qué alimentos son nativos de diferentes partes del mundo.",
            "Prueba diferentes especias y habla sobre de qué plantas provienen.",
            "¿Qué frutas y verduras están relacionadas entre sí? Hagan un mapa."
          ]
        },
        pedagogy: {
          en: [
            "Nature-Based: connect raw ingredients to their natural sources; ecological awareness.",
            "Reggio Emilia: project-based inquiry through mapping food origins.",
            "Montessori: structured independence in sorting raw versus processed foods."
          ],
          es: [
            "Educación Basada en la Naturaleza: conectar ingredientes crudos con sus fuentes naturales; conciencia ecológica.",
            "Reggio Emilia: indagación basada en proyectos mediante el mapeo del origen de los alimentos.",
            "Montessori: independencia estructurada al clasificar alimentos crudos frente a procesados."
          ]
        }
      },
      {
        title: { en: "Foods of the World", es: "Alimentos del mundo" },
        ages: { en: "All ages", es: "Todas las edades" },
        younger: {
          en: "Look at a big map and point to where a favorite fruit grows. Try new foods and talk about what they look and taste like.",
          es: "Mira un mapa grande y señala dónde crece tu fruta favorita. Prueba nuevos alimentos y habla sobre cómo son y saben."
        },
        resources: {
          en: ["World map", "Food samples from different cultures", "Books about food traditions", "Cooking tools and materials"],
          es: ["Mapa mundial", "Muestras de comida de diferentes culturas", "Libros sobre tradiciones culinarias", "Utensilios y materiales de cocina"]
        },
        goals: {
          en: "Explore cultural diversity through food; learn how food connects people around the world.",
          es: "Explorar la diversidad cultural a través de la comida; aprender cómo la comida conecta a las personas de todo el mundo."
        },
        steps: {
          en: [
            "Using a world map, explore where different foods are grown.",
            "What foods are connected to different cultures?",
            "How does food connect different cultures to each other?",
            "Taste foods from around the world.",
            "Explore cooking methods unique to different parts of the world.",
            "Read books about food in different cultures."
          ],
          es: [
            "Utilizando un mapa mundial, explora dónde se cultivan diferentes alimentos.",
            "¿Qué alimentos están conectados a diferentes culturas?",
            "¿Cómo conecta la comida a las diferentes culturas entre sí?",
            "Prueba alimentos de todo el mundo.",
            "Explora métodos de cocina únicos de diferentes partes del mundo.",
            "Lee libros sobre gastronomía en diferentes culturas."
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: emergent inquiry into cultural connections through food.",
            "Waldorf: imaginative storytelling about food traditions and rhythms of meals.",
            "Play-Based Learning: joyful tasting and role play of global cooking methods.",
            "Complementary Curriculum: compelling materials (world map, diverse foods) and responsive scaffolding during discussions.",
            "Individual Expression: children share preferences and cultural stories."
          ],
          es: [
            "Reggio Emilia: indagación emergente sobre conexiones culturales a través de la comida.",
            "Waldorf: narración imaginativa sobre tradiciones alimentarias y ritmos de las comidas.",
            "Aprendizaje Basado en el Juego: degustación alegre y juego de roles sobre métodos de cocina globales.",
            "Currículo Complementario: materiales atractivos (mapa mundial, alimentos diversos) y andamiaje receptivo durante las discusiones.",
            "Expresión Individual: los niños comparten preferencias e historias culturales."
          ]
        }
      }
    ]
  },

  /* ==========================================================
     3. WEATHER DETECTIVES / DETECTIVES METEOROLÓGICOS
     Replaces the older version in index.html. Remove that one.
     ========================================================== */
  {
    id: "weather-detectives",
    area: "our-senses",
    name: { en: "Weather Detectives", es: "Detectives meteorológicos" },
    description: {
      en: "Through observation and play, children investigate different kinds of weather, including rain, sun, wind, and clouds, to discover how weather affects what we see, hear, and feel.",
      es: "A través de la observación y el juego, los niños investigan diferentes tipos de clima, incluyendo lluvia, sol, viento y nubes, para descubrir cómo el tiempo afecta lo que vemos, oímos y sentimos."
    },
    drivingQuestions: {
      en: [
        "Why does the weather change from day to day?",
        "What are seasons?",
        "How does the sun affect the Earth?",
        "What makes clouds and fog?",
        "How do storms, tornadoes, and hurricanes work?",
        "How do people learn about the weather?"
      ],
      es: [
        "¿Por qué cambia el tiempo de un día para otro?",
        "¿Qué son las estaciones?",
        "¿Cómo afecta el sol a la Tierra?",
        "¿Qué causa las nubes y la niebla?",
        "¿Cómo se forman las tormentas, los tornados y los huracanes?",
        "¿Cómo se informan las personas sobre el tiempo?"
      ]
    },
    activities: [
      {
        title: { en: "Weather Journaling", es: "Registro del tiempo" },
        ages: { en: "1–5 years", es: "1–5 años" },
        younger: {
          en: "Use weather picture cards. Invite children to choose the card that matches the day and stick it on a board. Use sensory words like warm, wet, bright, or windy.",
          es: "Usar tarjetas con imágenes meteorológicas. Invita a los niños a elegir la tarjeta que coincida con el día y pegarla en un panel. Usa palabras sensoriales como cálido, húmedo, brillante o ventoso."
        },
        resources: {
          en: ["Blank paper or small notebooks", "Crayons, markers, or colored pencils", "Weather symbol cards (sun, cloud, rain, wind)", "Chart paper or board", "Stickers (optional)"],
          es: ["Papel en blanco o cuadernos pequeños", "Crayones, marcadores o lápices de colores", "Tarjetas de símbolos del clima (sol, nube, lluvia, viento)", "Papel o cartón gráfico", "Calcomanías (opcionales)"]
        },
        goals: {
          en: "Build daily observation skills; develop weather-related vocabulary; encourage symbolic representation through drawing; foster routine and group discussion; connect children to local weather patterns in Medellín.",
          es: "Desarrollar habilidades diarias de observación; desarrollar vocabulario relacionado con el clima; fomentar la representación simbólica a través del dibujo; fomentar la rutina y la discusión en grupo; conectar a los niños con los patrones meteorológicos locales de Medellín."
        },
        steps: {
          en: [
            "Begin each day by looking outside together and asking: “What is the weather like today?”",
            "Talk about what children notice: sun, clouds, rain, objects moving in the wind, fog in the valley, etc.",
            "Have children draw the weather they see using crayons, markers, or finger paint in a notebook or on canvas.",
            "Create a simple class weather chart using symbols (sun, cloud, rain, wind).",
            "Connect to Medellín by noting how the weather can change quickly during the day, using several observations."
          ],
          es: [
            "Empieza cada día mirando juntos hacia afuera y preguntando: “¿Cómo está el tiempo hoy?”",
            "Habla sobre lo que notan los niños: sol, nubes, lluvia, objetos que se mueven con el viento, niebla en el valle, etc.",
            "Pide a los niños que dibujen el tiempo que ven usando crayones, marcadores o pintura con los dedos, en un cuaderno o lienzo.",
            "Crea un gráfico sencillo del clima de la clase usando símbolos (sol, nube, lluvia, viento).",
            "Conecta con Medellín observando cómo el tiempo puede cambiar rápidamente durante el día, con varias observaciones."
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: emergent inquiry through daily observation; the environment as third teacher with weather charts and notebooks.",
            "Montessori: structured independence in recording observations; sequenced materials for journaling.",
            "Waldorf: rhythm and ritual in starting the day with a weather reflection.",
            "Play-Based Learning: joyful engagement in drawing and discussing weather.",
            "Making Learning Visible: document weather changes through charts and drawings."
          ],
          es: [
            "Reggio Emilia: indagación emergente a través de la observación diaria; el ambiente como tercer maestro con gráficos del clima y cuadernos.",
            "Montessori: independencia estructurada en el registro de observaciones; materiales secuenciados para el diario.",
            "Waldorf: ritmo y ritual al comenzar el día con una reflexión sobre el clima.",
            "Aprendizaje Basado en el Juego: participación alegre al dibujar y conversar sobre el clima.",
            "Hacer Visible el Aprendizaje: documentar los cambios del clima mediante gráficos y dibujos."
          ]
        }
      },
      {
        title: { en: "Making Clouds in a Jar", es: "Hacer nubes en un tarro" },
        ages: { en: "1–5 years", es: "1–5 años" },
        younger: {
          en: "Observation is the focus. Have children watch the colors fall and describe what they see using simple words like falling, dripping, or rain.",
          es: "La observación es el foco. Haz que los niños observen cómo caen los colores y describan lo que ven usando palabras sencillas como caída, goteo o lluvia."
        },
        resources: {
          en: ["Clear glass or plastic jars", "Warm water", "Shaving cream", "Food coloring or liquid watercolor", "Droppers or pipettes", "Tray or mat for spills"],
          es: ["Tarros de vidrio o plástico transparente", "Agua tibia", "Crema de afeitar", "Colorante alimentario o acuarela líquida", "Goteros o pipetas", "Bandeja o esterilla para derrames"]
        },
        goals: {
          en: "Introduce basic concepts of clouds and rain; encourage cause-and-effect thinking; support sensory exploration and curiosity; build early science language (rain, cloud, heavy, fall); connect rainfall to Medellín’s rivers and landscape.",
          es: "Introducir conceptos básicos sobre nubes y lluvia; fomentar el pensamiento de causa y efecto; apoyar la exploración sensorial y la curiosidad; construir lenguaje científico temprano (lluvia, nube, pesada, caer); conectar la lluvia con los ríos y el paisaje de Medellín."
        },
        steps: {
          en: [
            "Show photos of clouds, including those over Medellín’s mountains.",
            "Fill a clear jar with warm water and place shaving cream on top.",
            "Slowly drop colored water into the shaving cream and watch it drip down like “rain.”",
            "Ask guiding questions like “What happens when the cloud gets heavy?” and “Where does the rain go in our city?”",
            "Connect to local rivers and drainage systems like the Medellín River, and how rain feeds them."
          ],
          es: [
            "Muestra fotos de nubes, incluidas las que cubren las montañas de Medellín.",
            "Llena un tarro transparente con agua tibia y coloca crema de afeitar encima.",
            "Deja caer lentamente agua de colores sobre la crema de afeitar y observa cómo gotea como si fuera lluvia.",
            "Haz preguntas orientadoras como “¿Qué ocurre cuando la nube se vuelve densa?” y “¿A dónde va la lluvia en nuestra ciudad?”",
            "Conecta con los ríos y los sistemas de drenaje locales, como el río Medellín, y cómo la lluvia los alimenta."
          ]
        },
        pedagogy: {
          en: [
            "Montessori: a sensory-rich, hands-on experiment that can be done at a station.",
            "Constructionism: learning through active experimentation and cause-and-effect reasoning.",
            "Play-Based Learning: engages curiosity through a visually stimulating, interactive activity.",
            "Reggio Emilia: project-based inquiry; the hands-on experiment sparks dialogue.",
            "Complementary Curriculum: explicit presentation of steps with responsive scaffolding."
          ],
          es: [
            "Montessori: experimento sensorial, práctico y rico que puede realizarse en una estación.",
            "Construccionismo: aprendizaje mediante experimentación activa y razonamiento de causa y efecto.",
            "Aprendizaje Basado en el Juego: despierta la curiosidad con una actividad visualmente estimulante e interactiva.",
            "Reggio Emilia: indagación basada en proyectos; el experimento práctico genera diálogo.",
            "Currículo Complementario: presentación explícita de los pasos con andamiaje receptivo."
          ]
        }
      },
      {
        title: { en: "Sunprinting with Cyanotypes", es: "Impresión solar con cianotipos" },
        ages: { en: "3–5 years", es: "3–5 años" },
        younger: {
          en: "Pre-arrange objects for them and focus on choosing shapes and noticing the color change after exposure.",
          es: "Prepara los objetos con antelación y céntrate en elegir formas y notar el cambio de color tras la exposición."
        },
        resources: {
          en: ["Sunprint (cyanotype) paper", "Natural materials (leaves, flowers, sticks)", "Clear acrylic sheets or plastic", "Water trays or buckets", "Drying rack or flat surface"],
          es: ["Papel sunprint (cianotipo)", "Materiales naturales (hojas, flores, palitos)", "Láminas de acrílico o plástico transparente", "Bandejas o cubetas de agua", "Escurridor o superficie plana"]
        },
        goals: {
          en: "Explore the effect of sunlight on materials; encourage creativity and design thinking; build understanding of the sun’s role on Earth; strengthen fine motor skills; connect sunlight to Medellín’s climate and plant life.",
          es: "Explorar el efecto de la luz solar sobre los materiales; fomentar la creatividad y el pensamiento de diseño; construir la comprensión del papel del sol en la Tierra; fortalecer la motricidad fina; conectar la luz solar con el clima y la vegetación de Medellín."
        },
        steps: {
          en: [
            "Collect natural objects from the outdoor areas or playground, including leaves, flowers, small sticks, and rocks.",
            "On a sunny day, using prepared cyanotype paper, have children place the objects on the paper and expose them to sunlight.",
            "Rinse and reveal the prints, then discuss the color change depending on exposure to sunlight.",
            "Discuss: “How does the sun help plants grow?” and “How does it affect things like the ground, buildings, and weather?”"
          ],
          es: [
            "Recoge objetos naturales de las zonas exteriores o del patio de juegos, como hojas, flores, palitos pequeños y piedras.",
            "En un día soleado, con papel de cianotipo preparado, pide a los niños que coloquen los objetos sobre el papel y lo expongan a la luz del sol.",
            "Enjuaga y revela las impresiones, y luego comenta el cambio de color según la exposición a la luz solar.",
            "Conversen: “¿Cómo ayuda el sol a que crezcan las plantas?” y “¿Cómo afecta cosas como el suelo, los edificios y el clima?”"
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: encourages creativity and exploration of light and shadow through natural materials.",
            "Nature-Based: uses outdoor sunlight and natural objects to connect learning to the environment.",
            "Constructionism: children create tangible artifacts (prints) that represent their understanding of sunlight.",
            "Montessori: sequenced steps for exposure and rinsing of prints.",
            "Waldorf: sensory-rich experience and rhythm through outdoor collection.",
            "Play-Based Learning: joyful exploration of light and shadow.",
            "Individual Expression: art as a language of learning through sunprints."
          ],
          es: [
            "Reggio Emilia: fomenta la creatividad y la exploración de la luz y la sombra mediante materiales naturales.",
            "Educación Basada en la Naturaleza: usa la luz solar y los objetos naturales para conectar el aprendizaje con el entorno.",
            "Construccionismo: los niños crean artefactos tangibles (impresiones) que representan su comprensión de la luz solar.",
            "Montessori: pasos secuenciados para la exposición y el enjuague de las impresiones.",
            "Waldorf: experiencia sensorial rica y ritmo mediante la recolección al aire libre.",
            "Aprendizaje Basado en el Juego: exploración alegre de la luz y la sombra.",
            "Expresión Individual: el arte como lenguaje de aprendizaje a través de las impresiones solares."
          ]
        }
      },
      {
        title: { en: "Neighborhood Weather Reporters", es: "Reporteros meteorológicos del barrio" },
        ages: { en: "3–5 years", es: "3–5 años" },
        younger: {
          en: "Simplify reporting with pictures or symbols of weather, asking children to point and share.",
          es: "Simplifica el reporte con imágenes o símbolos del clima, pidiendo a los niños que señalen y compartan."
        },
        resources: {
          en: ["Cardboard tubes or toy microphones", "Clipboards or cardboard with paper", "Markers or crayons", "Camera, tablet, or phone (optional)", "Simple weather icons"],
          es: ["Tubos de cartón o micrófonos de juguete", "Portapapeles o cartón con papel", "Marcadores o crayones", "Cámara, tableta o teléfono (opcional)", "Íconos meteorológicos simples"]
        },
        goals: {
          en: "Understand how people learn and share weather information; build confidence in communication and storytelling; develop observation and reporting skills; encourage imaginative role play; strengthen community awareness and connection.",
          es: "Entender cómo las personas aprenden y comparten información meteorológica; construir confianza en la comunicación y la narración; desarrollar habilidades de observación y reporte; fomentar el juego de roles imaginativo; fortalecer la conciencia y la conexión comunitaria."
        },
        steps: {
          en: [
            "Talk about how people learn about the weather (TV, radio, internet, apps).",
            "Take a short walk around the school, playground, or neighborhood to observe weather conditions.",
            "Children pretend to be weather reporters, taking turns giving forecasts. (This can be silly if students want to tell a story.)",
            "Record short “reports” for Medellín, and also for other places students choose or invent.",
            "Create a reporting “studio” where children share their reports with the group."
          ],
          es: [
            "Habla sobre cómo la gente aprende sobre el tiempo (televisión, radio, internet, aplicaciones).",
            "Da un pequeño paseo por el colegio, el patio de juegos o el barrio para observar las condiciones meteorológicas.",
            "Los niños pueden fingir ser reporteros meteorológicos, turnándose para dar predicciones. (Puede resultar divertido si quieren contar una historia.)",
            "Graben breves informes para Medellín, y también para otros lugares que los niños elijan o inventen.",
            "Crea un estudio de reportería donde los niños compartan sus informes con el grupo."
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: collaborative storytelling and documentation of observations.",
            "Montessori: builds practical life skills through role play and communication.",
            "Play-Based Learning: uses imaginative role play to make learning engaging."
          ],
          es: [
            "Reggio Emilia: narración colaborativa y documentación de observaciones.",
            "Montessori: fomenta habilidades de vida práctica mediante juego de roles y comunicación.",
            "Aprendizaje Basado en el Juego: utiliza juego imaginativo para hacer el aprendizaje atractivo."
          ]
        }
      },
      {
        title: { en: "Visibility and Foggy Conditions", es: "Condiciones de niebla: visibilidad" },
        ages: { en: "2–5 years", es: "2–5 años" },
        younger: {
          en: "Let children explore mist with their hands and observe nearby objects, using words like clear and not clear.",
          es: "Deja que los niños exploren la neblina con las manos y observen objetos cercanos, usando palabras como claro y no claro."
        },
        resources: {
          en: ["Spray bottles with water", "Humidifier", "Goggles", "Flashlights", "Small objects or cones", "Open space indoors or outdoors", "Photos of fog in Medellín"],
          es: ["Pulverizadores con agua", "Humidificador", "Gafas de protección", "Linternas", "Objetos pequeños o conos", "Espacio abierto en interiores o exteriores", "Fotos de niebla en Medellín"]
        },
        goals: {
          en: "Understand how fog affects visibility; build awareness of environmental conditions; encourage spatial awareness and movement; develop descriptive language (clear, blurry, close, far); connect learning to Medellín’s mountainous geography.",
          es: "Entender cómo la niebla afecta a la visibilidad; fomentar la concienciación sobre las condiciones medioambientales; fomentar la conciencia espacial y el movimiento; desarrollar un lenguaje descriptivo (claro, borroso, cercano, lejano); conectar el aprendizaje con la geografía montañosa de Medellín."
        },
        steps: {
          en: [
            "Create a “foggy” sensory area using spray bottles and humidifiers with water mist. Goggles can be used.",
            "Set up objects at different distances and ask children what they can or cannot see.",
            "Discuss: “How does fog change how we move or see?” “Why do people slow down in fog?” “Why is it foggy in Medellín, especially in the mornings?”"
          ],
          es: [
            "Crea una zona sensorial con neblina usando pulverizadores y humidificadores con agua en forma de niebla. Se pueden usar gafas de protección.",
            "Coloca objetos a diferentes distancias y pregunta a los niños qué pueden o no pueden ver.",
            "Conversen: “¿Cómo cambia la niebla la forma en que nos movemos o vemos?” “¿Por qué la gente disminuye la velocidad con niebla?” “¿Por qué hay niebla en Medellín, sobre todo por las mañanas?”"
          ]
        },
        pedagogy: {
          en: [
            "Montessori: hands-on exploration of visibility and spatial awareness.",
            "Nature-Based: connects foggy conditions to Medellín’s mountainous geography.",
            "Waldorf: sensory-rich experience in a foggy play area.",
            "Reggio Emilia: inquiry-based discussion about visibility and movement.",
            "Play-Based Learning: joyful exploration of what can and cannot be seen.",
            "Complementary Curriculum: explicit presentation with guided noticing."
          ],
          es: [
            "Montessori: ofrece exploración práctica de la visibilidad y la conciencia espacial.",
            "Educación Basada en la Naturaleza: conecta las condiciones de niebla con la geografía montañosa de Medellín.",
            "Waldorf: experiencia sensorial rica en un área de juego con niebla.",
            "Reggio Emilia: discusión basada en la indagación sobre visibilidad y movimiento.",
            "Aprendizaje Basado en el Juego: exploración alegre de lo que se puede y no se puede ver.",
            "Currículo Complementario: presentación explícita con observación guiada."
          ]
        }
      },
      {
        title: { en: "Tornado Tubes: Exploring Storms", es: "Tubos de tornado: explorando tormentas" },
        ages: { en: "2–5 years", es: "2–5 años" },
        younger: {
          en: "Focus on the spiraling of the bottle. Spinning makes the water move.",
          es: "Concéntrate en la espiral de la botella. Girar hace que el agua se mueva."
        },
        resources: {
          en: ["Two clear plastic bottles per group (sizes can vary)", "Tornado tube connectors or strong tape", "Water", "Non-toxic, biodegradable glitter", "Towels and trays"],
          es: ["Dos botellas de plástico transparente por grupo (los tamaños pueden variar)", "Conectores para tubo de tornado o cinta resistente", "Agua", "Brillantina no tóxica y biodegradable", "Toallas y bandejas"]
        },
        goals: {
          en: "Explore movement and storms in weather systems; develop scientific inquiry through experimentation; strengthen hand-eye coordination; encourage descriptive language (fast, slow, spinning).",
          es: "Explorar el movimiento y las tormentas en los sistemas meteorológicos; desarrollar la indagación científica mediante la experimentación; fortalecer la coordinación mano-ojo; fomentar el lenguaje descriptivo (rápido, lento, girando)."
        },
        steps: {
          en: [
            "Introduce storms with pictures or videos of swirling winds, such as tornadoes or hurricanes.",
            "Connect two plastic bottles with a tornado tube, and fill one with water and glitter.",
            "Twist and observe the spinning motion.",
            "Discuss: “What makes the water move?” “Is this gentle or strong weather?” “How does spinning it faster or slower change it?”"
          ],
          es: [
            "Presenta las tormentas con imágenes o videos de vientos en remolino, como tornados o huracanes.",
            "Conecta dos botellas de plástico con un tubo de tornado; llena una con agua y brillantina.",
            "Gira y observa el movimiento en espiral.",
            "Conversen: “¿Qué hace que el agua se mueva?” “¿Es un tiempo suave o fuerte?” “¿Cómo cambia si lo giramos más rápido o más despacio?”"
          ]
        },
        pedagogy: {
          en: [
            "Montessori: builds coordination and independence through manipulation of materials.",
            "Constructionism: hands-on learning by creating a tornado effect.",
            "Reggio Emilia: project-based inquiry; the environment as third teacher with visual provocations.",
            "Play-Based Learning: active engagement and experimentation with speed and motion.",
            "Complementary Curriculum: responsive scaffolding during observation and discussion."
          ],
          es: [
            "Montessori: desarrolla la coordinación y la independencia mediante la manipulación de materiales.",
            "Construccionismo: aprendizaje práctico creando un efecto de tornado.",
            "Reggio Emilia: indagación basada en proyectos; el ambiente como tercer maestro con provocaciones visuales.",
            "Aprendizaje Basado en el Juego: participación activa y experimentación con velocidad y movimiento.",
            "Currículo Complementario: andamiaje receptivo durante la observación y la discusión."
          ]
        }
      }
    ]
  },

  /* ==========================================================
     4. FIVE SENSES SCAVENGER HUNT / BÚSQUEDA DEL TESORO DE LOS CINCO SENTIDOS
     Description only in the source. Marked for future development.
     ========================================================== */
  {
    id: "five-senses-scavenger-hunt",
    area: "our-senses",
    name: { en: "Five Senses Scavenger Hunt", es: "Búsqueda del tesoro de los Cinco Sentidos" },
    description: {
      en: "A scavenger hunt through different environments and contexts where children use their five senses to discover and identify objects.",
      es: "Una búsqueda del tesoro a través de diferentes entornos y contextos donde los niños deben usar sus cinco sentidos para descubrir e identificar objetos."
    },
    future: true,
    activities: []
  }

);