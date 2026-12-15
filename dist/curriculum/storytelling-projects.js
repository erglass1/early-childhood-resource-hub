// storytelling-projects.js
// Storytelling & Imagination (Narración e imaginación)
// Projects: Fantastical Creatures, Tiny Worlds and Magical Spaces
// Stories from Our Community stays in storytelling.js. Load AFTER extra-projects.js. Uses push so it never overwrites other files.

window.EXTRA_PROJECTS = window.EXTRA_PROJECTS || [];
window.EXTRA_PROJECTS.push(

  /* ==========================================================
     1. FANTASTICAL CREATURES / CRIATURAS FANTÁSTICAS
     ========================================================== */
  {
    id: "fantastical-creatures",
    area: "storytelling",
    name: { en: "Fantastical Creatures", es: "Criaturas fantásticas" },
    description: {
      en: "Children dream up and design their own creatures through drawing, sculpture, costumes, puppetry, and storytelling, blending creativity with narrative play to explore emotions, personalities, character quirks, and interactions with other fantastical creatures.",
      es: "Los niños imaginan y diseñan sus propias criaturas a través del dibujo, la escultura, el disfraz, la marionetería y la narración, combinando creatividad con juego narrativo para explorar emociones, personalidades, peculiaridades de los personajes e interacciones con otras criaturas fantásticas."
    },
    drivingQuestions: {
      en: [
        "What makes your creature special or different from others?",
        "Where does your creature live, and what is its world like?",
        "What does your creature love most, and what does it fear?",
        "How do its colors, shapes, or features show its personality?",
        "What special abilities or powers does your creature have?",
        "How does your creature move? How does it communicate?",
        "What happens when your creature meets another fantastical creature?",
        "If you could spend a day with your creature, what would you do together?"
      ],
      es: [
        "¿Qué hace que tu criatura sea especial o diferente de las demás?",
        "¿Dónde vive tu criatura y cómo es su mundo?",
        "¿Qué es lo que más ama tu criatura y qué le da miedo?",
        "¿Cómo muestran sus colores, formas o características su personalidad?",
        "¿Qué habilidades o poderes especiales tiene tu criatura?",
        "¿Cómo se mueve tu criatura? ¿Cómo se comunica?",
        "¿Qué sucede cuando tu criatura se encuentra con otra criatura fantástica?",
        "Si pudieras pasar un día con tu criatura, ¿qué harían juntos?"
      ]
    },
    activities: [
      {
        title: { en: "Monster Design Studio and Collaborative Creature Creation", es: "Estudio de diseño de monstruos y creación colaborativa de criaturas" },
        ages: { en: "3–5 years", es: "3–5 años" },
        younger: {
          en: "Children scribble or paint their own “monster,” then work together to make a big group creature by adding parts to a shared paper. Talk about what makes their monster happy or silly.",
          es: "Los niños garabatean o pintan su propio “monstruo” y luego trabajan juntos para formar una criatura grupal grande añadiendo partes a un papel compartido. Habla de qué hace feliz o gracioso a su monstruo."
        },
        resources: {
          en: ["Drawing paper", "Large folded sheets", "Crayons and markers"],
          es: ["Papel de dibujo", "Hojas grandes dobladas", "Crayones y rotuladores"]
        },
        goals: {
          en: "Encourage creativity and surprise through collaborative art; foster teamwork and flexibility; build language skills by inventing a shared narrative.",
          es: "Fomentar la creatividad y la sorpresa a través del arte colaborativo; fomentar el trabajo en equipo y la flexibilidad; desarrollar habilidades lingüísticas inventando una narrativa compartida."
        },
        steps: {
          en: [
            "Begin with a conversation: What does your creature look like? What makes it happy or scared?",
            "Invite children to draw their individual monster and share its name and personality.",
            "Add the Exquisite Corpse layer: fold a large sheet of paper into three sections (head, body, legs). Each child secretly draws one section without seeing the others’ parts.",
            "Unfold the paper to reveal a surprising, collaborative creature. Ask: What should we name this new monster? What is its story?",
            "Share creations and reflect on how working together changed the design.",
            "Begin a Monster Journal where children draw or write about their monster’s feelings each day."
          ],
          es: [
            "Comienza con una conversación: ¿Cómo es tu criatura? ¿Qué le hace feliz o le asusta?",
            "Invita a los niños a dibujar su monstruo individual y compartir su nombre y su personalidad.",
            "Añade la capa de Cadáver Exquisito: dobla una hoja grande en tres secciones (cabeza, cuerpo, piernas). Cada niño dibuja en secreto una sección sin ver las partes de los demás.",
            "Despliega el papel para revelar una criatura sorprendente y colaborativa. Pregunta: ¿Cómo deberíamos llamar a este nuevo monstruo? ¿Cuál es su historia?",
            "Compartan creaciones y reflexionen sobre cómo trabajar juntos cambió el diseño.",
            "Comienza un Diario de monstruos donde los niños dibujen o escriban cada día sobre los sentimientos de su monstruo."
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: emergent inquiry through open-ended drawing and the collaborative surprise technique.",
            "Play-Based Learning: choice and joy in imagining and creating monsters.",
            "Constructionism: making and tinkering with drawings and shared creations.",
            "Individual Expression: children express personality and emotions through art.",
            "Honoring Choice, Interest, and Agency: freedom to design their own creature and contribute to a group monster.",
            "Making Learning Visible: document drawings and collaborative creations in journals."
          ],
          es: [
            "Reggio Emilia: indagación emergente a través del dibujo abierto y la técnica colaborativa de sorpresa.",
            "Aprendizaje Basado en el Juego: elección y alegría al imaginar y crear monstruos.",
            "Construccionismo: crear y experimentar con dibujos y creaciones compartidas.",
            "Expresión Individual: los niños expresan personalidad y emociones a través del arte.",
            "Honrar la Elección, el Interés y la Agencia: libertad para diseñar su propia criatura y contribuir a un monstruo grupal.",
            "Hacer Visible el Aprendizaje: documentar dibujos y creaciones colaborativas en diarios."
          ]
        }
      },
      {
        title: { en: "Fantastical Sculptures", es: "Esculturas fantásticas" },
        ages: { en: "3–5 years", es: "3–5 años" },
        younger: {
          en: "Children use recycled materials to build a simple creature from boxes or fabric scraps, exploring textures and colors.",
          es: "Los niños utilizan materiales reciclados para construir una criatura sencilla con cajas o restos de tela, explorando texturas y colores."
        },
        resources: {
          en: ["Cardboard", "Plastic bottles", "Fabric scraps", "Glue, tape, paint"],
          es: ["Cartón", "Botellas de plástico", "Retazos de tela", "Pegamento, cinta, pintura"]
        },
        goals: {
          en: "Foster creativity and problem-solving; promote sustainability awareness; strengthen hand-eye coordination and construction skills.",
          es: "Fomentar la creatividad y la resolución de problemas; promover la conciencia sobre la sostenibilidad; fortalecer la coordinación mano-ojo y las habilidades de construcción."
        },
        steps: {
          en: [
            "Present a collection of recyclable items (boxes, bottles, fabric scraps).",
            "Ask: Which materials would make your monster strong, soft, or colorful?",
            "Guide children to assemble and paint their monster sculpture.",
            "Share the creations and talk about how the materials match the monster’s personality.",
            "Extension: invite families to contribute recyclable materials for the sculptures."
          ],
          es: [
            "Presenta una colección de artículos reciclables (cajas, botellas, retales de tela).",
            "Pregunta: ¿Qué materiales harían que tu monstruo fuera fuerte, suave o colorido?",
            "Guía a los niños para que armen y pinten su escultura de monstruo.",
            "Compartan las creaciones y hablen sobre cómo los materiales encajan con la personalidad del monstruo.",
            "Extensión: invita a las familias a aportar materiales reciclables para las esculturas."
          ]
        },
        pedagogy: {
          en: [
            "Montessori: prepared environment with accessible recycled materials.",
            "Constructionism: building 3D creatures fosters learning through making.",
            "Complementary Curriculum: compelling materials.",
            "Play-Based Learning: joyful, sensory-rich experience with textures and colors.",
            "Individual Expression: sculptures reflect personality and creativity."
          ],
          es: [
            "Montessori: ambiente preparado con materiales reciclados accesibles.",
            "Construccionismo: construir criaturas en 3D fomenta el aprendizaje a través de la creación.",
            "Currículo Complementario: materiales atractivos.",
            "Aprendizaje Basado en el Juego: experiencia alegre y sensorial con texturas y colores.",
            "Expresión Individual: las esculturas reflejan la personalidad y la creatividad."
          ]
        }
      },
      {
        title: { en: "Costume Creation and Parade", es: "Creación de vestuario y desfile" },
        ages: { en: "3–5 years", es: "3–5 años" },
        younger: {
          en: "Children decorate wearable pieces (like hats or capes) and join a playful “monster parade” with music and dancing.",
          es: "Los niños decoran prendas que se puedan usar (como sombreros o capas) y se unen a un divertido “desfile de monstruos” con música y baile."
        },
        resources: {
          en: ["Old clothes", "Fabric", "Paper", "Paint", "Elastic bands"],
          es: ["Ropa vieja", "Tela", "Papel", "Pintura", "Gomas elásticas"]
        },
        goals: {
          en: "Support dramatic play and self-expression; build confidence through performance; develop gross motor skills during the parade.",
          es: "Apoyar el juego dramático y la autoexpresión; ganar confianza a través de la presentación; desarrollar habilidades motoras gruesas durante el desfile."
        },
        steps: {
          en: [
            "Invite children to imagine: If you were your monster, what would you wear?",
            "Help them create simple costumes using fabric, paper, and paint.",
            "Organize a “Monster Parade” in the garden or classroom.",
            "Encourage children to introduce their monster during the parade.",
            "Extension: share photos or videos of the parade with families and invite them to join the celebration."
          ],
          es: [
            "Invita a los niños a imaginar: si fueras tu monstruo, ¿qué llevarías puesto?",
            "Ayúdales a crear disfraces sencillos usando tela, papel y pintura.",
            "Organiza un “Desfile de monstruos” en el jardín o en el aula.",
            "Anima a los niños a presentar a su monstruo durante el desfile.",
            "Extensión: comparte fotos o videos del desfile con las familias e invítalas a unirse a la celebración."
          ]
        },
        pedagogy: {
          en: [
            "Waldorf: imaginative play and rhythm through dressing up and parading.",
            "Play-Based Learning: social interaction and delight in role play.",
            "Individual Expression & Imagination: designing wearable art.",
            "Honoring Choice & Agency: children choose costume elements.",
            "Making Learning Visible: photos and videos of the parade shared with families."
          ],
          es: [
            "Waldorf: juego imaginativo y ritmo a través de disfraces y desfiles.",
            "Aprendizaje Basado en el Juego: interacción social y disfrute del juego de roles.",
            "Expresión Individual e Imaginación: diseño de arte portátil.",
            "Honrar la Elección y la Agencia: los niños eligen los elementos del disfraz.",
            "Hacer Visible el Aprendizaje: fotos y videos del desfile compartidos con las familias."
          ]
        }
      },
      {
        title: { en: "Puppet Play and Creature Conversations", es: "Juegos de marionetas y conversaciones con criaturas" },
        ages: { en: "3–5 years", es: "3–5 años" },
        younger: {
          en: "Children make easy puppets (like paper bags) and pretend their monster says hello or makes funny sounds.",
          es: "Los niños hacen marionetas fáciles (como bolsas de papel) y fingen que su monstruo saluda o hace sonidos graciosos."
        },
        resources: {
          en: ["Socks", "Paper bags", "Craft supplies (buttons, yarn, glue)"],
          es: ["Calcetines", "Bolsas de papel", "Materiales de manualidades (botones, lana, pegamento)"]
        },
        goals: {
          en: "Enhance social-emotional learning and empathy; strengthen language and communication skills; encourage imagination and cooperative play.",
          es: "Mejorar el aprendizaje socioemocional y la empatía; fortalecer las habilidades lingüísticas y de comunicación; fomentar la imaginación y el juego cooperativo."
        },
        steps: {
          en: [
            "Show examples of simple puppets (sock or paper bag).",
            "Ask: What would your monster say to another monster?",
            "Guide children to make their puppet and practice a short dialogue.",
            "Present puppet conversations in pairs or small groups.",
            "Extension: use puppets for emotion check-ins, asking children to show how their monster feels today."
          ],
          es: [
            "Muestra ejemplos de marionetas sencillas (con calcetín o bolsa de papel).",
            "Pregunta: ¿Qué diría tu monstruo a otro monstruo?",
            "Guía a los niños para que hagan su marioneta y practiquen un diálogo corto.",
            "Presenten conversaciones con las marionetas en parejas o pequeños grupos.",
            "Extensión: usa las marionetas para hacer chequeos emocionales, pidiendo a los niños que muestren cómo se siente su monstruo hoy."
          ]
        },
        pedagogy: {
          en: [
            "Play-Based Learning: role play sparks social growth and language development.",
            "Constructionism: making puppets as meaningful artifacts.",
            "Bilingualism: puppets can “speak” in multiple languages.",
            "Individual Expression & Imagination: dialogue and character quirks.",
            "Honoring Choice & Agency: children decide what their puppet says and does."
          ],
          es: [
            "Aprendizaje Basado en el Juego: el juego de roles estimula el crecimiento social y el desarrollo del lenguaje.",
            "Construccionismo: hacer marionetas como artefactos significativos.",
            "Bilingüismo: las marionetas pueden “hablar” en varios idiomas.",
            "Expresión Individual e Imaginación: diálogo y peculiaridades de los personajes.",
            "Honrar la Elección y la Agencia: los niños deciden lo que su marioneta dice y hace."
          ]
        }
      },
      {
        title: { en: "Imagination Storytelling Circle", es: "Círculo de narración de la imaginación" },
        ages: { en: "3–5 years", es: "3–5 años" },
        younger: {
          en: "Children sit together and share short ideas about where their monster lives or what it likes to do, using words or gestures.",
          es: "Los niños se sientan juntos y comparten ideas breves sobre dónde vive su monstruo o qué le gusta hacer, usando palabras o gestos."
        },
        resources: {
          en: ["Story mats or cushions", "Optional audio recorder", "Blank book"],
          es: ["Alfombrillas o cojines para la historia", "Grabadora de audio opcional", "Libro en blanco"]
        },
        goals: {
          en: "Develop oral language skills; foster creativity and confidence in storytelling; strengthen listening and turn-taking.",
          es: "Desarrollar habilidades de lenguaje oral; fomentar la creatividad y la confianza en la narración; fortalecer la escucha y la toma de turnos."
        },
        steps: {
          en: [
            "Gather children in a circle and ask: Where does your monster live? What adventures does it have?",
            "Encourage each child to tell a short story about their monster.",
            "Record the stories or compile them into a class “Monster Book.”",
            "Reflect together: What did you learn about your monster today?",
            "Extension: add stories and illustrations to the Monster Journal for a class collection."
          ],
          es: [
            "Reúne a los niños en círculo y pregunta: ¿Dónde vive tu monstruo? ¿Qué aventuras tiene?",
            "Anima a cada niño a contar una historia corta sobre su monstruo.",
            "Graben las historias o compílenlas en un “Libro de monstruos” de la clase.",
            "Reflexionen juntos: ¿Qué aprendieron hoy sobre su monstruo?",
            "Extensión: añade historias e ilustraciones al Diario de monstruos para una colección de la clase."
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: emergent narratives from children’s ideas.",
            "Waldorf: storytelling as a rhythmic, communal experience.",
            "Play-Based Learning: joyful sharing and listening.",
            "Bilingualism: stories told in home languages.",
            "Making Learning Visible: compile stories into a class “Monster Book.”",
            "Individual Expression & Imagination: narrative play as a language of learning."
          ],
          es: [
            "Reggio Emilia: narrativas emergentes a partir de las ideas de los niños.",
            "Waldorf: la narración como una experiencia rítmica y comunitaria.",
            "Aprendizaje Basado en el Juego: compartir y escuchar con alegría.",
            "Bilingüismo: historias contadas en las lenguas de casa.",
            "Hacer Visible el Aprendizaje: compilar historias en un “Libro de monstruos” de la clase.",
            "Expresión Individual e Imaginación: el juego narrativo como lenguaje de aprendizaje."
          ]
        }
      },
      {
        title: { en: "Monster Party and Emotion Exploration", es: "Fiesta de monstruos y exploración emocional" },
        ages: { en: "3–5 years", es: "3–5 años" },
        younger: {
          en: "Children celebrate with a “monster party,” playing movement games like happy jumps, silly dances, and stomps to show feelings.",
          es: "Los niños celebran con una “fiesta de monstruos”, jugando juegos de movimiento como saltos felices, bailes tontos y pisadas fuertes para mostrar sentimientos."
        },
        resources: {
          en: ["Music player", "Decorations", "Snacks", "Space for dancing"],
          es: ["Reproductor de música", "Decoraciones", "Aperitivos", "Espacio para bailar"]
        },
        goals: {
          en: "Promote emotional regulation and expression; encourage group participation and collaboration; include families in the learning process.",
          es: "Promover la regulación y la expresión emocional; fomentar la participación y la colaboración grupal; incluir a las familias en el proceso de aprendizaje."
        },
        steps: {
          en: [
            "Organize a party where monsters “meet” each other.",
            "Play emotion games: show your monster’s happy face, an angry stomp, a silly dance.",
            "Include music and a “Monster Dance” to express feelings through movement.",
            "Invite parents to join the celebration.",
            "Extension: display Monster Journals and sculptures during the party for family engagement."
          ],
          es: [
            "Organiza una fiesta donde los monstruos se “encuentren”.",
            "Jueguen a las emociones: ¡muestra la cara feliz de tu monstruo, un pisotón enojado, un baile gracioso!",
            "Incluye música y una “Danza de monstruos” para expresar sentimientos a través del movimiento.",
            "Invita a los padres a unirse a la celebración.",
            "Extensión: exhibe los diarios y las esculturas de monstruos durante la fiesta para involucrar a las familias."
          ]
        },
        pedagogy: {
          en: [
            "Play-Based Learning: movement games and dance promote active engagement.",
            "Waldorf: rhythm and imaginative celebration.",
            "Nature-Based (if outdoors): a party in the garden fosters connection to the environment.",
            "Individual Expression & Imagination: expressing emotions through movement.",
            "Honoring Choice & Agency: children choose how their monster moves and feels."
          ],
          es: [
            "Aprendizaje Basado en el Juego: los juegos de movimiento y la danza fomentan la participación activa.",
            "Waldorf: ritmo y celebración imaginativa.",
            "Basado en la Naturaleza (si es al aire libre): una fiesta en el jardín fomenta la conexión con el entorno.",
            "Expresión Individual e Imaginación: expresar emociones a través del movimiento.",
            "Honrar la Elección y la Agencia: los niños eligen cómo se mueve y siente su monstruo."
          ]
        }
      }
    ]
  },

  /* ==========================================================
     2. TINY WORLDS AND MAGICAL SPACES / MUNDOS PEQUEÑOS Y ESPACIOS MÁGICOS
     ========================================================== */
  {
    id: "tiny-worlds-and-magical-spaces",
    area: "storytelling",
    name: { en: "Tiny Worlds and Magical Spaces", es: "Mundos pequeños y espacios mágicos" },
    description: {
      en: "Tiny Worlds and Magical Spaces invites children to design and build miniature worlds using natural, recycled, and found materials. These tiny environments will be installed around the garden or campus, inspiring stories, characters, and imaginative play. The project fosters creativity, autonomy, and social-emotional learning through hands-on exploration and shared rituals.",
      es: "Mundos pequeños y espacios mágicos invita a los niños a diseñar y construir mundos en miniatura utilizando materiales naturales, reciclados y encontrados. Estos pequeños entornos se instalarán alrededor del jardín o del campus, inspirando historias, personajes y juegos imaginativos. El proyecto fomenta la creatividad, la autonomía y el aprendizaje socioemocional a través de la exploración práctica y los rituales compartidos."
    },
    drivingQuestions: {
      en: [
        "What makes a space feel magical?",
        "How can we use nature to create tiny worlds?",
        "What materials can we find and reuse for building?",
        "Who might live in our tiny world?",
        "How do we take care of the spaces we create?",
        "What stories can happen in these miniature places?",
        "How do colors, textures, and shapes make our spaces special?",
        "Where should we place our tiny worlds in the garden?",
        "How can we work together to build something beautiful?",
        "What tools do we need to make our ideas real?"
      ],
      es: [
        "¿Qué hace que un espacio se sienta mágico?",
        "¿Cómo podemos usar la naturaleza para crear mundos pequeños?",
        "¿Qué materiales podemos encontrar y reutilizar para construir?",
        "¿Quién podría vivir en nuestro mundo pequeño?",
        "¿Cómo cuidamos los espacios que creamos?",
        "¿Qué historias pueden suceder en estos lugares en miniatura?",
        "¿Cómo hacen los colores, las texturas y las formas que nuestros espacios sean especiales?",
        "¿Dónde deberíamos colocar nuestros mundos pequeños en el jardín?",
        "¿Cómo podemos trabajar juntos para construir algo hermoso?",
        "¿Qué herramientas necesitamos para hacer realidad nuestras ideas?"
      ]
    },
    activities: [
      {
        title: { en: "Collecting Materials", es: "Recolección de materiales" },
        ages: { en: "3–5 years", es: "3–5 años" },
        younger: {
          en: "Focus on touching and naming materials instead of sorting them.",
          es: "Concéntrate en tocar y nombrar los materiales en lugar de clasificarlos."
        },
        resources: {
          en: ["Baskets and/or paper bags for collecting found materials", "Labels"],
          es: ["Cestas y/o bolsas de papel para la recolección de materiales encontrados", "Etiquetas"]
        },
        goals: {
          en: "Develop autonomy and responsibility through practical tasks; connect learning to nature and sustainability.",
          es: "Desarrollar autonomía y responsabilidad a través de tareas prácticas; conectar el aprendizaje con la naturaleza y la sostenibilidad."
        },
        steps: {
          en: [
            "Walk around the garden to collect leaves, sticks, and stones.",
            "Sort materials by size and texture.",
            "Discuss what each item could become (roof, wall, path).",
            "Store materials in labeled baskets.",
            "Document the work by photographing the different baskets.",
            "Extension: coordinate with the atelierista to use what is available and to see how this activity complements what the atelierista already has prepared for the children."
          ],
          es: [
            "Camina por el jardín para recolectar hojas, palitos y piedras.",
            "Clasifica los materiales por tamaño y textura.",
            "Conversen sobre lo que podría ser cada elemento (techo, pared, camino).",
            "Guarden los materiales en cestas etiquetadas.",
            "Documenten el trabajo tomando fotos de las diferentes cestas.",
            "Extensión: coordina con el atelierista para usar lo que está disponible y ver cómo esta actividad puede complementar lo que el atelierista ya tiene preparado para los niños."
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: emergent inquiry; the environment as third teacher.",
            "Montessori: structured independence; prepared environment for sorting.",
            "Nature-Based: outdoor experiential learning fosters ecological awareness.",
            "Play-Based Learning: choice and wonder through material collection.",
            "Constructionism: hands-on exploration and making.",
            "Making Learning Visible: document collections with photos and displays.",
            "Honoring Choice and Agency: children decide what to collect."
          ],
          es: [
            "Reggio Emilia: indagación emergente; el ambiente como tercer maestro.",
            "Montessori: independencia estructurada; ambiente preparado para clasificar.",
            "Basado en la Naturaleza: el aprendizaje experiencial al aire libre fomenta la conciencia ecológica.",
            "Aprendizaje Basado en el Juego: elección y asombro mediante la recolección de materiales.",
            "Construccionismo: exploración práctica y creación.",
            "Hacer Visible el Aprendizaje: documentar colecciones con fotos y exhibiciones.",
            "Honrar la Elección y la Agencia: los niños deciden qué recolectar."
          ]
        }
      },
      {
        title: { en: "Design Our Tiny Worlds", es: "Diseñar nuestros mundos pequeños" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Use building blocks or cards and have children design their own worlds. Document their designs by taking photos.",
          es: "Utiliza bloques de construcción o tarjetas y pide a los niños que diseñen sus propios mundos. Documenta sus diseños tomando fotos."
        },
        resources: {
          en: ["Paper", "Colors or crayons", "Photos or printouts of tiny worlds", "Building blocks or models"],
          es: ["Papel", "Colores o crayones", "Fotos o impresiones de mundos en miniatura", "Bloques de construcción o maquetas"]
        },
        goals: {
          en: "Foster creativity and problem-solving; encourage collaboration and communication.",
          es: "Fomentar la creatividad y la resolución de problemas; promover la colaboración y la comunicación."
        },
        steps: {
          en: [
            "Curate examples of tiny worlds (photos or models) and bring them to class as inspiration.",
            "Have children work individually or in groups on their imaginary world. Ask: What will your world have? (house, path, tree, doors, windows, etc.)",
            "Ask children to draw a simple sketch or choose from picture cards.",
            "Have children share their designs at circle time."
          ],
          es: [
            "Selecciona ejemplos de mundos pequeños (fotos o maquetas) y llévalos al aula como inspiración.",
            "Pide que los niños trabajen individualmente o en grupos en su mundo imaginario. Pregunta: ¿Qué tendrá tu mundo? (casa, camino, árbol, puertas, ventanas, etc.)",
            "Pide a los niños que dibujen un boceto sencillo o que elijan tarjetas con imágenes.",
            "Que compartan sus diseños en el círculo."
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: project-based inquiry; children co-construct ideas through dialogue and sketches.",
            "Montessori: sequenced planning; designing before building promotes independence.",
            "Waldorf: imaginative play; visualizing magical spaces sparks creativity.",
            "Complementary Curriculum: compelling materials (photos) and responsive scaffolding during planning.",
            "Individual Expression: multiple languages of learning (drawing, storytelling, and conversation).",
            "Environment as Third Teacher: a design corner with inspiring images and natural light."
          ],
          es: [
            "Reggio Emilia: indagación basada en proyectos; los niños co-construyen ideas mediante el diálogo y los bocetos.",
            "Montessori: planificación secuenciada; diseñar antes de construir promueve la independencia.",
            "Waldorf: juego imaginativo; visualizar espacios mágicos despierta la creatividad.",
            "Currículo Complementario: materiales atractivos (fotos) y andamiaje receptivo durante la planificación.",
            "Expresión Individual: múltiples lenguajes de aprendizaje (dibujo, narración y conversación).",
            "El Ambiente como Tercer Maestro: un rincón de diseño con imágenes inspiradoras y luz natural."
          ]
        }
      },
      {
        title: { en: "Building Our Tiny Worlds", es: "Construir nuestros mundos pequeños" },
        ages: { en: "3–5 years", es: "3–5 años" },
        younger: {
          en: "Provide pre-cut pieces and materials from the atelier, and help with assembly.",
          es: "Proporciona piezas precortadas y materiales del taller, y ayuda con el montaje."
        },
        resources: {
          en: ["Recycled materials", "Cardboard and paper plates", "Glue"],
          es: ["Materiales reciclados", "Cartón y platos de papel", "Pegamento"]
        },
        goals: {
          en: "Develop fine motor skills and persistence; practice care and responsibility for shared spaces.",
          es: "Desarrollar la motricidad fina y la perseverancia; practicar el cuidado y la responsabilidad en los espacios compartidos."
        },
        steps: {
          en: [
            "Arrange materials on a tray or mat.",
            "Using the design from the previous activity, have children collect materials for their designs.",
            "Have children begin with a base (stone, cardboard, or plate).",
            "Add structures using sticks, leaves, and glue.",
            "Place the finished worlds in the center’s garden. Possible extension: take some of the tiny worlds beyond the center, to the Pascual Bravo campus, and place them in key locations."
          ],
          es: [
            "Organiza los materiales en una bandeja o tapete.",
            "Usando el diseño de la actividad anterior, pide a los niños que recolecten materiales para sus diseños.",
            "Comienza con una base (piedra, cartón o plato).",
            "Añade estructuras usando palitos, hojas y pegamento.",
            "Coloca los mundos terminados en el jardín del centro. Extensión: llevar algunos mundos pequeños fuera del centro, al campus de Pascual Bravo, y ubicarlos en lugares clave."
          ]
        },
        pedagogy: {
          en: [
            "Constructionism: learning by making and tinkering.",
            "Montessori: practical life skills and structured independence.",
            "Play-Based Learning: joyful, iterative building promotes engagement.",
            "Nature-Based: use of natural and recycled materials for sustainability.",
            "Honoring Choice: children decide placement and design details."
          ],
          es: [
            "Construccionismo: aprender haciendo y experimentando.",
            "Montessori: habilidades prácticas de vida e independencia estructurada.",
            "Aprendizaje Basado en el Juego: construcción alegre e iterativa que fomenta la participación.",
            "Basado en la Naturaleza: uso de materiales naturales y reciclados para la sostenibilidad.",
            "Honrar la Elección: los niños deciden la ubicación y los detalles del diseño."
          ]
        }
      },
      {
        title: { en: "Create Characters and Stories", es: "Crear personajes e historias" },
        ages: { en: "3–5 years", es: "3–5 años" },
        younger: {
          en: "Focus on naming characters and acting out simple movements.",
          es: "Concéntrate en poner nombre a los personajes y representar movimientos sencillos."
        },
        resources: {
          en: ["Clay and/or play dough", "Figures", "Paper", "Story cards"],
          es: ["Arcilla y/o plastilina", "Figuras", "Papel", "Tarjetas de historias"]
        },
        goals: {
          en: "Build language and imagination; connect play to storytelling rituals.",
          es: "Construir lenguaje e imaginación; conectar el juego con los rituales narrativos."
        },
        steps: {
          en: [
            "Begin by asking: Who lives in my tiny world? What size are they? What do they do?",
            "Bring small figures, or have children design their characters out of play dough or clay.",
            "Ask children to tell a story about their characters.",
            "Document their stories with pictures and write short paragraphs to capture them.",
            "Possible extension: have children name characters and actions in two languages."
          ],
          es: [
            "Comienza preguntando: ¿Quién vive en mi mundo pequeño? ¿Qué tamaño tiene? ¿Qué hace?",
            "Trae figuras pequeñas o haz que los niños diseñen sus personajes con plastilina o arcilla.",
            "Pide a los niños que cuenten una historia sobre sus personajes.",
            "Documenta sus historias con fotos y escribe párrafos cortos para capturarlas.",
            "Extensión posible: que los niños nombren personajes y acciones en dos idiomas."
          ]
        },
        pedagogy: {
          en: [
            "Waldorf: rhythm and imagination; storytelling as a daily ritual.",
            "Reggio Emilia: emergent narrative; stories arise from children’s creations.",
            "Play-Based Learning: role play and character creation spark joy and social interaction.",
            "Individual Expression: art and movement as languages of learning.",
            "Making Learning Visible: document children’s stories with photos and reflections."
          ],
          es: [
            "Waldorf: ritmo e imaginación; la narración como ritual diario.",
            "Reggio Emilia: narrativa emergente; las historias surgen de las creaciones de los niños.",
            "Aprendizaje Basado en el Juego: el juego de roles y la creación de personajes despiertan alegría e interacción social.",
            "Expresión Individual: el arte y el movimiento como lenguajes de aprendizaje.",
            "Hacer Visible el Aprendizaje: documentar las historias de los niños con fotos y reflexiones."
          ]
        }
      },
      {
        title: { en: "Explore Other Tiny Worlds", es: "Explorar otros mundos pequeños" },
        ages: { en: "2–5 years", es: "2–5 años" },
        younger: {
          en: "Keep the walk short and focus on pointing and naming.",
          es: "Mantén el paseo corto y céntrate en señalar y nombrar."
        },
        resources: {
          en: ["Camera", "Display board"],
          es: ["Cámara", "Panel de exhibición"]
        },
        goals: {
          en: "Encourage observation and appreciation of peers’ work; build community and shared rituals.",
          es: "Fomentar la observación y la apreciación del trabajo de los compañeros; construir comunidad y rituales compartidos."
        },
        steps: {
          en: [
            "Walk together to see each tiny world.",
            "Ask: What do you notice?",
            "Take photos for a class display.",
            "End with a group reflection: What made the spaces look or feel magical? What stories would you imagine?"
          ],
          es: [
            "Caminen juntos para ver cada mundo pequeño.",
            "Pregunta: ¿Qué notas?",
            "Tomen fotos para una exhibición en el aula.",
            "Terminen con una reflexión grupal: ¿Qué hizo que los espacios se vieran o se sintieran mágicos? ¿Qué historias imaginarías?"
          ]
        },
        pedagogy: {
          en: [
            "Nature-Based: outdoor exploration builds resilience and ecological awareness.",
            "Reggio Emilia: environment as third teacher; spaces provoke inquiry.",
            "Play-Based Learning: shared wonder and delight during the walk.",
            "Making Learning Visible: document observations with photos and reflections.",
            "Complementary Curriculum: responsive scaffolding through guided noticing."
          ],
          es: [
            "Basado en la Naturaleza: la exploración al aire libre fortalece la resiliencia y la conciencia ecológica.",
            "Reggio Emilia: el ambiente como tercer maestro; los espacios provocan la indagación.",
            "Aprendizaje Basado en el Juego: asombro y alegría compartidos durante el recorrido.",
            "Hacer Visible el Aprendizaje: documentar observaciones con fotos y reflexiones.",
            "Currículo Complementario: andamiaje receptivo mediante la observación guiada."
          ]
        }
      },
      {
        title: { en: "Caring for Our Tiny Worlds", es: "Cuidar nuestros mundos pequeños" },
        ages: { en: "3–5 years", es: "3–5 años" },
        younger: {
          en: "Assign simple tasks like placing a leaf or pouring water, with help.",
          es: "Asigna tareas sencillas como colocar una hoja o verter agua, con ayuda."
        },
        resources: {
          en: ["Recycled materials"],
          es: ["Materiales reciclados"]
        },
        goals: {
          en: "Build responsibility and care routines; connect health and environment through practical tasks.",
          es: "Crear rutinas de responsabilidad y cuidado; conectar la salud y el medio ambiente mediante tareas prácticas."
        },
        steps: {
          en: [
            "Introduce routines of care to check whether anything is broken or needs fixing in the tiny worlds.",
            "Ask: Do the tiny worlds need fixing? Do the plants need watering?",
            "Bring recycled materials, such as fresh leaves or decorations, to add to the tiny worlds.",
            "Celebrate the care with a thank-you ritual."
          ],
          es: [
            "Introduce rutinas de cuidado para revisar si algo está roto o necesita reparación en los mundos pequeños.",
            "Pregunta: ¿Los mundos pequeños necesitan arreglos? ¿Las plantas necesitan agua?",
            "Trae materiales reciclados, como hojas frescas o decoraciones, para añadir a los mundos pequeños.",
            "Celebra el cuidado con un ritual de agradecimiento."
          ]
        },
        pedagogy: {
          en: [
            "Montessori: practical life routines for care and maintenance.",
            "Nature-Based: responsibility for living things and natural spaces.",
            "Reggio Emilia: shared rituals of care strengthen community bonds.",
            "Play-Based Learning: turning care into joyful, meaningful action.",
            "Honoring Choice and Agency: children select the tasks they want to focus on."
          ],
          es: [
            "Montessori: rutinas prácticas de cuidado y mantenimiento.",
            "Basado en la Naturaleza: responsabilidad por los seres vivos y los espacios naturales.",
            "Reggio Emilia: los rituales compartidos de cuidado fortalecen los vínculos comunitarios.",
            "Aprendizaje Basado en el Juego: convertir el cuidado en una acción alegre y significativa.",
            "Honrar la Elección y la Agencia: los niños eligen las tareas en las que quieren enfocarse."
          ]
        }
      }
    ]
  }

);
