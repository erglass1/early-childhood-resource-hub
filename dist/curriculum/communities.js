// communities.js
// Communities & Culture (Comunidades y cultura)
// Projects: A Journey Around the World, Carnival Across Colombia, Music and Dance of My Culture
// Load AFTER extra-projects.js, our-senses.js, rhythms.js, caring.js, patterns.js, design.js, and construction.js. Uses push so it never overwrites other files.

window.EXTRA_PROJECTS = window.EXTRA_PROJECTS || [];
window.EXTRA_PROJECTS.push(

  /* ==========================================================
     1. A JOURNEY AROUND THE WORLD / UN VIAJE ALREDEDOR DEL MUNDO
     ========================================================== */
  {
    id: "journey-around-the-world",
    area: "communities",
    name: { en: "A Journey Around the World", es: "Un viaje alrededor del mundo" },
    description: {
      en: "This project invites children to explore diverse cultures, landscapes, music, and ways of life around the world through sensory, artistic, construction, movement, and symbolic play experiences. Each country or region becomes a gateway to curiosity, empathy, identity, and transdisciplinary thinking. The project promotes wonder, creativity, respect for diversity, and recognition that the world is vast, diverse, and deeply interconnected.",
      es: "Este proyecto invita a los niños y niñas a explorar diversas culturas, paisajes, músicas y formas de vida alrededor del mundo a través de experiencias sensoriales, artísticas, de construcción, movimiento y juego simbólico. Cada país o región se convierte en una puerta hacia la curiosidad, la empatía, la identidad y el pensamiento transdisciplinario. El proyecto promueve el asombro, la creatividad, el respeto por la diversidad y el reconocimiento de que el mundo es amplio, diverso y profundamente interconectado."
    },
    drivingQuestions: {
      en: [
        "How do children live, play, and express themselves in different parts of the world?",
        "What makes each culture special and unique?",
        "How can we travel using our imagination, our senses, and our questions?",
        "What things in the world surprise us, delight us, or make us curious?",
        "What can we learn from the world, and how can we take care of it together?"
      ],
      es: [
        "¿Cómo viven, juegan y se expresan los niños y niñas en diferentes lugares del mundo?",
        "¿Qué hace que cada cultura sea especial y única?",
        "¿Cómo podemos viajar usando nuestra imaginación, nuestros sentidos y nuestras preguntas?",
        "¿Qué cosas del mundo nos sorprenden, nos encantan o nos generan curiosidad?",
        "¿Qué podemos aprender del mundo y cómo podemos cuidarlo juntos?"
      ]
    },
    activities: [
      {
        title: { en: "Our Magic Passport", es: "Nuestro pasaporte mágico" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Children seal small cards with their photo using sponges and ink. They explore large images of landscapes and flags through sensory manipulation.",
          es: "Sellan pequeñas tarjetas con su foto usando esponjas y tinta. Exploran imágenes grandes de paisajes y banderas a través de la manipulación sensorial."
        },
        resources: {
          en: ["Cardboard", "Stickers, stamps, ink, markers", "Images of countries", "Wall map"],
          es: ["Cartulinas", "Stickers, sellos, tinta, marcadores", "Imágenes de países", "Mapa mural"]
        },
        goals: {
          en: "Recognize one’s own identity and global cultural diversity; strengthen fine motor skills and creative expression; initiate transdisciplinary thinking by relating art, geography, and communication.",
          es: "Reconocer la propia identidad y la diversidad cultural global; fortalecer las habilidades motoras finas y la expresión creativa; iniciar el pensamiento transdisciplinario al relacionar arte, geografía y comunicación."
        },
        steps: {
          en: [
            "Introduce the idea of a passport. Show real or printed examples and ask: What is a passport? Why do people need one to travel? Why is this document magic?",
            "Provide art supplies and invite children to design their own “magic passport.”",
            "Explore images of the world: look at flags, landscapes, foods, and animals. Ask: What do you notice about these countries?",
            "Stamp the passport: each time they “visit” a country during project activities, add a stamp or sticker.",
            "Reflect and share: Which country would you like to visit next? What was your favorite stamp, and why?"
          ],
          es: [
            "Introduce la idea de un pasaporte. Muestra ejemplos reales o impresos y pregunta: ¿Qué es un pasaporte? ¿Por qué la gente necesita uno para viajar? ¿Por qué este documento es mágico?",
            "Proporciona materiales de arte e invita a los niños a diseñar su propio “pasaporte mágico”.",
            "Explora imágenes del mundo: observa banderas, paisajes, comidas y animales. Pregunta: ¿Qué notas sobre estos países?",
            "Sella el pasaporte: cada vez que “visiten” un país durante las actividades del proyecto, añade un sello o una calcomanía.",
            "Reflexiona y comparte: ¿A qué país te gustaría viajar después? ¿Cuál fue tu sello favorito y por qué?"
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: emergent inquiry through cultural exploration; the environment as third teacher with visual provocations (flags, landscapes).",
            "Montessori: structured independence in creating and stamping passports; sequenced steps for organization.",
            "Play-Based Learning: joyful role play as “travelers” visiting countries.",
            "Individual Expression: art and storytelling as languages of learning.",
            "Complementary Curriculum: attractive materials and explicit presentation."
          ],
          es: [
            "Reggio Emilia: indagación emergente a través de la exploración cultural; el ambiente como tercer maestro con provocaciones visuales (banderas, paisajes).",
            "Montessori: independencia estructurada al crear y sellar pasaportes; pasos secuenciados para la organización.",
            "Aprendizaje Basado en el Juego: juego de roles alegre como “viajeros” que visitan países.",
            "Expresión Individual: el arte y la narración como lenguajes del aprendizaje.",
            "Currículo Complementario: materiales atractivos y presentación explícita."
          ]
        }
      },
      {
        title: { en: "Colors of the World", es: "Colores del mundo" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Explore sensory trays with fabrics, seeds, primary paints, and textures from around the world.",
          es: "Exploran bandejas sensoriales con telas, semillas, pinturas primarias y texturas del mundo."
        },
        resources: {
          en: ["Paints and brushes", "Soft clay", "Kraft paper", "Seeds", "Fabrics"],
          es: ["Pinturas y pinceles", "Arcilla suave", "Papel kraft", "Semillas", "Telas"]
        },
        goals: {
          en: "Explore diverse cultural expressions; develop artistic sensitivity and hand-eye coordination; stimulate curiosity and respect for other cultures.",
          es: "Explorar expresiones culturales diversas; desarrollar sensibilidad artística y coordinación mano-ojo; estimular la curiosidad y el respeto por otras culturas."
        },
        steps: {
          en: [
            "Children explore artistic techniques from different countries and recreate a piece inspired by one region.",
            "Show examples of artistic techniques from different countries (Australian dot painting, Indian mandalas, African masks, Andean ceramics).",
            "Ask: What colors appear in this country or culture? What shapes or designs catch your eye?",
            "Invite children to recreate a piece inspired by one region using paint, markers, or clay.",
            "Share and discuss: What story could your art tell?",
            "Display the works in a “World Gallery” and ask: What makes each piece unique?"
          ],
          es: [
            "Los niños exploran técnicas artísticas de diferentes países y recrean una pieza inspirada en una región.",
            "Muestra ejemplos de técnicas artísticas de distintos países (puntos australianos, mandalas indios, máscaras africanas, cerámicas andinas).",
            "Pregunta: ¿Qué colores aparecen en este país o cultura? ¿Qué formas o diseños llaman tu atención?",
            "Invita a los niños a recrear una pieza inspirada en una región usando pintura, marcadores o arcilla.",
            "Comparte y conversa: ¿Qué historia podría contar tu arte?",
            "Exhibe las obras en una “Galería del mundo” y pregunta: ¿Qué hace única a cada pieza?"
          ]
        },
        pedagogy: {
          en: [
            "Constructionism: creation and connections with meaningful objects.",
            "Reggio Emilia: inquiry-based exploration of artistic traditions; the environment as third teacher with examples of cultural art.",
            "Waldorf: rhythm and sensory-rich experience through painting and pattern-making.",
            "Play-Based Learning: joyful engagement in experimenting with colors and designs.",
            "Individual Expression: art as a language of learning; children create pieces inspired by culture.",
            "Making Learning Visible: display artworks with cultural connections."
          ],
          es: [
            "Construccionismo: creación y conexiones con objetos significativos.",
            "Reggio Emilia: exploración basada en la indagación de tradiciones artísticas; el ambiente como tercer maestro con ejemplos de arte cultural.",
            "Waldorf: ritmo y experiencia sensorial rica a través de la pintura y la creación de patrones.",
            "Aprendizaje Basado en el Juego: participación alegre al experimentar con colores y diseños.",
            "Expresión Individual: el arte como lenguaje del aprendizaje; los niños crean piezas inspiradas en la cultura.",
            "Hacer Visible el Aprendizaje: exhibir obras con conexiones culturales."
          ]
        }
      },
      {
        title: { en: "Music That Travels", es: "Música que viaja" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Explore soft instruments, hum, and dance with fabrics to the rhythm of world music.",
          es: "Exploran instrumentos suaves, tararean y bailan con telas al ritmo de músicas del mundo."
        },
        resources: {
          en: ["Instruments such as drums, maracas, bells, rain sticks", "Music from different countries and continents", "Amplified sound"],
          es: ["Instrumentos como tambores, maracas, campanas y palos de lluvia", "Música de diferentes países y continentes", "Sonido amplificado"]
        },
        goals: {
          en: "Develop active listening and body expression; discover diverse musical rhythms and traditions; strengthen social-emotional skills through group music.",
          es: "Desarrollar la escucha activa y la expresión corporal; descubrir ritmos y tradiciones musicales diversas; fortalecer las habilidades socioemocionales a través de la música en grupo."
        },
        steps: {
          en: [
            "Play music from different regions (Africa, Asia, the Caribbean, Europe) and show instruments such as drums, maracas, and bells.",
            "Ask: What does this country sound like? What rhythm makes your body want to move? Does this music sound similar to the rhythms of our country?",
            "Let children experiment with instruments, or create simple ones from natural materials.",
            "Create a sound map and share: What story could this music tell?",
            "End with a group performance and ask: How did playing together feel?"
          ],
          es: [
            "Reproduce música de diferentes regiones (África, Asia, Caribe, Europa) y muestra instrumentos como tambores, maracas y campanas.",
            "Pregunta: ¿Cómo suena este país? ¿Qué ritmo hace que tu cuerpo quiera moverse? ¿Esta música suena parecida a los ritmos de nuestro país?",
            "Deja que los niños experimenten con instrumentos o creen algunos sencillos con materiales naturales.",
            "Crea un mapa sonoro y comparte: ¿Qué historia podría contar esta música?",
            "Termina con una presentación grupal y pregunta: ¿Cómo se sintió tocar juntos?"
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: emergent inquiry through sound and rhythm; the environment as third teacher with instruments.",
            "Play-Based Learning: joyful engagement in listening, moving, and creating music.",
            "Constructionism: hands-on creation of sound maps and simple instruments.",
            "Individual Expression: music and movement as languages of learning.",
            "Bilingualism: naming rhythms and instruments in two languages.",
            "Making Learning Visible: record performances and display sound maps."
          ],
          es: [
            "Reggio Emilia: indagación emergente a través del sonido y el ritmo; el ambiente como tercer maestro con instrumentos.",
            "Aprendizaje Basado en el Juego: participación alegre al escuchar, moverse y crear música.",
            "Construccionismo: creación práctica de mapas sonoros e instrumentos sencillos.",
            "Expresión Individual: la música y el movimiento como lenguajes del aprendizaje.",
            "Bilingüismo: nombrar ritmos e instrumentos en dos idiomas.",
            "Hacer Visible el Aprendizaje: registrar presentaciones y exhibir mapas sonoros."
          ]
        }
      },
      {
        title: { en: "Flavors of the World", es: "Sabores del mundo" },
        ages: { en: "3–5 years", es: "3–5 años" },
        younger: {
          en: "They explore the whole (unconsumed) fruit, manipulate it, smell it, and observe its colors.",
          es: "Exploran la fruta entera (sin consumir), la manipulan, la huelen y observan sus colores."
        },
        resources: {
          en: ["Fruits and vegetables from different regions", "Food samples from families, if shared"],
          es: ["Frutas y verduras de diferentes regiones", "Alimentos compartidos por las familias, si se ofrecen"]
        },
        goals: {
          en: "Encourage sensory openness; recognize global food diversity; create connections between culture and food.",
          es: "Fomentar la apertura sensorial; reconocer la diversidad alimentaria global; crear conexiones entre cultura y alimentación."
        },
        steps: {
          en: [
            "Present safe, small samples of fruits or vegetables from different regions. As an alternative, ask families to send food that represents a tradition from their culture and roots.",
            "Ask: What do you notice when you try this food? What colors and shapes do you see?",
            "Invite children to guess: What country do you think it comes from?",
            "Reflect: Which flavor surprised you the most?",
            "Create a “World Food Chart” and ask: Which food would you like to taste again?"
          ],
          es: [
            "Presenta muestras seguras y pequeñas de frutas o verduras de distintas regiones. Como alternativa, pide a las familias que envíen alimentos que representen una tradición de su cultura y raíces.",
            "Pregunta: ¿Qué notas cuando pruebas esta comida? ¿Qué colores y formas ves?",
            "Invita a los niños a adivinar: ¿De qué país crees que proviene?",
            "Reflexiona: ¿Qué sabor te sorprendió más?",
            "Crea un “Cuadro de sabores del mundo” y pregunta: ¿Qué alimento te gustaría volver a probar?"
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: inquiry through sensory exploration of global foods.",
            "Montessori: practical life skills in tasting and sorting foods.",
            "Play-Based Learning: joyful engagement in discovering new flavors and textures.",
            "Nature-Based: connect foods to their natural origins and regions.",
            "Making Learning Visible: document the foods from around the world."
          ],
          es: [
            "Reggio Emilia: indagación a través de la exploración sensorial de alimentos globales.",
            "Montessori: habilidades de vida práctica en la degustación y clasificación de alimentos.",
            "Aprendizaje Basado en el Juego: participación alegre al descubrir nuevos sabores y texturas.",
            "Basado en la Naturaleza: conectar los alimentos con sus orígenes naturales y regiones.",
            "Hacer Visible el Aprendizaje: documentar los alimentos del mundo."
          ]
        }
      },
      {
        title: { en: "Houses of the World", es: "Casas del mundo" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "They play with large cardboard houses, doors, curtains, and windows to open and close, or with toy houses they have at home.",
          es: "Juegan con casitas grandes de cartón, puertas, cortinas y ventanas para abrir y cerrar, o con casas de juguete que tengan en casa."
        },
        resources: {
          en: ["Cardboard", "Environmental materials", "LEGO DUPLO"],
          es: ["Cartón", "Materiales del entorno", "LEGO DUPLO"]
        },
        goals: {
          en: "Develop spatial and creative thinking; understand how the environment influences the way we live; recognize architectural diversity.",
          es: "Desarrollar el pensamiento espacial y creativo; comprender cómo el entorno influye en la forma de vivir; reconocer la diversidad arquitectónica."
        },
        steps: {
          en: [
            "Introduce the question: Where do people live?",
            "Select and show images of typical houses (igloos, stilt houses, tipis, adobe houses, skyscrapers).",
            "Ask: Why are the houses of the world different? What materials are used in each place?",
            "Invite children to design their own world house, individually or in groups. Ask: What is the weather like? How many people live there? Does it have small or large windows? What is it made of?",
            "Provide cardboard, wood, or recycled materials for children to build their designs.",
            "Display all the houses in a “Global Village” and ask: What makes each house special?"
          ],
          es: [
            "Introduce la pregunta: ¿Dónde vive la gente?",
            "Selecciona y muestra imágenes de casas típicas (iglús, casas sobre pilotes, tipis, casas de adobe, rascacielos).",
            "Pregunta: ¿Por qué son diferentes las casas del mundo? ¿Qué materiales se usan en cada lugar?",
            "Invita a los niños a diseñar su propia casa del mundo, individualmente o en grupos. Pregunta: ¿Cómo es el clima? ¿Cuántas personas viven allí? ¿Tiene ventanas pequeñas o grandes? ¿De qué está hecha?",
            "Proporciona cartón, madera o materiales reciclados para que los niños construyan sus diseños.",
            "Exhibe todas las casas en una “Aldea global” y pregunta: ¿Qué hace especial a cada casa?"
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: inquiry through exploration of how places shape daily life.",
            "Montessori: structured independence in building and organizing materials.",
            "Play-Based Learning: joyful engagement in designing and explaining house choices.",
            "Making Learning Visible: document observations and preferences with photos or charts."
          ],
          es: [
            "Reggio Emilia: indagación a través de la exploración de cómo los lugares dan forma a la vida diaria.",
            "Montessori: independencia estructurada al construir y organizar materiales.",
            "Aprendizaje Basado en el Juego: participación alegre al diseñar y explicar las elecciones de la casa.",
            "Hacer Visible el Aprendizaje: documentar observaciones y preferencias con fotos o gráficos."
          ]
        }
      },
      {
        title: { en: "Festival of the World", es: "Festival del mundo" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "They manipulate ribbons, handkerchiefs, and jingle bells, and take part in a mini sensory parade.",
          es: "Manipulan cintas, pañuelos y cascabeles, y participan en un mini desfile sensorial."
        },
        resources: {
          en: ["Typical costumes from different countries", "Representative music from each country", "Amplified sound"],
          es: ["Trajes típicos de diferentes países", "Música representativa de cada país", "Sonido amplificado"]
        },
        goals: {
          en: "Foster a sense of community and participation; understand that cultures celebrate in different ways; develop body and social expression.",
          es: "Fomentar el sentido de comunidad y la participación; comprender que las culturas celebran de maneras diversas; desarrollar la expresión corporal y social."
        },
        steps: {
          en: [
            "Show images or short videos of global celebrations (Carnival, Chinese New Year, Holi, folk dances).",
            "Ask: How do families celebrate in different parts of the world? What colors and sounds do you notice?",
            "Invite children to create simple props (scarves, crowns, ribbons) for a mini parade.",
            "Hold a group parade and reflect: How can we celebrate together?",
            "End with a conversation: What was your favorite part of the celebration, and why?"
          ],
          es: [
            "Muestra imágenes o videos cortos de celebraciones globales (Carnaval, Año Nuevo chino, Holi, danzas folclóricas).",
            "Pregunta: ¿Cómo celebran las familias en diferentes partes del mundo? ¿Qué colores y sonidos notas?",
            "Invita a los niños a crear accesorios sencillos (pañuelos, coronas, cintas) para un mini desfile.",
            "Realiza un desfile grupal y reflexiona: ¿Cómo podemos celebrar juntos?",
            "Termina con una conversación: ¿Cuál fue tu parte favorita de la celebración y por qué?"
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: collaborative project-based inquiry; the environment as third teacher with cultural images.",
            "Montessori: sequenced steps for building and organizing materials.",
            "Individual Expression: art and construction as languages of learning."
          ],
          es: [
            "Reggio Emilia: indagación colaborativa basada en proyectos; el ambiente como tercer maestro con imágenes culturales.",
            "Montessori: pasos secuenciados para construir y organizar materiales.",
            "Expresión Individual: el arte y la construcción como lenguajes del aprendizaje."
          ]
        }
      }
    ]
  },

  /* ==========================================================
     2. CARNIVAL ACROSS COLOMBIA / CARNAVAL EN TODA COLOMBIA
     ========================================================== */
  {
    id: "carnival-across-colombia",
    area: "communities",
    name: { en: "Carnival Across Colombia", es: "Carnaval en toda Colombia" },
    description: {
      en: "This project invites children to explore the most representative carnivals of Colombia (Barranquilla, Riosucio, Negros y Blancos, Pasto, Atlántico, Vaupés and more) through sensory, creative, and transdisciplinary experiences. Throughout the process, children investigate how culture, color, music, masks, characters, and emotions are expressed in celebrations. It promotes the construction of identity, connection with the community, and appreciation of the country’s cultural diversity.",
      es: "Este proyecto invita a los niños a explorar los carnavales más representativos de Colombia (Barranquilla, Riosucio, Negros y Blancos, Pasto, Atlántico, Vaupés y más) a través de experiencias sensoriales, creativas y transdisciplinarias. A lo largo del proceso, los niños investigan cómo la cultura, el color, la música, las máscaras, los personajes y las emociones se expresan en las celebraciones. Se promueve la construcción de identidad, la conexión con la comunidad y la valoración de la diversidad cultural del país."
    },
    drivingQuestions: {
      en: [
        "What makes each carnival in Colombia unique and special?",
        "How do people express their joy and culture through color, music, and dance?",
        "What stories do the masks and typical characters of each region tell?",
        "How can we celebrate and create our own carnival in the garden?",
        "How can we take care of the environment and use natural materials to create carnival art?"
      ],
      es: [
        "¿Qué hace que cada carnaval de Colombia sea único y especial?",
        "¿Cómo expresan las personas su alegría y cultura a través del color, la música y la danza?",
        "¿Qué historias cuentan las máscaras y los personajes típicos de cada región?",
        "¿De qué manera podemos celebrar y crear nuestro propio carnaval en el jardín?",
        "¿Cómo podemos cuidar el entorno y usar materiales naturales para crear arte carnavalesco?"
      ]
    },
    activities: [
      {
        title: { en: "Living Masks of the Barranquilla Carnival", es: "Máscaras vivas del Carnaval de Barranquilla" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Children explore large, soft, colorful materials (big feathers, pompoms, fabric scraps, oversized movable eyes) to decorate a mask the adult has pre-cut. They place and glue the pieces on the base while looking at their reflection in a mirror, recognizing parts of the face and experimenting with color and texture. At the end, they try the mask on to see how their expression changes and play at imitating it.",
          es: "Se invita a los niños y niñas a explorar materiales suaves, coloridos y de gran tamaño (plumas grandes, pompones, trozos de tela, ojos móviles XL) para decorar una máscara previamente recortada por el adulto. Los pequeños eligen y pegan los elementos sobre la base mientras observan su reflejo en el espejo, reconociendo partes de la cara y experimentando con colores y texturas. Al final, se prueban la máscara en el rostro para descubrir cómo cambia la expresión y jugar a imitarla."
        },
        resources: {
          en: ["Cardboard, kraft paper", "Feathers, wool, buttons, dry leaves, seeds", "Paints", "Mirrors for self-observation", "LEGO DUPLO material"],
          es: ["Cartón, papel kraft", "Plumas, lana, botones, hojas secas, semillas", "Pinturas", "Espejos para autoobservación", "Material de LEGO DUPLO"]
        },
        goals: {
          en: "Explore identity and emotions; strengthen fine motor skills; recognize cultural elements.",
          es: "Explorar la identidad y las emociones; fortalecer la motricidad fina; reconocer elementos culturales."
        },
        steps: {
          en: [
            "Show traditional Barranquilla Carnival characters and tell short stories about them (marimondas, Congos, monocucos).",
            "Ask: What colors and shapes represent the joy of carnival? How can we show an emotion in a mask?",
            "Provide natural, recycled, and classroom materials so children can design their own masks.",
            "Invite children to decorate their masks with materials from the environment. Ask: What materials can we use to make it unique?",
            "In small groups, invite children to build a marimonda float from cardboard and wood blocks, and create a stage for the masks."
          ],
          es: [
            "Muestra imágenes y cuenta historias cortas sobre personajes icónicos del Carnaval de Barranquilla (marimondas, Congos, monocucos).",
            "Pregunta: ¿Qué colores y formas representan la alegría del carnaval? ¿Cómo podemos mostrar una emoción en una máscara?",
            "Proporciona materiales naturales, reciclados y del aula para que los niños diseñen su propia máscara.",
            "Invita a los niños a decorar las máscaras con materiales del entorno. Pregunta: ¿Qué materiales podemos usar para hacerla única?",
            "En pequeños grupos, invita a los niños a construir una carroza de marimonda con cartón y bloques de madera, y a crear un escenario para las máscaras."
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: emergent inquiry through cultural provocations; the environment as third teacher with mask examples and stories.",
            "Waldorf: rhythm and imaginative play through mask-making and dramatization.",
            "Play-Based Learning: joyful creation of masks and carnival floats from cardboard, wood, and craft materials.",
            "Constructionism: practical creation of carnival artifacts (masks and floats).",
            "Individual Expression: art and storytelling as languages of learning.",
            "Making Learning Visible: display masks and floats with the children’s narratives."
          ],
          es: [
            "Reggio Emilia: indagación emergente a través de provocaciones culturales; el ambiente como tercer maestro con ejemplos de máscaras e historias.",
            "Waldorf: ritmo y juego imaginativo mediante la creación de máscaras y la dramatización.",
            "Aprendizaje Basado en el Juego: creación alegre de máscaras y carrozas con cartón, madera y materiales de manualidades.",
            "Construccionismo: creación práctica de artefactos del carnaval (máscaras y carrozas).",
            "Expresión Individual: el arte y la narración como lenguajes del aprendizaje.",
            "Hacer Visible el Aprendizaje: exhibir máscaras y carrozas con las narrativas de los niños."
          ]
        }
      },
      {
        title: { en: "Sensory Foam Workshop: Carnival of Negros y Blancos", es: "Taller sensorial de espumas del Carnaval de Negros y Blancos" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "This sensory experience can also be done with the youngest children, guided by the teacher.",
          es: "Esta experiencia sensorial también se puede realizar con los más pequeños, bajo el modelado de la docente."
        },
        resources: {
          en: ["Plant-based foam", "Edible coloring", "Sensory trays", "Handkerchiefs", "Andean carnival music", "LEGO bricks in black and white"],
          es: ["Espumas vegetales", "Colorante comestible", "Bandejas sensoriales", "Pañuelos", "Música andina del carnaval", "Bloques de LEGO negros y blancos"]
        },
        goals: {
          en: "Stimulate tactile sensitivity; experiment with mixing colors; recognize cultural traditions.",
          es: "Estimular la sensibilidad táctil; experimentar con la mezcla de colores; reconocer tradiciones culturales."
        },
        steps: {
          en: [
            "Prepare a sensory space with foam, edible pigments, and painting tools.",
            "Invite children to explore textures and colors. Ask: What does it feel like to touch the carnival foam? How does the color change when we mix it?",
            "Recreate the tradition of painting oneself black and white using handkerchiefs and sponges.",
            "Sort black and white LEGO bricks to make patterns and mosaics. Ask: What emotions do the colors black and white express?",
            "Display the patterns and talk about the feelings connected to these colors."
          ],
          es: [
            "Prepara un espacio sensorial con espumas, pigmentos comestibles y herramientas de pintura.",
            "Invita a los niños a explorar texturas y colores. Pregunta: ¿Qué se siente al tocar las espumas del carnaval? ¿Cómo cambia el color cuando lo mezclamos?",
            "Recrea la tradición de pintarse de negro y blanco usando pañuelos y esponjas.",
            "Clasifica bloques de LEGO negros y blancos para crear patrones y mosaicos. Pregunta: ¿Qué emociones expresan los colores negro y blanco?",
            "Exhibe los patrones y conversa sobre los sentimientos relacionados con estos colores."
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: inquiry through sensory materials and cultural meaning.",
            "Waldorf: sensory-rich experience through foam play and color mixing.",
            "Play-Based Learning: joyful exploration of texture and creation of patterns.",
            "Montessori: sequenced steps for sorting and building mosaics with LEGO bricks."
          ],
          es: [
            "Reggio Emilia: indagación a través de materiales sensoriales y significado cultural.",
            "Waldorf: experiencia rica en sensaciones mediante el juego con espuma y la mezcla de colores.",
            "Aprendizaje Basado en el Juego: exploración alegre de texturas y creación de patrones.",
            "Montessori: pasos secuenciados para clasificar y crear mosaicos con bloques de LEGO."
          ]
        }
      },
      {
        title: { en: "Serpents and Mythical Beings of the Riosucio Carnival", es: "Serpientes y seres míticos del Carnaval de Riosucio" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Use pictures to tell the story to the youngest children. Using large materials from the environment, they design a protective charm or creature, or the group can make one together.",
          es: "A través de imágenes se puede contar la historia a los más pequeños y, con materiales del entorno que sean grandes, diseñan un amuleto o criatura protectora, aunque también se puede hacer una para todo el grupo."
        },
        resources: {
          en: ["Clay", "River stones", "Small twigs", "Natural pigments", "Illustrated books about Colombian myths"],
          es: ["Arcilla", "Piedras de río", "Ramitas", "Pigmentos naturales", "Libros ilustrados sobre mitos colombianos"]
        },
        goals: {
          en: "Encourage symbolic creativity; build stories and narratives; connect culture and nature.",
          es: "Fomentar la creatividad simbólica; construir relatos e historias; conectar cultura y naturaleza."
        },
        steps: {
          en: [
            "Share the story of the Carnival of the Devil and its mythical beings.",
            "Ask: Why do some communities use mythical characters in their celebrations?",
            "Provide clay, stones, seeds, and paint so children can design a charm or protective creature.",
            "Invite children to build mythical creatures from cardboard and craft materials, adding wings, tails, or horns. Ask: What shape or colors would the protector you invent have?",
            "Share the creations and explain which materials helped bring them to life."
          ],
          es: [
            "Comparte la historia del Carnaval del Diablo y de los seres míticos.",
            "Pregunta: ¿Por qué algunas comunidades usan personajes míticos en sus fiestas?",
            "Proporciona arcilla, piedras, semillas y pintura para que los niños diseñen un amuleto o una criatura protectora.",
            "Invita a los niños a construir criaturas míticas con cartón y materiales de manualidades, agregando alas, colas o cuernos. Pregunta: ¿Qué forma o colores tendría el protector que inventas?",
            "Comparte las creaciones y explica qué materiales ayudaron a darles vida."
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: emergent inquiry through narrative and cultural symbolism.",
            "Constructionism: practical creation of charms and mythical creatures using clay and other building materials.",
            "Play-Based Learning: joyful invention of protective beings.",
            "Individual Expression: art and design as languages of learning.",
            "Nature-Based Alternative: using collected elements to build characters."
          ],
          es: [
            "Reggio Emilia: indagación emergente a través de la narración y el simbolismo cultural.",
            "Construccionismo: creación práctica de amuletos y criaturas míticas con arcilla y otros materiales de construcción.",
            "Aprendizaje Basado en el Juego: participación alegre en la invención de seres protectores.",
            "Expresión Individual: el arte y el diseño como lenguajes del aprendizaje.",
            "Alternativa Basada en la Naturaleza: uso de elementos recolectados para construir personajes."
          ]
        }
      },
      {
        title: { en: "Music Lab of the Atlántico Carnival", es: "Laboratorio musical del Carnaval del Atlántico" },
        ages: { en: "3–5 years", es: "3–5 años" },
        younger: {
          en: "Build sound elements with families or the teacher's help that let children explore Caribbean rhythms.",
          es: "Construir con las familias o con ayuda de la docente elementos sonoros que les permitan explorar los ritmos caribeños."
        },
        resources: {
          en: ["Small drums and maracas", "Cardboard tubes and seeds", "Cumbia music"],
          es: ["Tamborcitos y maracas", "Tubos de cartón y semillas", "Música de cumbia"]
        },
        goals: {
          en: "Develop rhythm and coordination; express emotions through sound; build group cooperation.",
          es: "Desarrollar ritmo y coordinación; expresar emociones por medio del sonido; trabajar la cooperación grupal."
        },
        steps: {
          en: [
            "Introduce Caribbean rhythms and show instruments (drums, maracas, sound tubes).",
            "Ask: What sounds remind you of the carnival? How does your body feel when the drum sounds?",
            "Let children experiment with instruments and create simple rhythms.",
            "Form small groups to compose a carnival parade piece. Ask: How can we make music that invites people to dance?",
            "Have children play together and reflect on the experience."
          ],
          es: [
            "Introduce ritmos caribeños y muestra instrumentos (tambores, maracas, tubos sonoros).",
            "Pregunta: ¿Qué sonidos te recuerdan al carnaval? ¿Cómo se siente tu cuerpo cuando suena el tambor?",
            "Deja que los niños experimenten con instrumentos y creen ritmos simples.",
            "Forma pequeños grupos para componer una comparsa musical. Pregunta: ¿Cómo podemos crear música que invite a bailar?",
            "Haz que los niños toquen juntos y reflexionen sobre la experiencia."
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: inquiry through sound and rhythm; the environment as third teacher with instruments.",
            "Play-Based Learning: joyful engagement in composing and performing carnival music.",
            "Constructionism: hands-on creation of sound tubes and percussion instruments.",
            "Individual Expression: music and movement as languages of learning."
          ],
          es: [
            "Reggio Emilia: indagación a través del sonido y el ritmo; el ambiente como tercer maestro con instrumentos.",
            "Aprendizaje Basado en el Juego: participación alegre en la composición y ejecución de música de carnaval.",
            "Construccionismo: creación práctica de tubos sonoros e instrumentos de percusión.",
            "Expresión Individual: la música y el movimiento como lenguajes del aprendizaje."
          ]
        }
      },
      {
        title: { en: "Traveling Murals: Colors of the Wayuu and Vaupés Carnivals", es: "Murales itinerantes: colores del Carnaval wayuu y del Vaupés" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Children can watch videos or look at images of this culture, then imitate the face paintings freely using face paint.",
          es: "Pueden observar videos o imágenes de esta cultura, y con pintacaritas permitirles que ellos mismos imiten las pinturas faciales libremente."
        },
        resources: {
          en: ["Watercolors or face paint, natural dyes", "Threads", "Stamps", "Fabrics", "Large cardboard"],
          es: ["Acuarelas, pintura para la cara, tintes naturales", "Hilos", "Sellos", "Telas", "Cartón grande"]
        },
        goals: {
          en: "Strengthen collaboration; recognize indigenous diversity; explore patterns and geometry.",
          es: "Fortalecer la colaboración; reconocer la diversidad indígena; explorar patrones y geometrías."
        },
        steps: {
          en: [
            "Select images and objects from the region (Wayuu weavings, face paintings, Amazonian symbols). Ask families to share items if possible.",
            "Display the collected objects and ask: What colors do indigenous peoples use to celebrate? What do the figures or patterns mean?",
            "Provide ribbons, natural paints, threads, and stamps for creating the mural.",
            "Work as a team to design and assemble the mural. Ask: How can we work together to create a mural?",
            "Display the mural and talk about its meaning."
          ],
          es: [
            "Selecciona imágenes y objetos de la región (tejidos wayuu, pinturas faciales y símbolos amazónicos). Pide a las familias que compartan, si es posible.",
            "Exhibe los objetos recolectados y pregunta: ¿Qué colores usan los pueblos indígenas para celebrar? ¿Qué significan las figuras o patrones?",
            "Proporciona cintas, pinturas naturales, hilos y sellos para la creación del mural.",
            "Trabaja en equipo para diseñar y ensamblar el mural. Pregunta: ¿Cómo podemos trabajar juntos para crear un mural?",
            "Exhibe el mural y conversa sobre su significado."
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: collaborative project-based inquiry; the environment as third teacher.",
            "Montessori: familiarity with cultural patterns and symbols.",
            "Nature-Based: uses natural materials (threads, paints, leaves) to connect art and ecology.",
            "Play-Based Learning: joyful participation in creating murals as a team.",
            "Individual Expression: art as a language of learning; children choose colors and designs.",
            "Cultural identity: visibility of Colombian roots."
          ],
          es: [
            "Reggio Emilia: indagación colaborativa basada en proyectos; el ambiente como tercer maestro.",
            "Montessori: familiarización con patrones y símbolos culturales.",
            "Basado en la Naturaleza: uso de materiales naturales (hilos, pinturas, hojas) para conectar arte y ecología.",
            "Aprendizaje Basado en el Juego: participación alegre en la creación de murales en equipo.",
            "Expresión Individual: el arte como lenguaje del aprendizaje; los niños eligen colores y diseños.",
            "Identidad cultural: visibilidad de las raíces colombianas."
          ]
        }
      },
      {
        title: { en: "Carnival Designers: Dressing Up for the Parade", es: "Desfile creativo: diseñadores del carnaval del jardín" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Children explore soft fabrics, ribbons, and large decorations while dressing simple mannequins or dolls. The adult helps place a cape, scarf, or simple accessory over their clothes. Then they take part in a small parade in the classroom or garden, walking, dancing, and looking at themselves in a mirror.",
          es: "Los niños exploran diferentes telas, cintas suaves y adornos grandes mientras juegan a vestir maniquíes sencillos o muñecos. El adulto les ayuda a colocar una capa, pañuelo o accesorio simple sobre la ropa, como una cinta de colores o un chaleco liviano. Después de vestirse con estos elementos, participan en un pequeño desfile dentro del aula o del jardín, caminando, bailando y observándose en un espejo para reconocer cómo cambió su apariencia."
        },
        resources: {
          en: ["Fabrics and scraps", "Ribbons", "Glue", "Small mannequins", "Mirrors"],
          es: ["Telas y retazos", "Cintas", "Pegamento", "Maniquíes pequeños", "Espejos"]
        },
        goals: {
          en: "Develop aesthetic expression; plan the steps of an event; foster emotional security and identity.",
          es: "Desarrollar la expresión estética; trabajar en la planificación de pasos para un evento; fomentar la seguridad emocional e identidad."
        },
        steps: {
          en: [
            "Select and show images of carnival costumes and accessories.",
            "Ask: What makes a costume colorful and joyful? What would you like your outfit to say about you?",
            "Provide scraps, ribbons, fabrics, and natural elements for designing costumes.",
            "Organize a mini fashion show and a walk through the garden. Ask: What do we need to organize a parade?",
            "Reflect on the celebration and share the favorite parts."
          ],
          es: [
            "Selecciona y muestra imágenes de disfraces y accesorios de carnaval.",
            "Pregunta: ¿Qué hace que un disfraz sea colorido y alegre? ¿Qué te gustaría que tu traje dijera sobre ti?",
            "Proporciona retazos, cintas, telas y elementos naturales para el diseño de disfraces.",
            "Organiza un mini desfile de moda y un recorrido por el jardín. Pregunta: ¿Qué necesitamos para organizar un desfile?",
            "Reflexiona sobre la celebración y comparte las partes favoritas."
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: emergent inquiry through costume design and parade organization.",
            "Waldorf: rhythm and imaginative play through festive rituals and movement.",
            "Play-Based Learning: joyful engagement in dressing up and role play.",
            "Individual Expression: costume design as a language of identity and creativity.",
            "Making Learning Visible: document the parade and costumes with photos and videos.",
            "Bilingualism (possible extension): key words in English (mask, colors, dance)."
          ],
          es: [
            "Reggio Emilia: indagación emergente a través del diseño de disfraces y la organización del desfile.",
            "Waldorf: ritmo y juego imaginativo mediante rituales festivos y movimiento.",
            "Aprendizaje Basado en el Juego: participación alegre al disfrazarse y jugar roles.",
            "Expresión Individual: el diseño de disfraces como lenguaje de identidad y creatividad.",
            "Hacer Visible el Aprendizaje: documentar el desfile y los disfraces con fotos y videos.",
            "Posible extensión bilingüe: palabras clave en inglés (mask, colors, dance)."
          ]
        }
      }
    ]
  },

  /* ==========================================================
     3. MUSIC AND DANCE OF MY CULTURE / MÚSICA Y DANZA DE MI CULTURA
     ========================================================== */
  {
    id: "music-and-dance-of-my-culture",
    area: "communities",
    name: { en: "Music and Dance of My Culture", es: "Música y danza de mi cultura" },
    description: {
      en: "This project invites children to explore the music and traditional dances of diverse regions of Colombia and of their own families. Through sensory experiences, movement, instrument exploration, cultural storytelling, and artistic creation, children develop identity, cultural awareness, and bodily expression. The classroom becomes a space of sound research and free movement, where art, the body, and emotions come into dialogue.",
      es: "Este proyecto invita a los niños y niñas a explorar la música y las danzas tradicionales de diversas regiones de Colombia y de sus propias familias. A través de experiencias sensoriales, movimiento, exploración de instrumentos, narración cultural y creación artística, los niños desarrollan identidad, conciencia cultural y expresiones corporales. El aula se convierte en un espacio de investigación sonora y movimiento libre, donde el arte, el cuerpo y las emociones dialogan."
    },
    drivingQuestions: {
      en: [
        "How does music express who we are and where we come from?",
        "What sounds and rhythms are part of our culture?",
        "How does our body feel when we listen to different kinds of music?",
        "What stories do traditional dances tell?",
        "How can we create our own music and dance inspired by our community?"
      ],
      es: [
        "¿Cómo expresa la música quiénes somos y de dónde venimos?",
        "¿Qué sonidos y ritmos hacen parte de nuestra cultura?",
        "¿Cómo se siente nuestro cuerpo cuando escuchamos diferentes tipos de música?",
        "¿Qué historias cuentan las danzas tradicionales?",
        "¿Cómo podemos crear nuestra propia música y danza inspiradas en nuestra comunidad?"
      ]
    },
    activities: [
      {
        title: { en: "Colombian Rhythms Lab", es: "Laboratorio de ritmos colombianos" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Explore soft instruments (maracas, scarves that make sound), simple movements to music, and pauses to recognize sounds.",
          es: "Explorar instrumentos suaves (maracas, pañuelos sonoros), movimientos simples al ritmo de música suave y pausas para reconocer sonidos."
        },
        resources: {
          en: ["Small drums, maracas, guasás", "Sound tubes", "Seeds", "Natural objects"],
          es: ["Tamborcitos, maracas, guasás", "Tubos sonoros", "Semillas", "Objetos naturales"]
        },
        goals: {
          en: "Identify rhythms and timbres; develop coordination and active listening; develop body expression.",
          es: "Identificar ritmos y timbres; trabajar la coordinación y la escucha activa; desarrollar la expresión corporal."
        },
        steps: {
          en: [
            "Introduce Colombian rhythms (cumbia, bambuco, currulao, joropo) and show the instruments.",
            "Ask: Which instrument sounds louder or softer?",
            "Let children experiment with instruments or ones made from natural materials.",
            "Create simple rhythms and practice playing together. Ask: How can we play following the same beat?",
            "Form a group sequence of sounds and share: Which rhythm makes your body want to move?"
          ],
          es: [
            "Presenta ritmos colombianos (cumbia, bambuco, currulao, joropo) y muestra los instrumentos.",
            "Pregunta: ¿Qué instrumento suena más fuerte o más suave?",
            "Deja que los niños experimenten con instrumentos o con los hechos con materiales naturales.",
            "Crea ritmos simples y practica tocar juntos. Pregunta: ¿Cómo podemos tocar siguiendo el mismo pulso?",
            "Forma una secuencia sonora grupal y comparte: ¿Qué ritmo hace que tu cuerpo quiera moverse?"
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: emergent inquiry through sound exploration; the environment as third teacher with instruments and musical provocations.",
            "Play-Based Learning: joyful experimentation with rhythms and collaborative sequences.",
            "Constructionism: hands-on creation of rhythmic patterns and collaborative compositions.",
            "Individual Expression: music and movement as languages of learning."
          ],
          es: [
            "Reggio Emilia: indagación emergente a través de la exploración sonora; el ambiente como tercer maestro con instrumentos y provocaciones musicales.",
            "Aprendizaje Basado en el Juego: experimentación alegre con ritmos y creación de secuencias grupales.",
            "Construccionismo: creación práctica de patrones sonoros y composiciones colaborativas.",
            "Expresión Individual: la música y el movimiento como lenguajes del aprendizaje."
          ]
        }
      },
      {
        title: { en: "Dances of the Territory: Movements That Speak", es: "Danzas del territorio: movimientos que hablan" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Simple movements with scarves or fabric, following basic steps led by the adult, and body imitation games.",
          es: "Movimientos simples con pañuelos o telas, realizando pasos básicos siguiendo al adulto, juegos de imitación corporal."
        },
        resources: {
          en: ["Scarves and ribbons", "Open space", "Traditional music from different regions"],
          es: ["Pañuelos, cintas", "Espacio libre", "Música tradicional de distintas regiones"]
        },
        goals: {
          en: "Express emotions through movement; recognize cultural characteristics; strengthen gross motor skills.",
          es: "Expresar emociones mediante el movimiento; reconocer características culturales; fortalecer la motricidad gruesa."
        },
        steps: {
          en: [
            "Show short videos of traditional dances (mapalé, bambuco, joropo).",
            "Ask: What movement does this music remind you of?",
            "Invite children to imitate basic movements.",
            "Encourage them to transform these movements into their own dance. Ask: Which parts of the body can you move to the rhythm?",
            "Reflect: What emotion does this dance convey to you?"
          ],
          es: [
            "Muestra videos cortos de danzas tradicionales (mapalé, bambuco, joropo).",
            "Pregunta: ¿Qué movimiento te recuerda esta música?",
            "Invita a los niños a imitar movimientos básicos.",
            "Anímalos a transformar estos movimientos en su propia danza. Pregunta: ¿Qué partes del cuerpo puedes mover según el ritmo?",
            "Reflexiona: ¿Qué emoción te transmite esta danza?"
          ]
        },
        pedagogy: {
          en: [
            "Waldorf: rhythm and imaginative play through movements of traditional dance.",
            "Reggio Emilia: inquiry-based exploration of cultural dances; the environment as third teacher with videos and accessories.",
            "Play-Based Learning: joyful engagement in imitating movements and transforming them into personal dances.",
            "Individual Expression: movement as a language of learning; children express emotions through dance.",
            "Socioemotional: identifying bodily sensations."
          ],
          es: [
            "Waldorf: ritmo y juego imaginativo mediante movimientos de danza tradicional.",
            "Reggio Emilia: exploración basada en la indagación de danzas culturales; el ambiente como tercer maestro con videos y accesorios.",
            "Aprendizaje Basado en el Juego: participación alegre al imitar movimientos y transformarlos en danzas personales.",
            "Expresión Individual: el movimiento como lenguaje del aprendizaje; los niños expresan emociones a través de la danza.",
            "Socioemocional: identificación de sensaciones corporales."
          ]
        }
      },
      {
        title: { en: "Building Natural Instruments", es: "Construyendo instrumentos naturales" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Shake sensory sound bottles filled with large seeds, and play at listening to loud and soft sounds.",
          es: "Agitar botellas sensoriales sonoras con semillas grandes; jugar a escuchar sonidos fuertes y suaves."
        },
        resources: {
          en: ["Seeds", "Cardboard tubes and fabrics", "Ribbons", "Small branches", "Containers"],
          es: ["Semillas", "Tubos de cartón, telas", "Cintas", "Ramas pequeñas", "Recipientes"]
        },
        goals: {
          en: "Create meaningful artifacts; explore cause and effect; promote natural and cultural awareness.",
          es: "Crear artefactos significativos; explorar causa y efecto; promover la conciencia natural y cultural."
        },
        steps: {
          en: [
            "Show examples of Afro and Indigenous instruments (maracas, drums, guasás).",
            "Ask: What materials in the environment can make sound?",
            "Provide seeds, tubes, and leaves so children can create their own instruments.",
            "Experiment with sounds: shake faster or slower. Ask: How does the sound change when we shake faster or slower?",
            "Share and play together: What music would you like to make with your instrument?"
          ],
          es: [
            "Muestra ejemplos de instrumentos afrocolombianos e indígenas (maracas, tambores, guasás).",
            "Pregunta: ¿Qué materiales del entorno producen sonido?",
            "Proporciona semillas, tubos y hojas para que los niños creen sus propios instrumentos.",
            "Experimenta con sonidos: agita más rápido o más lento. Pregunta: ¿Cómo cambia el sonido cuando agitamos más rápido o más despacio?",
            "Comparte y toquen juntos: ¿Qué música te gustaría hacer con tu instrumento?"
          ]
        },
        pedagogy: {
          en: [
            "Constructionism: practical creation of instruments using seeds, tubes, and leaves.",
            "Reggio Emilia: emergent inquiry through producing sounds with natural materials.",
            "Nature-Based Learning: connects music with ecological awareness and cultural traditions.",
            "Play-Based Learning: joyful experimentation with sounds and rhythms.",
            "Individual Expression: instrument design as a language of creativity.",
            "The Environment as Third Teacher: experimentation stations."
          ],
          es: [
            "Construccionismo: creación práctica de instrumentos usando semillas, tubos y hojas.",
            "Reggio Emilia: indagación emergente a través de la producción de sonidos con materiales naturales.",
            "Aprendizaje Basado en la Naturaleza: conecta la música con la conciencia ecológica y las tradiciones culturales.",
            "Aprendizaje Basado en el Juego: participación alegre en la experimentación con sonidos y ritmos.",
            "Expresión Individual: el diseño de instrumentos como lenguaje de creatividad.",
            "El Ambiente como Tercer Maestro: estaciones de experimentación."
          ]
        }
      },
      {
        title: { en: "Musical Stories of My Culture", es: "Historias sonoras de mi cultura" },
        ages: { en: "3–5 years", es: "3–5 años" },
        younger: {
          en: "Sounds are played at key moments of the story: the drum when the giant walks, soft sounds when it rains.",
          es: "Reproducción de sonidos en momentos claves del cuento: “el tambor cuando camina el gigante”, “suave cuando llueve”."
        },
        resources: {
          en: ["Stories", "Drums and maracas", "Fabrics", "Warm lights", "LEGO DUPLO"],
          es: ["Narraciones", "Tambores y maracas", "Telas", "Luces cálidas", "LEGO DUPLO"]
        },
        goals: {
          en: "Connect music with narrative; develop emotional and creative expression; encourage collaborative work.",
          es: "Relacionar música con narrativa; desarrollar la expresión emocional y creativa; fomentar el trabajo colaborativo."
        },
        steps: {
          en: [
            "Select a story and have children listen to it with traditional music in the background.",
            "Ask: Which part of the story sounds loud or soft?",
            "Invite children to retell the story using instruments, movements, and facial expressions.",
            "Ask children to build simple scenes with construction materials (houses, rivers, mountains). Ask: Which movement best represents a character?",
            "Reflect: How does the emotion of the story sound?"
          ],
          es: [
            "Selecciona y haz que los niños escuchen una historia acompañada de música tradicional.",
            "Pregunta: ¿Qué parte de la historia suena fuerte o suave?",
            "Invita a los niños a recrear la historia usando instrumentos, movimientos y expresiones corporales.",
            "Pide a los niños construir escenarios simples con materiales de construcción (casas, ríos, montañas). Pregunta: ¿Qué movimiento representa mejor a un personaje?",
            "Reflexiona: ¿Cómo suena la emoción de la historia?"
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: inquiry through narrative and sound; the environment as third teacher with music and accessories.",
            "Play-Based Learning: joyful engagement in dramatizing stories with instruments and movement.",
            "Constructionism: practical creation of story settings using natural materials.",
            "Individual Expression: multiple languages of learning: music, movement, and narration."
          ],
          es: [
            "Reggio Emilia: indagación a través de la narrativa y el sonido; el ambiente como tercer maestro con música y accesorios.",
            "Aprendizaje Basado en el Juego: participación alegre al dramatizar historias con instrumentos y movimiento.",
            "Construccionismo: creación práctica de escenarios para historias usando materiales naturales.",
            "Expresión Individual: múltiples lenguajes del aprendizaje: música, movimiento y narración."
          ]
        }
      },
      {
        title: { en: "Musical Costumes: Colors That Sound", es: "Vestuario musical: colores que suenan" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Simple accessories such as wrist ribbons or thick crowns, exploring color before using it.",
          es: "Accesorios simples: cintas para muñeca, coronas gruesas; explorar el color antes de usarlo."
        },
        resources: {
          en: ["Fabric scraps and ribbons", "Feathers", "Cardboard", "Glue", "Mirrors"],
          es: ["Retazos, cintas", "Plumas", "Cartón", "Pegamento", "Espejos"]
        },
        goals: {
          en: "Create aesthetic elements; explore cultural identity; develop associations between color and rhythm.",
          es: "Crear elementos estéticos; explorar la identidad cultural; desarrollar asociaciones entre color y ritmo."
        },
        steps: {
          en: [
            "Select and prepare an exhibition of traditional costumes and accessories (scarves, crowns, belts).",
            "Ask: Which accessories are used in traditional dances?",
            "Provide fabrics, ribbons, and natural elements so children can create their own accessory.",
            "Link colors to rhythms. Ask: Which color best represents fast music?",
            "Share and explain: What do you want your accessory to say about your culture?"
          ],
          es: [
            "Selecciona y prepara una exhibición de disfraces y accesorios tradicionales (pañuelos, coronas, cinturones).",
            "Pregunta: ¿Qué accesorios se usan en las danzas tradicionales?",
            "Proporciona telas, cintas y elementos naturales para que los niños creen su propio accesorio.",
            "Vincula colores a ritmos: ¿Qué color representa mejor la música rápida?",
            "Comparte y explica: ¿Qué quieres que tu accesorio diga sobre tu cultura?"
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: emergent inquiry through designing costumes linked to rhythm and emotion.",
            "Waldorf: rhythm and imaginative play through costumes and movement.",
            "Play-Based Learning: joyful creation of accessories and their connection to music.",
            "Individual Expression: art and costume design as languages of identity.",
            "Making Learning Visible: exhibit costumes and explain their cultural meaning."
          ],
          es: [
            "Reggio Emilia: indagación emergente a través del diseño de disfraces vinculados al ritmo y la emoción.",
            "Waldorf: ritmo y juego imaginativo mediante disfraces y movimiento.",
            "Aprendizaje Basado en el Juego: participación alegre en la creación de accesorios y su conexión con la música.",
            "Expresión Individual: el arte y el diseño de disfraces como lenguajes de identidad.",
            "Hacer Visible el Aprendizaje: exhibir disfraces y explicar su significado cultural."
          ]
        }
      },
      {
        title: { en: "The Great Cultural Round of the Kindergarten", es: "La gran ronda cultural del jardín infantil" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Simple rounds with short steps: walking, turning, waving scarves, and moving slowly or quickly.",
          es: "Rondas simples con pasos cortos: caminar, girar, agitar pañuelos, moverse lento/rápido."
        },
        resources: {
          en: ["Scarves", "Instruments from earlier activities", "Varied music", "Open outdoor space"],
          es: ["Pañuelos", "Instrumentos", "Música variada", "Espacio al aire libre"]
        },
        goals: {
          en: "Encourage collaborative work; integrate earlier learning; develop creative body expression.",
          es: "Fomentar el trabajo colaborativo; integrar los aprendizajes previos; desarrollar la expresión corporal creativa."
        },
        steps: {
          en: [
            "Gather the instruments, costumes, and accessories created in earlier activities.",
            "Ask: How can we combine different rhythms in the same round?",
            "Invite children to mix movements and rhythms in a large circle.",
            "Encourage each child to contribute their own movement or rhythm. Ask: What movement do you want to bring to the group?",
            "Reflect together: How does your body feel when we turn together?"
          ],
          es: [
            "Reúne instrumentos, disfraces y accesorios creados en actividades anteriores.",
            "Pregunta: ¿Cómo podemos unir diferentes ritmos en la misma ronda?",
            "Invita a los niños a mezclar movimientos y ritmos en un gran círculo.",
            "Anima a cada niño a aportar su propio movimiento o ritmo. Pregunta: ¿Qué movimiento quieres traer al grupo?",
            "Reflexionen juntos: ¿Cómo se siente tu cuerpo cuando giramos juntos?"
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: collaborative project-based inquiry; the environment as third teacher with music and accessories.",
            "Waldorf: rhythm and sensory-rich experience through collective movement.",
            "Play-Based Learning: joyful participation in mixing rhythms and movements in a group circle.",
            "Individual Expression: movement and choice of rhythm as languages of learning.",
            "Complementary Curriculum: responsive scaffolding."
          ],
          es: [
            "Reggio Emilia: indagación colaborativa basada en proyectos; el ambiente como tercer maestro con música y accesorios.",
            "Waldorf: ritmo y experiencia sensorial rica mediante movimiento colectivo.",
            "Aprendizaje Basado en el Juego: participación alegre al mezclar ritmos y movimientos en un círculo grupal.",
            "Expresión Individual: el movimiento y la elección de ritmo como lenguajes del aprendizaje.",
            "Currículo Complementario: andamiaje receptivo."
          ]
        }
      }
    ]
  }

);
