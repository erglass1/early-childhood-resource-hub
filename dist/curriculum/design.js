// design.js
// Design & Creative Expression (Diseño y expresión creativa)
// Projects: Inventing Instruments, Arts of Colombia, Flowers in Bloom
// Load AFTER extra-projects.js, our-senses.js, rhythms.js, caring.js, and patterns.js. Uses push so it never overwrites other files.

window.EXTRA_PROJECTS = window.EXTRA_PROJECTS || [];
window.EXTRA_PROJECTS.push(

  /* ==========================================================
     1. INVENTING INSTRUMENTS / INVENTANDO INSTRUMENTOS
     ========================================================== */
  {
    id: "inventing-instruments",
    area: "design",
    name: { en: "Inventing Instruments", es: "Inventando instrumentos" },
    description: {
      en: "Children explore how sound is created by designing and experimenting with simple instruments using everyday, recycled, and found materials.",
      es: "Los niños exploran cómo se crea el sonido diseñando y experimentando con instrumentos sencillos, utilizando materiales cotidianos, reciclados y encontrados en el medio."
    },
    drivingQuestions: {
      en: [
        "What is sound? What is vibration?",
        "How can we make sounds that are louder or softer?",
        "How do we sing?",
        "How do we collect and record sounds?",
        "What is music?",
        "Do animals other than humans make music?"
      ],
      es: [
        "¿Qué es el sonido? ¿Qué es la vibración?",
        "¿Cómo podemos hacer sonidos más fuertes o más suaves?",
        "¿Cómo cantamos?",
        "¿Cómo recogemos y grabamos sonidos?",
        "¿Qué es la música?",
        "¿Los animales que no son humanos hacen música?"
      ]
    },
    activities: [
      {
        title: { en: "Kazoos vs. Whistles", es: "Kazoos vs. silbatos" },
        ages: { en: "1–5 years", es: "1–5 años" },
        younger: {
          en: "Stick with one instrument or the other. Practice starting and stopping in a game-like way.",
          es: "Quizá sigue usando un instrumento u otro. Practica que los niños puedan empezar y parar al estilo de un juego de órdenes."
        },
        resources: {
          en: ["Child-safe kazoos", "Child-safe whistles, including hand, paper, or grass whistles", "Mirror (optional, to observe mouth movement)", "Clean wipes for hygiene"],
          es: ["Kazoos seguros para niños", "Silbatos seguros para niños, incluidos silbatos de mano, de papel o de hierba", "Espejo (opcional, para observar el movimiento de la boca)", "Toallitas limpias para la higiene"]
        },
        goals: {
          en: "Distinguish between sound made by vibration (voice) and sound made by moving air; build early understanding of how instruments work; strengthen oral motor control and breath awareness; encourage curiosity about making sounds.",
          es: "Diferenciar entre el sonido producido por vibración (voz) y el producido por aire en movimiento; construir una comprensión temprana de cómo funcionan los instrumentos; fortalecer el control motor oral y la conciencia de la respiración; fomentar la curiosidad por crear sonidos."
        },
        steps: {
          en: [
            "Introduce two sound-making tools, kazoos and whistles. Let students try each one and notice the differences. Use mirrors or partners so students can learn about themselves as they play.",
            "Guide the experience with questions: “What do you do with your mouth for each one?” “Do you blow or hum?” “Which one vibrates?”",
            "Use adjectives to describe sounds: buzzy versus clear, loud versus soft. What works with one and not the other?",
            "Connect to sounds children have heard on the street, at the carnival, or at home during celebrations."
          ],
          es: [
            "Presenta dos herramientas para crear sonido, los kazoos y los silbatos. Permite que los niños prueben cada una y noten las diferencias. Usa espejos o compañeros para que los niños aprendan sobre sí mismos mientras juegan.",
            "Guía la experiencia con preguntas: “¿Qué haces con la boca en cada una?” “¿Soplas o tarareas?” “¿Cuál vibra?”",
            "Usa adjetivos para describir los sonidos: zumbido frente a claro, fuerte frente a suave. ¿Qué funciona con una y no con la otra?",
            "Conecta con sonidos que los niños han escuchado en la calle, en el carnaval o en casa durante las celebraciones."
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: observation, comparison, and discovery of sound through guided inquiry.",
            "Montessori: fine oral-motor control and independence through exploring breath-based instruments.",
            "Play-Based Learning: playful sound exploration to compare vibration and airflow."
          ],
          es: [
            "Reggio Emilia: observación, comparación y descubrimiento del sonido mediante indagación guiada.",
            "Montessori: control oral-motor fino e independencia al explorar instrumentos basados en la respiración.",
            "Aprendizaje Basado en el Juego: exploración lúdica del sonido para comparar vibración y flujo de aire."
          ]
        }
      },
      {
        title: { en: "Percussion Instruments", es: "Instrumentos de percusión" },
        ages: { en: "1–5 years", es: "1–5 años" },
        younger: {
          en: "Focus on tapping and shaking. Encourage turn-taking and rhythm copying.",
          es: "Concéntrate en golpear y agitar. Fomenta la toma de turnos y la imitación del ritmo."
        },
        resources: {
          en: ["Recycled containers (cans, boxes)", "Balloons, fabric, plastic wrap", "Rubber bands or tape", "Sticks or hands"],
          es: ["Envases reciclados (latas, cajas)", "Globos, tela, película plástica", "Ligas o cinta adhesiva", "Palitos o manos"]
        },
        goals: {
          en: "Explore vibration as the source of sound; develop rhythm and coordination; encourage experimentation; build cultural awareness.",
          es: "Explorar la vibración como fuente del sonido; desarrollar el ritmo y la coordinación; fomentar la experimentación; construir conciencia cultural."
        },
        steps: {
          en: [
            "Introduce percussion and rhythm with claps and taps in time.",
            "Build simple membranophones using recycled containers, cardboard, and stretched materials such as rubber gloves and balloons.",
            "Play with different materials to make varied sounds (fabric to dampen, plastic, paper, etc.).",
            "Discuss: “Which instruments sound louder? Why?” “How do you count music?”",
            "Bring in Colombian instruments such as tambora, bomba, cununo, guache, and guiro."
          ],
          es: [
            "Introduce el concepto de percusión y ritmo con palmadas y golpecitos al compás.",
            "Construye membranófonos sencillos usando recipientes reciclados, cartón y materiales estirados, como guantes de caucho y globos.",
            "Juega con diferentes materiales para producir sonidos variados (tela para apagar el sonido, plástico, papel, etc.).",
            "Conversen: “¿Qué instrumentos suenan más fuerte? ¿Por qué?” “¿Cómo se cuenta la música?”",
            "Incorpora instrumentos colombianos como la tambora, la bomba, el cununo, el guache y el guiro."
          ]
        },
        pedagogy: {
          en: [
            "Montessori: sensory, hands-on work creating and playing percussion instruments.",
            "Waldorf: group playing and performance with percussion.",
            "Constructionism: children build their own membranophones and learn by creating them.",
            "Play-Based Learning: makes rhythm exploration joyful through tapping, shaking, and making beats.",
            "Cultural Awareness: connects to Colombian percussion traditions and regional instruments."
          ],
          es: [
            "Montessori: trabajo sensorial y práctico creando y tocando instrumentos de percusión.",
            "Waldorf: interpretación grupal con instrumentos de percusión.",
            "Construccionismo: los niños construyen sus propios membranófonos y aprenden creándolos.",
            "Aprendizaje Basado en el Juego: hace alegre la exploración del ritmo mediante golpear, agitar y crear pulsos.",
            "Conciencia Cultural: conecta con las tradiciones de percusión colombianas e instrumentos regionales."
          ]
        }
      },
      {
        title: { en: "Singing Together", es: "Cantando juntos" },
        ages: { en: "1–5 years", es: "1–5 años" },
        younger: {
          en: "Focus on vocal play and games rather than full songs. Encourage different types of vocalization, including humming, animal sounds, whispers, and call-and-response. Use repetition, and celebrate all sounds, not only the accurate ones.",
          es: "Concéntrate en el juego vocal y los juegos en lugar de canciones completas. Fomenta distintos tipos de vocalización, como tarareos, sonidos de animales, susurros y llamada y respuesta. Usa la repetición y celebra todos los sonidos, no solo los precisos."
        },
        resources: {
          en: ["Songs to sing", "Open space where loud voices are welcome"],
          es: ["Canciones para cantar", "Espacio abierto donde se pueda alzar la voz"]
        },
        goals: {
          en: "Understand sound as vibration coming from the body; build confidence in listening and social connection; encourage expressive communication.",
          es: "Entender el sonido como vibración que proviene del cuerpo; ganar confianza al escuchar y conectar con los demás; fomentar la comunicación expresiva."
        },
        steps: {
          en: [
            "Sing simple songs together, and experiment with singing loudly, softly, and at different speeds.",
            "Introduce harmony and discord through games, using movement for different types of sound. For example, arms raised for higher pitches, or faces covered for quiet dynamics.",
            "Discuss: “What songs do you like to sing with your family?” “What songs do you like?” “How does the number of people singing change the sound?”"
          ],
          es: [
            "Canta canciones sencillas juntos y experimenta cantando alto, suave y a diferentes velocidades.",
            "Introduce armonía y disonancia mediante juegos, incorporando movimiento para distintos tipos de sonido. Por ejemplo, brazos levantados para tonos agudos o caras cubiertas para un ritmo silencioso.",
            "Conversen: “¿Qué canciones te gusta cantar con tu familia?” “¿Qué canciones te gustan?” “¿Cómo cambia el sonido cuando cantan más personas?”"
          ]
        },
        pedagogy: {
          en: [
            "Waldorf: group singing and performance with voices.",
            "Social-Emotional Learning (SEL): strengthens connection, confidence, and emotional expression through group singing.",
            "Play-Based Learning: encourages exploration of the voice through vocal games and movement."
          ],
          es: [
            "Waldorf: canto grupal e interpretación con las voces.",
            "Aprendizaje Socioemocional (SEL): fortalece la conexión, la confianza y la expresión emocional mediante el canto grupal.",
            "Aprendizaje Basado en el Juego: fomenta la exploración de la voz mediante juegos vocales y movimiento."
          ]
        }
      },
      {
        title: { en: "Noise or Music? Listening Walk", es: "¿Ruido o música? Paseo de escucha" },
        ages: { en: "1–5 years", es: "1–5 años" },
        younger: {
          en: "Focus on listening. Stop often to point at sound sources and connect them to what children can see. Use volume words: loud, quiet, soft.",
          es: "Concéntrate en escuchar. Detente con frecuencia para señalar las fuentes de sonido y relacionarlas con lo que los niños pueden ver. Usa palabras de volumen: fuerte, bajo, suave."
        },
        resources: {
          en: ["Safety equipment so students can travel safely", "Sound recorder (optional)"],
          es: ["Equipo de seguridad para que los niños viajen con seguridad", "Grabadora de sonido (opcional)"]
        },
        goals: {
          en: "Build listening awareness; encourage reflection on sounds and intention; develop environmental awareness.",
          es: "Fomentar la conciencia auditiva; promover la reflexión sobre los sonidos y su intención; desarrollar la conciencia ambiental."
        },
        steps: {
          en: [
            "Take the class on a short, safe walk around the school, a park, or the neighborhood.",
            "Before leaving, encourage students to listen to all the sounds and think about whether they hear “music” or “noise.” This can include everything from traffic to voices, birds, construction, and actual music.",
            "Pause at stops along the walk to sort sounds into “music” and “noise,” with discussion. Emphasize that sounds can feel different to different people.",
            "Discuss: “Which sounds feel calm? Which feel loud?” “Which sounds are music and which are noise? Why?”"
          ],
          es: [
            "Lleva a la clase a dar un paseo corto y seguro por el colegio, un parque o el barrio.",
            "Antes de salir, anima a los estudiantes a escuchar todos los sonidos y a pensar si oyen “música” o “ruido”. Esto puede incluir desde el tráfico y las voces hasta los pájaros, la construcción o la música real.",
            "Haz pausas en las paradas del recorrido para ordenar los sonidos en “música” y “ruido”, con discusión. Enfatiza que los sonidos pueden sentirse diferentes para cada persona.",
            "Conversen: “¿Qué sonidos te resultan tranquilos? ¿Cuáles son ruidosos?” “¿Qué sonidos son música y cuáles son ruido? ¿Por qué?”"
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: deep listening and reflection on the environment as part of inquiry-based exploration.",
            "Nature-Based: engages directly with environmental sounds in the neighborhood or park.",
            "Play-Based Learning: turns sound exploration into an active game of noticing and categorizing.",
            "SEL: supports conversations about how different sounds make us feel."
          ],
          es: [
            "Reggio Emilia: escucha profunda y reflexión sobre el entorno como parte de la exploración basada en la indagación.",
            "Basado en la Naturaleza: participación directa con los sonidos ambientales del barrio o del parque.",
            "Aprendizaje Basado en el Juego: convierte la exploración sonora en un juego activo de observación y clasificación.",
            "SEL: apoya conversaciones sobre cómo nos hacen sentir distintos sonidos."
          ]
        }
      },
      {
        title: { en: "Do Animals Make Music?", es: "¿Los animales hacen música?" },
        ages: { en: "1–5 years", es: "1–5 años" },
        younger: {
          en: "Focus on imitation and movement, matching sounds with animal pictures and movements. Encourage playful vocal sounds, and celebrate exploration rather than classification.",
          es: "Concéntrate en la imitación y el movimiento, relacionando sonidos con imágenes y movimientos de animales. Fomenta sonidos vocales juguetones y celebra la exploración, no la clasificación."
        },
        resources: {
          en: ["Animal sound recordings or access to actual local wildlife", "Instruments and voice"],
          es: ["Grabaciones de sonidos de animales o acceso a fauna local real", "Instrumentos y voz"]
        },
        goals: {
          en: "Explore sound in nature; encourage curiosity and imitation; develop listening and expressive skills.",
          es: "Explorar el sonido en la naturaleza; fomentar la curiosidad y la imitación; desarrollar habilidades de escucha y expresión."
        },
        steps: {
          en: [
            "Listen to recordings of birds, frogs, and insects from the local region.",
            "Compare animal sounds to local instruments and human voices, and connect to Medellín’s biodiversity and nearby natural areas.",
            "Try to imitate animal sounds using instruments from other activities or with your voice.",
            "Discuss: “Is this music? Why or why not?”"
          ],
          es: [
            "Escucha grabaciones de aves, ranas e insectos de la región.",
            "Compara los sonidos de los animales con los instrumentos locales y las voces humanas, y conecta con la biodiversidad de Medellín y las áreas naturales cercanas.",
            "Intenta imitar sonidos de animales usando instrumentos de otras actividades o con la voz.",
            "Conversen: “¿Esto es música? ¿Por qué sí o por qué no?”"
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: observation of natural sounds to inspire wonder.",
            "Nature-Based: connects learning to Medellín’s biodiversity and local soundscapes.",
            "Play-Based Learning: joyful imitation and embodied play with animal movements and sounds."
          ],
          es: [
            "Reggio Emilia: observación de sonidos naturales para despertar el asombro.",
            "Basado en la Naturaleza: conecta el aprendizaje con la biodiversidad de Medellín y los paisajes sonoros de la fauna local.",
            "Aprendizaje Basado en el Juego: imitación alegre y juego corporal con movimientos y sonidos de animales."
          ]
        }
      },
      {
        title: { en: "String Sounds", es: "Sonidos de cuerda" },
        ages: { en: "1–5 years", es: "1–5 años" },
        younger: {
          en: "Use pre-made string boxes with thick rubber bands, and focus on touching and plucking. Have students rest their hands lightly on a box to feel the vibrations, and use words like pluck, buzz, sound, and string.",
          es: "Usa cajas de cuerdas ya preparadas con ligas gruesas, y céntrate en tocar y pulsar. Pide a los niños que apoyen suavemente las manos sobre la caja para sentir las vibraciones y usen palabras como pulsar, vibrar, sonido y cuerda."
        },
        resources: {
          en: ["Empty boxes, cans, containers", "Rubber bands, strings, hair ties (varied thickness)", "Tape (to secure if needed)"],
          es: ["Cajas vacías, latas, recipientes", "Ligas, cuerdas, ganchos para el pelo (de distintos grosores)", "Cinta adhesiva (para sujetar si es necesario)"]
        },
        goals: {
          en: "Explore vibration through strings and the resonance of materials; compare pitch and sound quality; build listening and sensory awareness.",
          es: "Explorar la vibración a través de las cuerdas y la resonancia de los materiales; comparar el tono y la calidad del sonido; desarrollar la escucha y la percepción sensorial."
        },
        steps: {
          en: [
            "Using strings, have students create a range of sounds by varying their technique and the instruments they use.",
            "Stretch rubber bands or strings across boxes or containers. These can vary in size, material, and density. For example, a sound will be different on an empty coffee can than on a full tissue box.",
            "Invite children to pluck, strum, or stretch the strings, and to try different materials.",
            "Compare sounds made by thick and thin strings, or by tight and loose strings.",
            "Discuss: “What happens when the string is tighter or looser?” “Does the sound change?” “Can you feel the vibration when the string moves?”",
            "Bring in Colombian string instruments such as the cuatro, the guitar, and the bandola."
          ],
          es: [
            "Con cuerdas, pide a los estudiantes que creen una variedad de sonidos cambiando la técnica y el estilo al tocar.",
            "Estira ligas o cuerdas sobre cajas o recipientes. Estos pueden variar en tamaño, material y densidad. Por ejemplo, el sonido será distinto con una lata de café vacía que con una caja de pañuelos llena.",
            "Invita a los niños a pulsar, rasguear o estirar las cuerdas, y a experimentar con diferentes materiales.",
            "Comparen los sonidos de cuerdas gruesas y delgadas, o de cuerdas tensas y flojas.",
            "Conversen: “¿Qué pasa cuando la cuerda está más tensa o más floja?” “¿Cambia el sonido?” “¿Pueden sentir la vibración cuando la cuerda se mueve?”",
            "Presenta instrumentos colombianos de cuerda como el cuatro, la guitarra y la bandola."
          ]
        },
        pedagogy: {
          en: [
            "Montessori: sensory, hands-on work creating and playing string instruments.",
            "Waldorf: group playing and performance with strings.",
            "Constructionism: children build their own string instruments and learn by creating them.",
            "Play-Based Learning: makes sound exploration joyful through trying string variations.",
            "Cultural Awareness: connects to Colombian musical traditions and regional instruments."
          ],
          es: [
            "Montessori: trabajo sensorial y práctico creando y tocando instrumentos de cuerda.",
            "Waldorf: interpretación grupal con instrumentos de cuerda.",
            "Construccionismo: los niños construyen sus propios instrumentos de cuerda y aprenden creándolos.",
            "Aprendizaje Basado en el Juego: hace alegre la exploración sonora al probar variaciones de cuerdas.",
            "Conciencia Cultural: conecta con las tradiciones musicales colombianas e instrumentos regionales."
          ]
        }
      }
    ]
  },

  /* ==========================================================
     2. ARTS OF COLOMBIA / ARTES DE COLOMBIA
     ========================================================== */
  {
    id: "arts-of-colombia",
    area: "design",
    name: { en: "Arts of Colombia", es: "Artes de Colombia" },
    description: {
      en: "This project invites children to explore the cultural diversity of Colombia through its artistic expressions: indigenous textiles, traditional music, Afro-Colombian rhythms, ceramics, masks, mural painting, and art inspired by nature. Through play, inquiry, and sensory experience, children discover how art tells stories, expresses identities, and connects communities.",
      es: "Este proyecto invita a los niños y niñas a explorar la diversidad cultural de Colombia a través de sus manifestaciones artísticas: tejidos indígenas, música tradicional, ritmos afrocolombianos, cerámicas, máscaras, pintura mural y arte inspirado en la naturaleza. Desde el juego, la indagación y la experiencia sensorial, los niños descubren cómo el arte cuenta historias, expresa identidades y conecta comunidades."
    },
    drivingQuestions: {
      en: [
        "What stories do the arts of Colombia tell?",
        "How do the colors, sounds, and textures of our country feel?",
        "What can we create inspired by Colombian communities?",
        "How do we use our hands, our bodies, and our imaginations to make art?",
        "Why is art important to individuals and communities?"
      ],
      es: [
        "¿Qué historias cuentan las artes de Colombia?",
        "¿Cómo se sienten los colores, sonidos y texturas de nuestro país?",
        "¿Qué podemos crear inspirados en las comunidades colombianas?",
        "¿Cómo usamos nuestras manos, nuestro cuerpo y nuestra imaginación para hacer arte?",
        "¿Por qué el arte es importante para las personas y las comunidades?"
      ]
    },
    activities: [
      {
        title: { en: "Weaving Wayuu Stories", es: "Tejiendo historias wayuu" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Through modeling of the activity, children are invited to weave with thick strips of felt on large grids, exploring only passing and pulling the strips.",
          es: "A través del modelado de la actividad, se invita a los niños a tejer con tiras gruesas de fieltro sobre rejillas grandes, explorando solo pasar y jalar."
        },
        resources: {
          en: ["Cardboard with loom-type slots", "Thick colored wool", "Photographs of Wayuu backpacks or blankets", "Baskets for organization"],
          es: ["Cartón con ranuras tipo telar", "Lanas gruesas de colores", "Fotografías de mochilas o mantas wayuu", "Canastas para organizar"]
        },
        goals: {
          en: "Explore patterns and sequences; develop fine motor skills; recognize cultural diversity.",
          es: "Explorar patrones y secuencias; desarrollar la motricidad fina; reconocer la diversidad cultural."
        },
        steps: {
          en: [
            "Explore Wayuu colors and patterns through images and real samples.",
            "Children create small woven pieces with wool, following simple sequences.",
            "Encourage invention: let them design patterns that represent ideas, emotions, or personal stories.",
            "While weaving, ask: “What story do I want to tell with my colors?” “How can I change a pattern if I want it to look different?”",
            "Display the fabrics and invite children to share the meaning behind their designs with the group."
          ],
          es: [
            "Explora los colores y patrones wayuu a través de imágenes y muestras reales.",
            "Los niños crean pequeñas piezas tejidas con lana, siguiendo secuencias sencillas.",
            "Fomenta la invención: que diseñen patrones que representen ideas, emociones o historias personales.",
            "Mientras tejen, pregunta: “¿Qué historia quiero contar con mis colores?” “¿Cómo puedo cambiar un patrón si quiero que se vea diferente?”",
            "Exhibe las telas e invita a los niños a compartir con el grupo el significado de sus diseños."
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: emergent inquiry through cultural patterns; the environment as third teacher with colorful yarns and looms.",
            "Constructionism: children create their own artifacts.",
            "Montessori: sequenced steps for weaving promote structured independence.",
            "Waldorf: rhythm and sensory-rich experience through tactile work with wool.",
            "Play-Based Learning: joyful engagement in inventing patterns and stories.",
            "Individual Expression: multiple languages of learning: color, texture, and narrative.",
            "Making Learning Visible: display woven pieces with children’s stories."
          ],
          es: [
            "Reggio Emilia: indagación emergente a través de patrones culturales; el ambiente como tercer maestro con lanas y telares coloridos.",
            "Construccionismo: los niños crean sus propios artefactos.",
            "Montessori: los pasos secuenciados para tejer promueven la independencia estructurada.",
            "Waldorf: ritmo y experiencia sensorial rica a través del trabajo táctil con lana.",
            "Aprendizaje Basado en el Juego: participación alegre al inventar patrones e historias.",
            "Expresión Individual: múltiples lenguajes de aprendizaje: color, textura y narrativa.",
            "Hacer Visible el Aprendizaje: exhibir piezas tejidas con las historias de los niños."
          ]
        }
      },
      {
        title: { en: "Masks of the Barranquilla Carnival", es: "Máscaras del Carnaval de Barranquilla" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Materials are available for children to decorate pre-drawn masks with stickers and colored papers torn by hand.",
          es: "Hay materiales disponibles para que los niños decoren máscaras prediseñadas con stickers y papeles de colores rasgados con las manos."
        },
        resources: {
          en: ["Cardboard", "Paints", "Feathers, colored paper, glue", "Photos of the Carnival"],
          es: ["Cartón", "Pinturas", "Plumas, papeles de colores, pegamento", "Fotos del Carnaval"]
        },
        goals: {
          en: "Explore identity and emotional expression; experiment with national art forms; strengthen creativity and collaborative work.",
          es: "Explorar la identidad y la expresión emocional; experimentar con formas artísticas nacionales; fortalecer la creatividad y el trabajo colaborativo."
        },
        steps: {
          en: [
            "Show traditional Carnival masks and discuss their colors, shapes, and symbolism.",
            "Children design their own masks using cardboard and mixed materials, inventing new expressions and characters.",
            "Ask during creation: “What emotion or character do I want to express?” “Which colors make my mask come alive?” “What can I invent to make it unique?”",
            "Organize a mini parade where children wear their masks and tell the story behind their design."
          ],
          es: [
            "Muestra máscaras tradicionales del Carnaval y conversen sobre sus colores, formas y simbolismo.",
            "Los niños diseñan sus propias máscaras con cartón y materiales variados, inventando nuevas expresiones y personajes.",
            "Pregunta durante la creación: “¿Qué emoción o personaje quiero expresar?” “¿Qué colores hacen que mi máscara cobre vida?” “¿Qué puedo inventar para que sea única?”",
            "Organiza un mini desfile donde los niños lleven sus máscaras y cuenten la historia detrás de su diseño."
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: inquiry-based exploration of cultural symbols; the environment as third teacher with mask examples.",
            "Waldorf: imaginative play through mask-making and dramatization.",
            "Play-Based Learning: joyful engagement in creating unique masks and expressing emotions.",
            "Individual Expression: art and storytelling as languages of learning.",
            "Environment as Third Teacher: a table of provocative materials."
          ],
          es: [
            "Reggio Emilia: exploración basada en la indagación de símbolos culturales; el ambiente como tercer maestro con ejemplos de máscaras.",
            "Waldorf: juego imaginativo a través de la creación de máscaras y la dramatización.",
            "Aprendizaje Basado en el Juego: participación alegre al crear máscaras únicas y expresar emociones.",
            "Expresión Individual: el arte y la narración como lenguajes de aprendizaje.",
            "El Ambiente como Tercer Maestro: una mesa con materiales provocadores."
          ]
        }
      },
      {
        title: { en: "Hands That Model", es: "Manos que modelan" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Children may handle mud or clay freely, with no expectation of a particular form.",
          es: "Se permite la manipulación libre de barro o arcilla, sin expectativa de forma."
        },
        resources: {
          en: ["Soft clay", "Texture sticks", "Images of indigenous pottery", "Work mats"],
          es: ["Arcilla suave", "Palitos para texturas", "Imágenes de cerámica indígena", "Tapetes de trabajo"]
        },
        goals: {
          en: "Strengthen fine motor skills; understand the cultural origins of ceramics; express ideas through natural materials.",
          es: "Fortalecer la motricidad fina; comprender los orígenes culturales de la cerámica; expresar ideas a través de materiales naturales."
        },
        steps: {
          en: [
            "Select pieces of indigenous ceramics from different regions of the country.",
            "Invite the children to observe the ceramics and talk about their cultural uses.",
            "Children model their own pieces in clay, exploring pressure, texture, and shape.",
            "Ask while they work: “What shape can I create with my hands?” “What could my creations be used for?”",
            "Create a “Clay Gallery” where children explain their pieces to their peers."
          ],
          es: [
            "Selecciona piezas de cerámica indígena de diferentes regiones del país.",
            "Invita a los niños a observar la cerámica y conversen sobre sus usos culturales.",
            "Los niños modelan sus propias piezas en arcilla, explorando la presión, la textura y la forma.",
            "Pregunta mientras trabajan: “¿Qué forma puedo crear con mis manos?” “¿Para qué podrían usarse mis creaciones?”",
            "Crea una “Galería de arcilla” donde los niños expliquen sus piezas a sus compañeros."
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: emergent inquiry through clay modeling and culture.",
            "Montessori: practical life skills in shaping and texturing clay.",
            "Waldorf: sensory-rich experience through the touch and rhythm of modeling.",
            "Constructionism: hands-on creation of meaningful artifacts inspired by indigenous ceramics.",
            "Making Learning Visible: document creations and their intended uses."
          ],
          es: [
            "Reggio Emilia: indagación emergente a través del modelado en arcilla y la cultura.",
            "Montessori: habilidades prácticas de vida al dar forma y textura a la arcilla.",
            "Waldorf: experiencia sensorial rica a través del tacto y el ritmo del modelado.",
            "Construccionismo: creación práctica de artefactos significativos inspirados en la cerámica indígena.",
            "Hacer Visible el Aprendizaje: documentar las creaciones y sus usos previstos."
          ]
        }
      },
      {
        title: { en: "Sounds of My Land", es: "Sonidos de mi tierra" },
        ages: { en: "3–5 years", es: "3–5 años" },
        younger: {
          en: "Children are invited to use simple pre-assembled maracas to explore sound through free movement.",
          es: "Se anima a los niños a usar maracas sencillas ya armadas para explorar el sonido con movimiento libre."
        },
        resources: {
          en: ["Recycled bottles", "Seeds, rice, or pebbles", "Ribbons and colors", "Traditional music"],
          es: ["Botellas recicladas", "Semillas, arroz o piedritas", "Cintas y colores", "Música tradicional"]
        },
        goals: {
          en: "Recognize Colombian rhythms; create simple instruments; develop coordination and body expression.",
          es: "Reconocer ritmos colombianos; crear instrumentos sencillos; desarrollar la coordinación y la expresión corporal."
        },
        steps: {
          en: [
            "Listen to Colombian rhythms (cumbia, currulao, bambuco) and identify the instruments.",
            "Children create mini instruments (maracas, drums) to accompany the music.",
            "Form a classroom band and perform a short piece together."
          ],
          es: [
            "Escuchen ritmos colombianos (cumbia, currulao, bambuco) e identifiquen los instrumentos.",
            "Los niños crean mini instrumentos (maracas, tambores) para acompañar la música.",
            "Formen una banda de aula e interpreten una pequeña pieza juntos."
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: inquiry through sound and rhythm; the environment as third teacher with instruments.",
            "Play-Based Learning: joyful engagement in making music and moving to rhythms.",
            "Constructionism: hands-on creation of mini instruments.",
            "Individual Expression: music and movement as languages of learning.",
            "Making Learning Visible: record group performances and display instruments."
          ],
          es: [
            "Reggio Emilia: indagación a través del sonido y el ritmo; el ambiente como tercer maestro con instrumentos.",
            "Aprendizaje Basado en el Juego: participación alegre en la creación musical y el movimiento al ritmo.",
            "Construccionismo: creación práctica de mini instrumentos.",
            "Expresión Individual: la música y el movimiento como lenguajes de aprendizaje.",
            "Hacer Visible el Aprendizaje: grabar las presentaciones grupales y exhibir los instrumentos."
          ]
        }
      },
      {
        title: { en: "Mini Murals of Colombian Nature", es: "Mini murales de la naturaleza colombiana" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Children paint with sponges and large sheets of continuous paper on the floor.",
          es: "Los niños pintan con esponjas y hojas grandes de papel continuo en el piso."
        },
        resources: {
          en: ["Large cardstock", "Paints", "Natural elements (leaves, seeds, sand)", "Thick brushes"],
          es: ["Cartulinas grandes", "Pinturas", "Elementos naturales (hojas, semillas, arena)", "Pinceles gruesos"]
        },
        goals: {
          en: "Work collaboratively; recognize the natural diversity of the country; explore art with natural elements.",
          es: "Trabajar en colaboración; reconocer la diversidad natural del país; explorar el arte con elementos naturales."
        },
        steps: {
          en: [
            "Investigate Colombian landscapes (páramo, jungle, desert, ocean) through photos and videos.",
            "Children create a group mural using paint, dry leaves, fine sand, and natural elements.",
            "Add labels or short descriptions to the mural and present it as an exhibition."
          ],
          es: [
            "Investiguen paisajes colombianos (páramo, selva, desierto, océano) a través de fotos y videos.",
            "Los niños crean un mural grupal usando pintura, hojas secas, arena fina y elementos naturales.",
            "Añade etiquetas o breves descripciones al mural y preséntalo como una exposición."
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: collaborative project-based inquiry; the environment as third teacher with natural materials.",
            "Nature-Based: connects art to ecological awareness through leaves, sand, and textures.",
            "Play-Based Learning: joyful engagement in painting and building together.",
            "Individual Expression: art as a language of learning; children choose landscapes and colors.",
            "Making Learning Visible: display murals as collective documentation."
          ],
          es: [
            "Reggio Emilia: indagación colaborativa basada en proyectos; el ambiente como tercer maestro con materiales naturales.",
            "Basado en la Naturaleza: conecta el arte con la conciencia ecológica mediante hojas, arena y texturas.",
            "Aprendizaje Basado en el Juego: participación alegre al pintar y construir juntos.",
            "Expresión Individual: el arte como lenguaje de aprendizaje; los niños eligen paisajes y colores.",
            "Hacer Visible el Aprendizaje: exhibir los murales como documentación colectiva."
          ]
        }
      },
      {
        title: { en: "Kites of Colombia: Flying Traditions", es: "Cometas de Colombia: volando tradiciones" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Provide small, decorative, unstructured kites to wave during outdoor play.",
          es: "Brinda cometas pequeñas, decorativas y sin estructura para agitar durante el juego al aire libre."
        },
        resources: {
          en: ["Tissue paper", "Thin sticks", "Tape", "Thread"],
          es: ["Papel de seda", "Palitos delgados", "Cinta adhesiva", "Hilo"]
        },
        goals: {
          en: "Explore design and function; understand natural phenomena such as wind; develop creativity and persistence.",
          es: "Explorar el diseño y la función; comprender fenómenos naturales como el viento; desarrollar la creatividad y la perseverancia."
        },
        steps: {
          en: [
            "Explore kite traditions from different regions and their cultural meanings.",
            "Children design small kites with tissue paper, sticks, and ribbons, experimenting with shape and balance.",
            "Fly the kites and discuss how the design affects flight."
          ],
          es: [
            "Explora las tradiciones de cometas de diferentes regiones y sus significados culturales.",
            "Los niños diseñan cometas pequeñas con papel de seda, palitos y cintas, experimentando con la forma y el equilibrio.",
            "Vuelen las cometas y conversen sobre cómo el diseño afecta el vuelo."
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: inquiry through design and experimentation with wind and balance.",
            "Montessori: sequenced steps for constructing kites promote independence.",
            "Nature-Based: outdoor experiential learning fosters connection to the environment.",
            "Play-Based Learning: joyful engagement in flying and testing kites.",
            "Constructionism: hands-on creation of functional artifacts.",
            "Making Learning Visible: document kite designs and flight experiences."
          ],
          es: [
            "Reggio Emilia: indagación a través del diseño y la experimentación con el viento y el equilibrio.",
            "Montessori: los pasos secuenciados para construir cometas promueven la independencia.",
            "Basado en la Naturaleza: el aprendizaje experiencial al aire libre fomenta la conexión con el entorno.",
            "Aprendizaje Basado en el Juego: participación alegre al volar y probar cometas.",
            "Construccionismo: creación práctica de artefactos funcionales.",
            "Hacer Visible el Aprendizaje: documentar los diseños de las cometas y las experiencias de vuelo."
          ]
        }
      }
    ]
  },

  /* ==========================================================
     3. FLOWERS IN BLOOM / FLORES EN FLOR
     ========================================================== */
  {
    id: "flowers-in-bloom",
    area: "design",
    name: { en: "Flowers in Bloom", es: "Flores en flor" },
    description: {
      en: "This project invites children to explore the natural world of flowers through observation, aesthetics, construction, imagination, and hands-on learning. Throughout the activities, the little ones inquire about how flowers grow, what they need to live, how they relate to animals and people, and how we can take care of them. The project combines sensory, scientific, artistic, and construction experiences, allowing each child to make their learning visible through drawings, words, photographs, and creations with LEGO or other materials. Children observe flowers closely, exploring shapes, colors, and patterns to inspire new and creative artworks.",
      es: "Este proyecto invita a los niños y niñas a explorar el mundo natural de las flores a través de la observación, la estética, la construcción, la imaginación y el aprendizaje práctico. A lo largo de todas las actividades, los pequeños indagan sobre cómo crecen las flores, qué necesitan para vivir, cómo se relacionan con animales y personas, y cómo podemos cuidarlas. El proyecto combina experiencias sensoriales, científicas, artísticas y de construcción, permitiendo que cada niño haga visible su aprendizaje mediante dibujos, palabras, fotografías y creaciones con LEGO u otros materiales. Los niños observan las flores de cerca, explorando formas, colores y patrones para inspirar obras nuevas y creativas."
    },
    drivingQuestions: {
      en: [
        "What do flowers need to grow strong and beautiful?",
        "How does a flower change from the time it is a seed until it opens?",
        "What colors, shapes, and smells can we find in flowers?",
        "How can we take care of the flowers and nature that surround us?",
        "What animals or insects need flowers to live?",
        "What stories, songs, or ideas inspire us with flowers?"
      ],
      es: [
        "¿Qué necesitan las flores para crecer fuertes y bonitas?",
        "¿Cómo cambia una flor desde que es una semilla hasta que se abre?",
        "¿Qué colores, formas y olores podemos encontrar en las flores?",
        "¿Cómo podemos cuidar las flores y la naturaleza que nos rodea?",
        "¿Qué animales o insectos necesitan a las flores para vivir?",
        "¿Qué historias, canciones o ideas nos inspiran las flores?"
      ]
    },
    activities: [
      {
        title: { en: "Explorers of the Secret Garden", es: "Exploradores del jardín secreto" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Simple sensory exploration: touching petals, smelling flowers, and seeing large colors. The teacher narrates: “This flower is soft… this one smells lovely…”",
          es: "Exploración sensorial sencilla: tocar pétalos, oler flores y ver colores grandes. La docente narra: “Esta flor es suave… esta huele rico…”"
        },
        resources: {
          en: ["Magnifying glasses", "Children’s cameras or tablets", "Natural flowers", "Observation cards", "Sheets of paper and colored pencils"],
          es: ["Lupas", "Cámaras infantiles o tabletas", "Flores naturales", "Tarjetas de observación", "Hojas de papel y lápices de colores"]
        },
        goals: {
          en: "Classify natural elements by their properties and record simple observations through drawings or photos; formulate simple hypotheses; express emotions and preferences about what they see; show empathy toward living things and understand the importance of caring for the environment; take part in planting, sorting, and harvesting with growing precision.",
          es: "Clasificar elementos naturales según sus propiedades y registrar observaciones sencillas mediante dibujos o fotos; formular hipótesis sencillas (“¿Qué crees que pasará si…?”); expresar emociones y preferencias sobre lo que observan en el jardín; mostrar empatía hacia los seres vivos y comprender la importancia del cuidado del entorno; participar en actividades de siembra, clasificación y cosecha con mayor precisión."
        },
        steps: {
          en: [
            "Begin with a guided walk through the garden, patio, or flower pots, using magnifying glasses and observation cards.",
            "Children observe and record details about the colors, sizes, textures, and shapes of flowers in a simple chart.",
            "Invite them to compare and group flowers by shared characteristics (for example, petal shape or color intensity).",
            "Children create detailed illustrations or 3D models of their discoveries, labeling the parts of the flower.",
            "Embedded questions during exploration: “What colors, shapes, or sizes do you find in flowers?” “Which part of the flower catches your attention most, and why?” “What does it smell like, or what texture does it have?” “How could you organize these flowers into categories?”"
          ],
          es: [
            "Comienza con una caminata guiada por el jardín, el patio o las macetas, usando lupas y tarjetas de observación.",
            "Los niños observan y registran detalles sobre colores, tamaños, texturas y formas de las flores en una tabla sencilla.",
            "Invítalos a comparar y agrupar flores según características comunes (por ejemplo, la forma de los pétalos o la intensidad del color).",
            "Crean ilustraciones detalladas o modelos en 3D de sus descubrimientos, etiquetando las partes de la flor.",
            "Preguntas integradas durante la exploración: “¿Qué colores, formas o tamaños encuentras en las flores?” “¿Qué parte de la flor llama más tu atención y por qué?” “¿A qué huele o qué textura tiene?” “¿Cómo podrías organizar estas flores en categorías?”"
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: emergent inquiry through observation; the environment as third teacher with natural provocations.",
            "Montessori: structured independence using magnifying glasses and observation cards.",
            "Nature-Based: outdoor experiential learning fosters ecological awareness and sensory engagement.",
            "Play-Based Learning: joyful exploration and classification of flowers.",
            "Individual Expression: art and modeling as languages of learning.",
            "SEL: awareness and calm in natural spaces.",
            "Scientific: observation and comparison."
          ],
          es: [
            "Reggio Emilia: indagación emergente a través de la observación; el ambiente como tercer maestro con provocaciones naturales.",
            "Montessori: independencia estructurada al usar lupas y tarjetas de observación.",
            "Basado en la Naturaleza: el aprendizaje experiencial al aire libre fomenta la conciencia ecológica y el compromiso sensorial.",
            "Aprendizaje Basado en el Juego: exploración y clasificación alegre de las flores.",
            "Expresión Individual: el arte y el modelado como lenguajes de aprendizaje.",
            "SEL: conciencia y calma en los espacios naturales.",
            "Científico: observación y comparación."
          ]
        }
      },
      {
        title: { en: "Flower Colors Laboratory", es: "Laboratorio de colores florales" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Place flowers in colored glasses and let children observe without a scientific explanation. Emphasize colors and simple observation.",
          es: "Coloca flores en vasos de colores y deja que observen sin explicación científica. Enfatiza los colores y la observación sencilla."
        },
        resources: {
          en: ["White flowers (carnation, daisy)", "Glasses of water", "Vegetable dyes", "Sheets to record changes"],
          es: ["Flores blancas (clavel, margarita)", "Vasos con agua", "Colorantes vegetales", "Hojas para registrar los cambios"]
        },
        goals: {
          en: "Develop scientific skills and critical thinking in children.",
          es: "Desarrollar en los niños habilidades científicas y pensamiento crítico."
        },
        steps: {
          en: [
            "Set up an experiment with white flowers and colored water to observe capillary action.",
            "Children predict outcomes, record observations at intervals, and draw diagrams of the changes.",
            "Compare flowers in colored water with flowers in plain water, and discuss the differences.",
            "Embedded questions during the process: “What do you think will happen when we put color in the water?” “What does the flower look like after 30 minutes? After an hour?” “Why do you think it changed? What does this tell us about how plants drink water?” “How could we explain this to someone else?”"
          ],
          es: [
            "Prepara un experimento con flores blancas y agua de colores para observar la acción capilar.",
            "Los niños predicen resultados, registran observaciones en intervalos y dibujan diagramas de los cambios.",
            "Comparen flores en agua de color con flores en agua simple, y conversen sobre las diferencias.",
            "Preguntas integradas durante el proceso: “¿Qué crees que pasará cuando pongamos color en el agua?” “¿Cómo se ve la flor después de 30 minutos? ¿Y después de una hora?” “¿Por qué crees que cambió? ¿Qué nos dice esto sobre cómo beben agua las plantas?” “¿Cómo podríamos explicárselo a otra persona?”"
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: inquiry-based exploration of absorption and color change.",
            "Montessori: sequenced steps for prediction, observation, and documentation.",
            "Constructionism: hands-on experimentation with real flowers and colored water.",
            "Play-Based Learning: joyful engagement in testing and observing transformations.",
            "Making Learning Visible: record predictions and results in charts or photos."
          ],
          es: [
            "Reggio Emilia: exploración basada en la indagación sobre la absorción y el cambio de color.",
            "Montessori: pasos secuenciados para la predicción, la observación y la documentación.",
            "Construccionismo: experimentación práctica con flores reales y agua de colores.",
            "Aprendizaje Basado en el Juego: participación alegre al probar y observar transformaciones.",
            "Hacer Visible el Aprendizaje: registrar predicciones y resultados en gráficos o fotos."
          ]
        }
      },
      {
        title: { en: "Flower Factory", es: "Fábrica de flores" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Build simple flowers with different materials.",
          es: "Construyen flores sencillas con diferentes materiales."
        },
        resources: {
          en: ["Craft materials", "Construction bases", "Cards with examples of real flowers"],
          es: ["Materiales para manualidades", "Bases para la construcción", "Tarjetas con ejemplos de flores reales"]
        },
        goals: {
          en: "Develop fine motor skills and creative thinking; allow children to design, experiment with, and represent different shapes and floral structures according to their imagination.",
          es: "Desarrollar la motricidad fina y el pensamiento creativo al construir flores; permitir que los niños diseñen, experimenten y representen distintas formas y estructuras florales según su imaginación."
        },
        steps: {
          en: [
            "Children design flowers, stems, pots, gardens, and pollinators using craft materials.",
            "Challenge them to build flowers that can stand upright and resist a gentle breeze from a fan.",
            "Encourage storytelling: invent a short narrative about the flower’s life or its pollinator visits.",
            "Embedded questions: “What pieces do you need to make a tall or short flower?” “How can you keep your flower standing?” “What could this flower experience or visit in its environment?” “How would you redesign your flower to make it stronger?”"
          ],
          es: [
            "Los niños diseñan flores, tallos, macetas, jardines y polinizadores usando materiales de manualidades.",
            "Anímalos a construir flores que se mantengan erguidas y resistan una suave brisa de ventilador.",
            "Fomenta la narración: inventen una breve historia sobre la vida de la flor o las visitas de los polinizadores.",
            "Preguntas para reflexionar: “¿Qué piezas necesitas para hacer una flor alta o baja?” “¿Cómo puedes hacer que tu flor se mantenga de pie?” “¿Qué podría experimentar o visitar esta flor en su entorno?” “¿Cómo rediseñarías tu flor para hacerla más resistente?”"
          ]
        },
        pedagogy: {
          en: [
            "Constructionism: children learn by building and explaining functional flower models.",
            "Reggio Emilia: collaborative project-based inquiry.",
            "Play-Based Learning: joyful engagement in inventing and storytelling through construction.",
            "Individual Expression: creativity expressed through design and narrative.",
            "Early STEAM: balance and structure.",
            "Making Learning Visible: display flowers with explanations."
          ],
          es: [
            "Construccionismo: los niños aprenden construyendo y explicando modelos funcionales de flores.",
            "Reggio Emilia: indagación colaborativa basada en proyectos.",
            "Aprendizaje Basado en el Juego: participación alegre en inventar y narrar historias a través de la construcción.",
            "Expresión Individual: creatividad expresada a través del diseño y la narrativa.",
            "STEAM en la primera infancia: equilibrio y estructura.",
            "Hacer Visible el Aprendizaje: exhibir las flores con sus explicaciones."
          ]
        }
      },
      {
        title: { en: "We Paint with Petals and Nature", es: "Pintamos con pétalos y naturaleza" },
        ages: { en: "3–5 years", es: "3–5 años" },
        younger: {
          en: "Children only investigate petals they find in their environment and make floral marks without any aesthetic expectation.",
          es: "Los niños solo investigan pétalos que encuentran en su entorno y hacen “manchitas florales” sin expectativa estética."
        },
        resources: {
          en: ["Dried or fresh petals (non-toxic)", "Leaves and seeds", "Natural paint or tempera", "Thick paper"],
          es: ["Pétalos secos o frescos (no tóxicos)", "Hojas y semillas", "Pintura natural o témpera", "Papel grueso"]
        },
        goals: {
          en: "Encourage sensory and creative exploration through natural elements such as petals, leaves, and flowers; promote individual expression, curiosity, and respect for nature.",
          es: "Favorecer la exploración sensorial y creativa de los niños mediante elementos naturales como pétalos, hojas y flores; promover la expresión individual, la curiosidad y el respeto por la naturaleza."
        },
        steps: {
          en: [
            "Children create paintings using petals, leaves, soil, seeds, and natural brushes.",
            "Explore mixtures by combining petals with water or natural pigments to create new colors.",
            "Encourage sensory reflection: listen to nature sounds while painting, and describe the feelings.",
            "Embedded questions: “What happens if you mix petals with water or paint?” “What sounds does nature make while you paint?” “What story does your flower painting tell?”"
          ],
          es: [
            "Los niños crean pinturas usando pétalos, hojas, tierra, semillas y pinceles naturales.",
            "Exploran mezclas combinando pétalos con agua o pigmentos naturales para crear nuevos colores.",
            "Fomenta la reflexión sensorial: escuchar sonidos de la naturaleza mientras pintan y describir sus sensaciones.",
            "Preguntas integradas: “¿Qué pasa si mezclas pétalos con agua o pintura?” “¿Qué sonidos hace la naturaleza mientras pintas?” “¿Qué historia cuenta tu flor pintada?”"
          ]
        },
        pedagogy: {
          en: [
            "Nature-Based: connects art to ecological awareness through natural pigments.",
            "Reggio Emilia: emergent inquiry through sensory-rich painting experiences.",
            "Waldorf: rhythm and imaginative play through natural art rituals.",
            "Play-Based Learning: joyful engagement in mixing colors and textures.",
            "Individual Expression: art as a language of learning.",
            "Making Learning Visible: exhibit paintings and document the process."
          ],
          es: [
            "Basado en la Naturaleza: conecta el arte con la conciencia ecológica mediante pigmentos naturales.",
            "Reggio Emilia: indagación emergente a través de experiencias pictóricas sensoriales.",
            "Waldorf: ritmo y juego imaginativo a través de rituales artísticos naturales.",
            "Aprendizaje Basado en el Juego: participación alegre al mezclar colores y texturas.",
            "Expresión Individual: el arte como lenguaje de aprendizaje.",
            "Hacer Visible el Aprendizaje: exhibir las pinturas y documentar el proceso."
          ]
        }
      },
      {
        title: { en: "Our Community Garden", es: "Nuestro jardín comunitario" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Let children fill containers with soil and water small plants, without ongoing responsibility.",
          es: "Permite que los niños llenen recipientes con tierra y rieguen pequeñas plantas, sin una responsabilidad continua."
        },
        resources: {
          en: ["Soil and small shovels", "Seeds or small plants", "Recycled pots", "Name tags"],
          es: ["Tierra y palas pequeñas", "Semillas o plantas pequeñas", "Macetas recicladas", "Etiquetas para nombres"]
        },
        goals: {
          en: "Encourage children aged 1 to 5 to take an active part in creating and caring for a shared natural space, developing exploration, collaboration, environmental sensitivity, and creative expression, and strengthening their sense of belonging to the community.",
          es: "Promover que los niños de 1 a 5 años participen activamente en la creación y el cuidado de un espacio natural compartido, desarrollando habilidades de exploración, colaboración, sensibilidad ambiental y expresión creativa, mientras fortalecen su sentido de pertenencia a la comunidad."
        },
        steps: {
          en: [
            "Children plant real flowers in pots, design signs with pictures or words, and create a garden map showing where each plant is.",
            "Introduce a care schedule and an observation journal to track growth.",
            "Embedded questions: “What does our flower need to live every day?” “How can we tell if our flower is healthy or happy?” “What can we do together to take care of it?” “How does mapping help us organize our garden?”"
          ],
          es: [
            "Los niños plantan flores reales en macetas, diseñan carteles con imágenes o palabras y crean un mapa del jardín que muestre la ubicación de cada planta.",
            "Introduce un calendario de cuidados y un diario de observación para registrar el crecimiento.",
            "Preguntas integradas: “¿Qué necesita nuestra flor para vivir cada día?” “¿Cómo podemos saber si nuestra flor está sana o feliz?” “¿Qué podemos hacer juntos para cuidarla?” “¿Cómo nos ayuda el mapa a organizar nuestro jardín?”"
          ]
        },
        pedagogy: {
          en: [
            "Nature-Based: outdoor experiential learning fosters responsibility and care for living things.",
            "SEL: care, cooperation, and empathy.",
            "Reggio Emilia: the environment as third teacher; the garden as a living lab.",
            "Montessori: practical life skills in planting and maintaining flowers.",
            "Play-Based Learning: joyful engagement in collaborative gardening tasks.",
            "Making Learning Visible: document growth and care routines in journals or photos."
          ],
          es: [
            "Basado en la Naturaleza: el aprendizaje experiencial al aire libre fomenta la responsabilidad y el cuidado de los seres vivos.",
            "SEL: cuidado, cooperación y empatía.",
            "Reggio Emilia: el ambiente como tercer maestro; el jardín como laboratorio vivo.",
            "Montessori: habilidades prácticas de vida al sembrar y mantener flores.",
            "Aprendizaje Basado en el Juego: participación alegre en tareas colaborativas de jardinería.",
            "Hacer Visible el Aprendizaje: documentar el crecimiento y las rutinas de cuidado en diarios o fotos."
          ]
        }
      },
      {
        title: { en: "The Museum of Flowers", es: "El museo de las flores" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Natural flowers, leaves, soft branches, and seeds are arranged on low tables or baskets, so children can observe, touch, and smell them freely. The space is set up like a small museum, with well-presented materials, individual trays, and a calm atmosphere that invites discovery.",
          es: "Se disponen flores naturales, hojas, ramas suaves y semillas en mesas bajas o canastas, para que los niños las observen, las toquen y las huelan libremente. El espacio se organiza como un pequeño museo: materiales bien presentados, bandejas individuales y un ambiente tranquilo que invita a descubrir."
        },
        resources: {
          en: ["Tables and stands", "Posters", "Photography and portfolio creation", "Works from the previous activities"],
          es: ["Mesas y soportes", "Carteles", "Fotografías y creación de portafolios", "Obras de las actividades anteriores"]
        },
        goals: {
          en: "Make learning visible; develop aesthetic and communicative thinking; promote a sense of children’s agency.",
          es: "Hacer visible el aprendizaje; desarrollar el pensamiento estético y comunicativo; favorecer el sentido de agencia infantil."
        },
        steps: {
          en: [
            "Create research centers: real flowers, LEGO flowers, sensory flowers, drawings, and germinations.",
            "Children curate their museum by choosing what to show, how to display it, and writing short captions.",
            "Include a section documenting the process with photos or sketches that show how the creations evolved.",
            "Embedded questions: “What do you want others to learn from your exhibition?” “Which work or creation best represents you as a nature explorer?” “How would you show the process and not just the result?” “What connections do you see between the different kinds of flowers in the museum?”"
          ],
          es: [
            "Crea centros de investigación: flores reales, flores de LEGO, flores sensoriales, dibujos y germinaciones.",
            "Los niños curan su museo eligiendo qué mostrar, cómo exhibirlo y escribiendo breves descripciones.",
            "Incluye una sección que documente el proceso con fotos o bocetos que muestren cómo evolucionaron las creaciones.",
            "Preguntas integradas: “¿Qué quieres que otros aprendan al ver tu exposición?” “¿Qué trabajo o creación te representa mejor como explorador de la naturaleza?” “¿Cómo mostrarías el proceso y no solo el resultado?” “¿Qué conexiones ves entre los diferentes tipos de flores del museo?”"
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: collaborative curation of learning artifacts; the environment as third teacher through the museum setup.",
            "Constructionism: children create and organize exhibits that represent their discoveries.",
            "Play-Based Learning: joyful engagement in guiding visitors and explaining processes.",
            "Individual Expression: multiple languages of learning: art, LEGO, sensory exploration.",
            "Making Learning Visible: the museum serves as documentation and celebration of learning."
          ],
          es: [
            "Reggio Emilia: curaduría colaborativa de artefactos de aprendizaje; el ambiente como tercer maestro mediante la organización del museo.",
            "Construccionismo: los niños crean y organizan exposiciones que representan sus descubrimientos.",
            "Aprendizaje Basado en el Juego: participación alegre al guiar a los visitantes y explicar los procesos.",
            "Expresión Individual: múltiples lenguajes de aprendizaje: arte, LEGO y exploración sensorial.",
            "Hacer Visible el Aprendizaje: el museo sirve como documentación y celebración del aprendizaje."
          ]
        }
      }
    ]
  }

);
