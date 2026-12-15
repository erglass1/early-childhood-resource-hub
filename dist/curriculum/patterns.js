// patterns.js
// Patterns, Phenomena, How Things Work (Patrones, fenómenos, cómo funcionan las cosas)
// Project: Exploring Energy (Explorando la energía)
// Load AFTER extra-projects.js, our-senses.js, rhythms.js, and caring.js. Uses push so it never overwrites other files.

window.EXTRA_PROJECTS = window.EXTRA_PROJECTS || [];
window.EXTRA_PROJECTS.push(

  /* ==========================================================
     1. EXPLORING ENERGY / EXPLORANDO LA ENERGÍA
     ========================================================== */
  {
    id: "exploring-energy",
    area: "patterns",
    name: { en: "Exploring Energy", es: "Explorando la energía" },
    description: {
      en: "Learn how energy creates light and movement through simple experiments with electricity and other sources of power. Can we generate our own power?",
      es: "Aprende cómo la energía crea luz y movimiento mediante experimentos sencillos con electricidad y otras fuentes de energía. ¿Podemos generar nuestra propia energía?"
    },
    drivingQuestions: {
      en: [
        "What is energy?",
        "What is electricity?",
        "How is electricity created (transferred)?",
        "How does energy create light?",
        "Can we generate power? How?",
        "Can energy be stored?"
      ],
      es: [
        "¿Qué es la energía?",
        "¿Qué es la electricidad?",
        "¿Cómo se genera (transfiere) la electricidad?",
        "¿Cómo crea la energía la luz?",
        "¿Podemos generar energía? ¿Cómo?",
        "¿Se puede almacenar la energía?"
      ]
    },
    activities: [
      {
        title: { en: "Solar Panels and Lights", es: "Paneles solares y luces" },
        ages: { en: "3–5 years", es: "3–5 años" },
        younger: {
          en: "Focus on simple cause and effect: sun equals light on, shadow equals light off. Use simple words like on, off, bright, and dark.",
          es: "Concéntrate en la causa y el efecto sencillos: con sol, la luz se enciende; con sombra, la luz se apaga. Usa un lenguaje sencillo como encendido, apagado, brillante y oscuro."
        },
        resources: {
          en: ["Small, child-safe solar panels (no exposed wires)", "LED lights or solar-powered toys", "Access to sunny spaces"],
          es: ["Paneles solares pequeños y seguros para niños (sin cables expuestos)", "Luces LED o juguetes solares", "Acceso a espacios soleados"]
        },
        goals: {
          en: "Recognize the sun as a source of energy; observe cause and effect; develop curiosity through hands-on play.",
          es: "Reconocer el sol como fuente de energía; observar causa y efecto; desarrollar la curiosidad a través del juego práctico."
        },
        steps: {
          en: [
            "Talk about the sun as a source of energy. What do children already know? Is it bright, warm, far away, etc.?",
            "Demonstrate that small solar panels can use sunlight to power LED lights or toys.",
            "Move the panels between sunlight and shade to observe the changes. Have children try placing them in different spots (in their hands, inside a box, under a table).",
            "Discuss: “What happens when the sun shines?” “What happens when it’s cloudy?” If possible, connect to solar panels seen on buildings, streetlights, or other places in Medellín."
          ],
          es: [
            "Habla del sol como fuente de energía. ¿Qué saben ya los niños? ¿Es brillante, cálido, lejano, etc.?",
            "Demuestra que los paneles solares pequeños pueden usar la luz solar para alimentar luces LED o juguetes.",
            "Alterna los paneles entre la luz del sol y la sombra para observar los cambios. Pide a los niños que intenten colocarlos en diferentes lugares (en sus manos, dentro de una caja, debajo de una mesa).",
            "Conversen: “¿Qué pasa cuando brilla el sol?” “¿Qué pasa cuando está nublado?” Si es posible, conecten con paneles solares que se ven en edificios, faroles u otros lugares de Medellín."
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: emergent inquiry through real-world provocations; the environment as third teacher, with sunlight and panels as learning tools.",
            "Montessori: structured independence in experimenting with light and shade; sequenced steps for observation.",
            "Constructionism: hands-on learning by testing solar panels in different conditions.",
            "Play-Based Learning: joyful engagement in predicting and observing changes.",
            "Complementary Curriculum: explicit presentation of solar energy concepts with responsive scaffolding."
          ],
          es: [
            "Reggio Emilia: indagación emergente a través de provocaciones del mundo real; el ambiente como tercer maestro, con el sol y los paneles como herramientas de aprendizaje.",
            "Montessori: independencia estructurada al experimentar con la luz y la sombra; pasos secuenciados para la observación.",
            "Construccionismo: aprendizaje práctico al probar paneles solares en diferentes condiciones.",
            "Aprendizaje Basado en el Juego: participación alegre al predecir y observar cambios.",
            "Currículo Complementario: presentación explícita de conceptos de energía solar con andamiaje receptivo."
          ]
        }
      },
      {
        title: { en: "Drawing Circuits", es: "Circuitos de dibujo" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Instead of making or drawing circuits that work, children make lines with crayons or markers. Then they recreate the lines with adult help, turning lights on and off together. A Makey Makey can let children complete circuits by holding hands.",
          es: "En lugar de que los niños hagan o dibujen circuitos que funcionen, hacen líneas con crayones o rotuladores y luego las recrean con ayuda de un adulto, encendiendo y apagando las luces juntos. Un Makey Makey puede permitir que los niños completen circuitos tomándose de las manos."
        },
        resources: {
          en: ["Paper, pencils, and crayons or markers", "Batteries", "LEDs", "Copper tape", "Makey Makey (optional)"],
          es: ["Papel, lápices y crayones o rotuladores", "Baterías", "LEDs", "Cinta de cobre", "Makey Makey (opcional)"]
        },
        goals: {
          en: "Introduce basic electricity concepts; develop problem-solving skills; build early STEM vocabulary (circuit, connection, etc.).",
          es: "Introducir conceptos básicos de electricidad; desarrollar habilidades para resolver problemas; construir vocabulario STEM temprano (circuito, conexión, etc.)."
        },
        steps: {
          en: [
            "Show simple images of linear circuits (battery, connection, light).",
            "Have children draw their own circuits using graphite pencils.",
            "With adult help, build simple circuits using batteries, copper tape, and lights.",
            "Discuss: “What makes the light turn on?” “What moves through the connection?”"
          ],
          es: [
            "Muestra imágenes sencillas de circuitos lineales (batería, conexión, luz).",
            "Pide a los niños que dibujen sus propios circuitos con lápices de grafito.",
            "Con ayuda de un adulto, construye circuitos sencillos usando baterías, cinta de cobre y luces.",
            "Conversen: “¿Qué hace que se encienda la luz?” “¿Qué se mueve a través de la conexión?”"
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: inquiry-based exploration of electricity; the environment as third teacher with circuit materials.",
            "Montessori: sequenced steps for creating circuits; practical life skills in handling materials.",
            "Constructionism: hands-on learning through building and testing circuits.",
            "Play-Based Learning: joyful engagement in drawing and experimenting with lights.",
            "Making Learning Visible: display circuit drawings and working models.",
            "Complementary Curriculum: extends STEM learning beyond typical early childhood content."
          ],
          es: [
            "Reggio Emilia: exploración basada en la indagación sobre la electricidad; el ambiente como tercer maestro con materiales de circuitos.",
            "Montessori: pasos secuenciados para crear circuitos; habilidades prácticas de vida en el manejo de materiales.",
            "Construccionismo: aprendizaje práctico mediante la construcción y la prueba de circuitos.",
            "Aprendizaje Basado en el Juego: participación alegre al dibujar y experimentar con luces.",
            "Hacer Visible el Aprendizaje: exhibir dibujos de circuitos y modelos funcionales.",
            "Currículo Complementario: extiende el aprendizaje STEM más allá del contenido típico de la primera infancia."
          ]
        }
      },
      {
        title: { en: "Potential vs. Kinetic Energy", es: "Energía potencial vs. cinética" },
        ages: { en: "3–5 years", es: "3–5 años" },
        younger: {
          en: "Use pop-up toys or soft spring toys, and focus on pushing and releasing. Let children repeat the actions many times.",
          es: "Usa juguetes emergentes (pop-up) o juguetes de resorte suaves, y céntrate en empujar y soltar. Deja que los niños repitan las acciones muchas veces."
        },
        resources: {
          en: ["Springs or pop-up toys", "Small toy cars", "Rubber bands (teachers only)", "Lightweight balls"],
          es: ["Resortes o juguetes emergentes (pop-up)", "Coches pequeños de juguete", "Ligas elásticas (solo para uso de las educadoras)", "Pelotas ligeras"]
        },
        goals: {
          en: "Introduce energy storage through play; build an understanding of cause and effect; encourage prediction and observation; strengthen fine motor coordination.",
          es: "Introducir el almacenamiento de energía a través del juego; construir una comprensión de causa y efecto; fomentar la predicción y la observación; fortalecer la coordinación motora fina."
        },
        steps: {
          en: [
            "Introduce stored energy using springs or rubber bands. Use them to launch small toy cars or balls, or to pull back toy cars.",
            "Compress or stretch, then release, to observe the movement and the change from stored energy into action.",
            "Connect to experiences children may know, such as swings, dropping something from a height, slinkies, or curly hair.",
            "Discuss: “What happens when we pull back or compress more?” “Is it harder or easier?”"
          ],
          es: [
            "Introduce la energía almacenada usando resortes o ligas elásticas. Úsalos para lanzar coches o pelotas pequeños, o para jalar coches hacia atrás.",
            "Comprime o estira y luego suelta, para observar el movimiento y el cambio de energía almacenada en acción.",
            "Conecta con experiencias que los niños pueden conocer, como los columpios, dejar caer algo desde cierta altura, los resortes de juguete o el pelo rizado.",
            "Conversen: “¿Qué pasa cuando jalamos hacia atrás o comprimimos más?” “¿Es más difícil o más fácil?”"
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: emergent inquiry through observation of movement and stored energy.",
            "Montessori: structured independence in compressing and releasing springs or bands.",
            "Constructionism: hands-on experimentation with elastic energy and toy cars.",
            "Play-Based Learning: joyful engagement in racing and predicting outcomes.",
            "Making Learning Visible: document predictions and observations with charts or photos."
          ],
          es: [
            "Reggio Emilia: indagación emergente a través de la observación del movimiento y la energía almacenada.",
            "Montessori: independencia estructurada al comprimir y soltar resortes o ligas.",
            "Construccionismo: experimentación práctica con energía elástica y coches de juguete.",
            "Aprendizaje Basado en el Juego: participación alegre en las carreras y en la predicción de resultados.",
            "Hacer Visible el Aprendizaje: documentar predicciones y observaciones con gráficos o fotos."
          ]
        }
      },
      {
        title: { en: "Blowing Wind Energy", es: "Energía eólica que sopla" },
        ages: { en: "2–5 years", es: "2–5 años" },
        younger: {
          en: "Focus on observation, movement, and joy. Encourage blowing, waving hands, or feeling the wind, and use descriptive words like spin, fast, and slow.",
          es: "Concéntrate en la observación, el movimiento y la alegría. Anima a soplar, agitar las manos o sentir el viento, y usa palabras descriptivas como girar, rápido y lento."
        },
        resources: {
          en: ["Pinwheels or materials to make them", "Fans", "Open space and a windy day"],
          es: ["Molinetes o materiales para fabricarlos", "Ventiladores", "Espacio abierto y un día con viento"]
        },
        goals: {
          en: "Explore wind as energy and how it can transfer into motion; strengthen breathing and coordination.",
          es: "Explorar el viento como energía y cómo puede transformarse en movimiento; fortalecer la respiración y la coordinación."
        },
        steps: {
          en: [
            "Talk about wind energy, especially in open or hilly areas. Explain how wind energy can be turned into motion.",
            "Use pinwheels or small fans. Children can blow on them, or use fans to make them spin. Offer different sizes and shapes.",
            "Show images of wind turbines in Colombia and elsewhere.",
            "Discuss: “What makes the pinwheel move?” “Does the direction matter?”"
          ],
          es: [
            "Habla de la energía eólica, especialmente en zonas abiertas o con colinas. Explica cómo la energía del viento puede convertirse en movimiento.",
            "Usa molinetes o pequeños ventiladores. Los niños pueden soplar sobre ellos o usar ventiladores para hacerlos girar. Ofrece diferentes tamaños y formas.",
            "Muestra imágenes de aerogeneradores en Colombia y en otros lugares.",
            "Conversen: “¿Qué hace que el molinete se mueva?” “¿Importa la dirección?”"
          ]
        },
        pedagogy: {
          en: [
            "Montessori: strengthens control of breath, coordinated movement, and understanding of air as a real force.",
            "Nature-Based: connects wind energy to natural environments and sustainability.",
            "Reggio Emilia: the environment as third teacher; pinwheels and fans provoke inquiry.",
            "Constructionism: hands-on creation and testing of pinwheels.",
            "Play-Based Learning: joyful experimentation with blowing and spinning.",
            "Making Learning Visible: display pinwheel designs and observations."
          ],
          es: [
            "Montessori: fortalece el control de la respiración, el movimiento coordinado y la comprensión del aire como fuerza real.",
            "Basado en la Naturaleza: conecta la energía eólica con los entornos naturales y la sostenibilidad.",
            "Reggio Emilia: el ambiente como tercer maestro; los molinetes y los ventiladores provocan preguntas.",
            "Construccionismo: creación y prueba práctica de molinetes.",
            "Aprendizaje Basado en el Juego: experimentación alegre con soplar y girar.",
            "Hacer Visible el Aprendizaje: exhibir diseños de molinetes y observaciones."
          ]
        }
      },
      {
        title: { en: "3, 2, 1 Takeoff! The Galilean Cannon", es: "¡3, 2, 1 Despegue! El cañón galileano" },
        ages: { en: "2–5 years", es: "2–5 años" },
        younger: {
          en: "Begin with one ball at a time to explore bouncing, and let children drop balls from a low height. Allow stacking only as an adult demonstration. Use words like drop, bounce, up, down, and height.",
          es: "Empieza con una pelota a la vez para explorar el rebote, y deja que los niños dejen caer las pelotas desde una altura baja. Permite apilarlas solo como demostración de una persona adulta. Usa palabras como caer, rebotar, arriba, abajo y altura."
        },
        resources: {
          en: ["Balls of different sizes and weights (rubber ball, tennis ball, soccer ball, basketball, foam ball)", "Open floor space, with a high or no ceiling", "Soft surface or mat for sitting"],
          es: ["Pelotas de diferentes tamaños y pesos (de goma, de tenis, de fútbol, de baloncesto, de espuma)", "Espacio abierto en el suelo, con techo alto o sin techo", "Superficie blanda o esterilla para sentarse"]
        },
        goals: {
          en: "Observe energy transfer through motion; encourage prediction and curiosity.",
          es: "Observar la transferencia de energía a través del movimiento; fomentar la predicción y la curiosidad."
        },
        steps: {
          en: [
            "Introduce the idea that energy can move from one object to another when objects touch. Use the Galilean cannon effect to have children observe a ball launched high into the air.",
            "Stack 2–3 balls of different sizes and weights (for example, a tennis ball on top of a soccer ball or basketball). Hold the stack just above the ground. Before dropping them together, ask children to predict what will happen. Observe what the top ball does.",
            "Do this outside or in a space with a high ceiling, and give children room to watch from a safe spot.",
            "Repeat with different ball combinations to make more observations.",
            "Discuss: “Which ball moves the most?” “Where did the energy go?”"
          ],
          es: [
            "Introduce la idea de que la energía puede pasar de un objeto a otro cuando se tocan. Usa el efecto del cañón galileano para que los niños observen cómo una pelota sale disparada hacia arriba.",
            "Apila 2 o 3 pelotas de diferentes tamaños y pesos (por ejemplo, una pelota de tenis encima de una de fútbol o de baloncesto). Sostén la pila justo encima del suelo. Antes de soltarlas juntas, pide a los niños que predigan lo que pasará. Observa lo que hace la pelota de arriba.",
            "Hazlo al aire libre o en un espacio con techo alto, y deja que los niños observen desde un lugar seguro.",
            "Repite con diferentes combinaciones de pelotas para hacer más observaciones.",
            "Conversen: “¿Qué pelota se mueve más?” “¿A dónde fue la energía?”"
          ]
        },
        pedagogy: {
          en: [
            "Montessori: provides real-world physics experiences with gravity, motion, and energy transfer.",
            "Reggio Emilia: inquiry-based exploration of energy transfer; the environment as third teacher with ball provocations.",
            "Constructionism: hands-on learning through stacking and dropping balls.",
            "Play-Based Learning: joyful engagement in predicting and observing launches.",
            "Complementary Curriculum: explicit presentation with responsive scaffolding during experiments.",
            "Making Learning Visible: document predictions and results with photos or videos."
          ],
          es: [
            "Montessori: ofrece experiencias físicas reales sobre gravedad, movimiento y transferencia de energía.",
            "Reggio Emilia: exploración basada en la indagación sobre la transferencia de energía; el ambiente como tercer maestro con provocaciones con pelotas.",
            "Construccionismo: aprendizaje práctico al apilar y dejar caer pelotas.",
            "Aprendizaje Basado en el Juego: participación alegre al predecir y observar los lanzamientos.",
            "Currículo Complementario: presentación explícita con andamiaje receptivo durante los experimentos.",
            "Hacer Visible el Aprendizaje: documentar predicciones y resultados con fotos o videos."
          ]
        }
      },
      {
        title: { en: "Feeling Heat Energy", es: "Sentir la energía calórica" },
        ages: { en: "3–5 years", es: "3–5 años" },
        younger: {
          en: "Focus on sensory experiences like temperature and texture. Large objects that do not get very hot are best. Useful words: warm, cool, sun, shade.",
          es: "Concéntrate en experiencias sensoriales como la temperatura y la textura. Lo mejor son objetos grandes que no se calienten mucho. Palabras útiles: cálido, fresco, sol, sombra."
        },
        resources: {
          en: ["Safe objects made of different materials (metal, plastic, wood, stone)", "Outdoor sunny and shaded areas", "Tray or mat (optional)"],
          es: ["Objetos seguros hechos de diferentes materiales (metal, plástico, madera, piedra)", "Zonas exteriores soleadas y con sombra", "Bandeja o esterilla (opcional)"]
        },
        goals: {
          en: "Explore heat as a form of energy; develop sensory awareness; understand the sun’s effect on materials.",
          es: "Explorar el calor como forma de energía; desarrollar la conciencia sensorial; comprender el efecto del sol sobre los materiales."
        },
        steps: {
          en: [
            "Introduce heat as a form of energy we can feel. The hotter an object is, the more energy it has.",
            "Use objects that absorb heat differently (metal spoon, plastic lid, wooden block, stone, foil, black and white paper). Place some in the sun and some in the shade.",
            "After checking the temperatures for safety, invite children to touch and compare them.",
            "Have children describe their own experiences with the sun and surfaces in Medellín, such as sidewalks, playground equipment, or car seats.",
            "Discuss: “Which items feel warm?” “Which feel cool?” “What heats up more quickly?” “What does it mean to be cold?”"
          ],
          es: [
            "Introduce el calor como una forma de energía que podemos sentir. Cuanto más caliente está un objeto, más energía tiene.",
            "Usa objetos que absorben el calor de manera diferente (cuchara de metal, tapa de plástico, bloque de madera, piedra, papel de aluminio, papel negro y blanco). Coloca algunos al sol y otros a la sombra.",
            "Después de comprobar las temperaturas por seguridad, invita a los niños a tocarlos y compararlos.",
            "Pide a los niños que describan sus propias experiencias con el sol y las superficies en Medellín, como las aceras, los juegos del parque o los asientos del carro.",
            "Conversen: “¿Qué objetos se sienten calientes?” “¿Cuáles se sienten frescos?” “¿Qué se calienta más rápido?” “¿Qué significa tener frío?”"
          ]
        },
        pedagogy: {
          en: [
            "Montessori: real materials with different heat properties support tactile learning and classification skills; practical life skills in comparing and sorting objects by temperature.",
            "Reggio Emilia: emergent inquiry through sensory exploration of heat; the environment as third teacher with sun and shade provocations.",
            "Nature-Based: connects heat absorption to real-world experiences in Medellín.",
            "Play-Based Learning: joyful engagement in touching and describing sensations.",
            "Making Learning Visible: record observations in charts or journals."
          ],
          es: [
            "Montessori: los materiales reales con diferentes propiedades térmicas apoyan el aprendizaje táctil y las habilidades de clasificación; habilidades prácticas de vida al comparar y ordenar objetos por temperatura.",
            "Reggio Emilia: indagación emergente a través de la exploración sensorial del calor; el ambiente como tercer maestro con provocaciones de sol y sombra.",
            "Basado en la Naturaleza: conecta la absorción de calor con experiencias reales en Medellín.",
            "Aprendizaje Basado en el Juego: participación alegre al tocar y describir sensaciones.",
            "Hacer Visible el Aprendizaje: registrar observaciones en gráficos o diarios."
          ]
        }
      }
    ]
  }

);
