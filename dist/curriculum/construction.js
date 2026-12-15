// construction.js
// Construction & Invention (Construcción e invención)
// Projects: City Structures, Simple Machines, Tools, and Gadgets, Building With Nature
// Load AFTER extra-projects.js, our-senses.js, rhythms.js, caring.js, patterns.js, and design.js. Uses push so it never overwrites other files.

window.EXTRA_PROJECTS = window.EXTRA_PROJECTS || [];
window.EXTRA_PROJECTS.push(

  /* ==========================================================
     1. CITY STRUCTURES / ESTRUCTURAS DE LA CIUDAD
     ========================================================== */
  {
    id: "city-structures",
    area: "construction",
    name: { en: "City Structures", es: "Estructuras de la ciudad" },
    description: {
      en: "We will explore our city and investigate how different kinds of buildings and structures are designed and constructed. Experimenting with materials, children will design and create their own city structures.",
      es: "Exploraremos nuestra ciudad e investigaremos cómo se diseñan y construyen los diferentes tipos de edificios y estructuras. Experimentando con materiales, los niños diseñarán y crearán sus propias estructuras urbanas."
    },
    drivingQuestions: {
      en: [
        "What are the different components of a city (buildings, roads, bridges, trains, parks, etc.)?",
        "What kinds of buildings and structures do we see in our city?",
        "Why do buildings look different from each other?",
        "What materials are used to build houses, bridges, and towers?",
        "How do buildings stay strong and safe?",
        "Where do people live, play, and work?",
        "How do we move through the city?",
        "What is underneath the city?"
      ],
      es: [
        "¿Cuáles son los diferentes componentes de una ciudad (edificios, carreteras, puentes, trenes, parques, etc.)?",
        "¿Qué tipo de edificios y estructuras vemos en nuestra ciudad?",
        "¿Por qué los edificios se ven diferentes entre sí?",
        "¿Qué materiales se utilizan para construir casas, puentes y torres?",
        "¿Cómo se mantienen los edificios fuertes y seguros?",
        "¿Dónde vive, se divierte y trabaja la gente?",
        "¿Cómo nos movemos por la ciudad?",
        "¿Qué hay bajo la ciudad?"
      ]
    },
    activities: [
      {
        title: { en: "City Exploration", es: "Exploración urbana" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Take a short walk and show simple pictures of the city. Ask children to point out things they recognize, like houses or cars. Encourage them to draw one favorite thing they saw.",
          es: "Da un paseo corto y muestra fotos sencillas de la ciudad. Pide a los niños que señalen cosas que reconozcan, como casas o carros. Anímalos a dibujar una cosa favorita que vieron."
        },
        resources: {
          en: ["Photos of Medellín or local city scenes", "Chart paper and markers", "Drawing paper and crayons", "Books about cities"],
          es: ["Fotos de Medellín o escenas de ciudades locales", "Papel gráfico y marcadores", "Papel de dibujo y crayones", "Libros sobre ciudades"]
        },
        goals: {
          en: "Observe and identify buildings and other city elements and their purposes.",
          es: "Observar e identificar edificios y otros elementos de la ciudad, y sus propósitos."
        },
        steps: {
          en: [
            "Take a short walk and/or show pictures of Medellín. Ask children what they see and what they think different buildings and city elements are for.",
            "Have children draw pictures and make maps of what they see.",
            "Work together to imagine stories about different city elements.",
            "Read books about how cities are built."
          ],
          es: [
            "Da un paseo corto y/o muestra fotos de Medellín. Pregunta a los niños qué ven y para qué creen que sirven los distintos edificios y elementos urbanos.",
            "Pide que dibujen y hagan mapas de lo que ven.",
            "Trabajen juntos para imaginar historias sobre diferentes elementos de la ciudad.",
            "Lean libros sobre cómo se construyen las ciudades."
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: emergent inquiry; the environment as third teacher.",
            "Play-Based Learning: choice and wonder through drawing and storytelling.",
            "Making Learning Visible: document observations through maps and drawings.",
            "Individual Expression & Imagination: art and storytelling as languages of learning."
          ],
          es: [
            "Reggio Emilia: indagación emergente; el ambiente como tercer maestro.",
            "Aprendizaje Basado en el Juego: elección y asombro a través del dibujo y la narración.",
            "Hacer Visible el Aprendizaje: documentar observaciones mediante mapas y dibujos.",
            "Expresión Individual e Imaginación: el arte y la narración como lenguajes de aprendizaje."
          ]
        }
      },
      {
        title: { en: "How Buildings Are Built", es: "Cómo se construyen los edificios" },
        ages: { en: "3–5 years", es: "3–5 años" },
        younger: {
          en: "Set up an area with blocks or soft materials for stacking and knocking down. Talk about how blocks make tall or wide buildings, or buildings with different shapes and structures. Imagine stories about the buildings.",
          es: "Preparen un área con bloques o materiales blandos para apilar y derribar. Hablen de cómo los bloques forman edificios altos o anchos, o con formas y estructuras diferentes. Imaginen historias sobre los edificios."
        },
        resources: {
          en: ["Blocks, clay, sand, stones", "Building plans or blueprints", "Photos of construction sites", "Books about construction"],
          es: ["Bloques, arcilla, arena, piedras", "Planos o planos de construcción", "Fotos de obras", "Libros sobre construcción"]
        },
        goals: {
          en: "Learn how buildings are built using different materials and what makes them strong and sturdy.",
          es: "Aprender cómo se construyen los edificios usando diferentes materiales y qué los hace fuertes y resistentes."
        },
        steps: {
          en: [
            "Explore different building materials and experiment with different building techniques.",
            "Make sandcastles, stack stones, build with clay, build with blocks, etc.",
            "Explore building plans and what drawings of buildings look like before they are built.",
            "Invite architects from Buen Comienzo to talk about buildings.",
            "Read books about construction."
          ],
          es: [
            "Explora diferentes materiales de construcción y experimenta con distintas técnicas.",
            "Construyan castillos de arena, apilen piedras, construyan con arcilla, con bloques, etc.",
            "Exploren planos de edificios y cómo se ven los dibujos de un edificio antes de construirlo.",
            "Invita a arquitectos de Buen Comienzo a hablar sobre edificios.",
            "Lean libros sobre construcción."
          ]
        },
        pedagogy: {
          en: [
            "Montessori: structured independence with building materials and plans.",
            "Constructionism: hands-on making and tinkering with materials.",
            "Complementary Curriculum: explicit presentation and responsive scaffolding.",
            "Play-Based Learning: joyful experimentation with blocks and sand.",
            "Environment as Third Teacher: materials and space provoke inquiry."
          ],
          es: [
            "Montessori: independencia estructurada con materiales de construcción y planos.",
            "Construccionismo: fabricación práctica y experimentación con materiales.",
            "Currículo Complementario: presentación explícita y andamiaje receptivo.",
            "Aprendizaje Basado en el Juego: experimentación alegre con bloques y arena.",
            "El Ambiente como Tercer Maestro: los materiales y el espacio provocan la indagación."
          ]
        }
      },
      {
        title: { en: "Shapes of the City", es: "Formas de la ciudad" },
        ages: { en: "2–5 years", es: "2–5 años" },
        younger: {
          en: "Look for big, simple shapes like circles and squares in the classroom or outside. Use shape cutouts to match what they see.",
          es: "Busca formas grandes y sencillas, como círculos y cuadrados, en el aula o afuera. Usa recortes de formas para relacionar con lo que ven."
        },
        resources: {
          en: ["Shape cutouts", "Cameras or tablets for photos", "Blocks for building shapes", "Paper and crayons for tracing", "Dry-erase markers"],
          es: ["Recortes de formas", "Cámaras o tabletas para fotos", "Bloques para construir formas", "Papel y crayones para calcar", "Marcadores de borrado en seco"]
        },
        goals: {
          en: "Identify shapes in different city elements and understand how those shapes are used to form our environments.",
          es: "Identificar formas en diferentes elementos de la ciudad y entender cómo se usan para formar nuestros entornos."
        },
        steps: {
          en: [
            "Go outside and look for shapes in the environment.",
            "Use the windows to trace the shapes you see outside.",
            "Take photos of the city and identify the shapes you see. Build the shapes you see out of blocks.",
            "Take a tour of the building and look for shapes.",
            "Do a shape scavenger hunt."
          ],
          es: [
            "Sal afuera y busca qué formas puedes encontrar en el entorno.",
            "Usa las ventanas para trazar las formas que ves afuera.",
            "Toma fotos de la ciudad e identifica las formas que ves. Construye con bloques las formas que observas.",
            "Recorre el edificio y busca qué formas puedes encontrar.",
            "Haz una búsqueda del tesoro de formas."
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: inquiry through observation and representation.",
            "Montessori: sequenced shape matching and tracing.",
            "Play-Based Learning: the shape scavenger hunt as active engagement.",
            "Individual Expression: children represent shapes through art and building.",
            "Making Learning Visible: display shape charts and photos."
          ],
          es: [
            "Reggio Emilia: indagación a través de la observación y la representación.",
            "Montessori: emparejamiento y calco de formas secuenciados.",
            "Aprendizaje Basado en el Juego: la búsqueda del tesoro de formas como participación activa.",
            "Expresión Individual: los niños representan las formas a través del arte y la construcción.",
            "Hacer Visible el Aprendizaje: exhibir gráficos de formas y fotos."
          ]
        }
      },
      {
        title: { en: "Designing Cities", es: "Diseño de ciudades" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Using simple craft materials, let children build places for people to live and places for people to play. Ask them who might live there and what they would do.",
          es: "Con materiales sencillos de manualidades, deja que los niños construyan lugares para vivir y lugares para jugar. Pregúntales quién podría vivir allí y qué harían."
        },
        resources: {
          en: ["Craft materials", "Blocks", "Books about cities", "Large paper for group designs"],
          es: ["Materiales de manualidades", "Bloques", "Libros sobre ciudades", "Papel grande para diseños en grupo"]
        },
        goals: {
          en: "Work together to design a new city using elements identified in our own city.",
          es: "Trabajar juntos para diseñar una nueva ciudad usando elementos identificados en nuestra propia ciudad."
        },
        steps: {
          en: [
            "Talk about the different elements a city needs and why.",
            "Have children work together in groups to design their own cities.",
            "Build the cities out of craft materials.",
            "Imagine characters who live in the city and create stories around them."
          ],
          es: [
            "Hablen sobre los diferentes elementos que necesita una ciudad y por qué.",
            "Que los niños trabajen juntos en grupos para diseñar sus propias ciudades.",
            "Construyan las ciudades con materiales de manualidades.",
            "Imaginen personajes que viven en la ciudad y creen historias a su alrededor."
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: project-based inquiry and collaboration.",
            "Constructionism: designing and building meaningful artifacts.",
            "Play-Based Learning: imaginative role play with city characters.",
            "Individual Expression & Imagination: multiple languages (art, storytelling, building).",
            "Honoring Choice & Agency: children decide what elements to include in their city."
          ],
          es: [
            "Reggio Emilia: indagación basada en proyectos y colaboración.",
            "Construccionismo: diseñar y construir artefactos significativos.",
            "Aprendizaje Basado en el Juego: juego de roles imaginativo con personajes de la ciudad.",
            "Expresión Individual e Imaginación: múltiples lenguajes (arte, narración, construcción).",
            "Respeto por la Elección y la Agencia: los niños deciden qué elementos incluir en su ciudad."
          ]
        }
      },
      {
        title: { en: "Bridges", es: "Puentes" },
        ages: { en: "3–5 years", es: "3–5 años" },
        younger: {
          en: "Show pictures of bridges and ask, “What does a bridge do?” Let children build short bridges with blocks or cardboard and test whether a toy car can cross.",
          es: "Muestra fotos de puentes y pregunta: “¿Qué hace un puente?” Deja que los niños construyan puentes cortos con bloques o cartón y prueben si un carro de juguete puede cruzar."
        },
        resources: {
          en: ["Pictures of bridges", "Blocks", "Construction materials", "Toy cars for testing"],
          es: ["Imágenes de puentes", "Bloques", "Materiales de construcción", "Carros de juguete para probar"]
        },
        goals: {
          en: "Understand why bridges are important and how they work.",
          es: "Entender por qué los puentes son importantes y cómo funcionan."
        },
        steps: {
          en: [
            "Look at what kinds of bridges exist in the city. Identify them by type.",
            "Recreate models of existing bridges.",
            "Children work together to build their own bridges from different materials to see which are stronger. Test different building techniques.",
            "Set challenges: build the longest bridge you can, the strongest bridge you can, or a bridge your friends can fit underneath.",
            "Take a field trip to the civil engineering department to learn more about bridges."
          ],
          es: [
            "Miren qué tipos de puentes hay en la ciudad y clasifíquenlos por tipo.",
            "Recreen modelos de puentes existentes.",
            "Los niños trabajan juntos para construir sus propios puentes con diferentes materiales y ver cuáles son más resistentes. Prueben diferentes técnicas de construcción.",
            "Propongan retos: construir el puente más largo que puedan, el más fuerte, o un puente bajo el que sus amigos puedan pasar.",
            "Realicen una excursión al departamento de ingeniería civil para aprender más sobre puentes."
          ]
        },
        pedagogy: {
          en: [
            "Constructionism: experimenting with building techniques and testing strength.",
            "Montessori: sequenced challenges (longest, strongest bridge).",
            "Play-Based Learning: testing bridges with toy cars adds joy and iteration.",
            "Complementary Curriculum: explicit presentation and responsive scaffolding.",
            "Making Learning Visible: document bridge designs and tests."
          ],
          es: [
            "Construccionismo: experimentar con técnicas de construcción y probar la resistencia.",
            "Montessori: retos secuenciados (el puente más largo y el más fuerte).",
            "Aprendizaje Basado en el Juego: probar puentes con carros de juguete aporta alegría e iteración.",
            "Currículo Complementario: presentación explícita y andamiaje receptivo.",
            "Hacer Visible el Aprendizaje: documentar los diseños y pruebas de puentes."
          ]
        }
      },
      {
        title: { en: "Under the City", es: "Bajo la ciudad" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Talk about what might be under the ground, like worms or pipes, and draw simple pictures together. Use a sandbox to bury items and let children dig them up.",
          es: "Hablen sobre lo que podría haber bajo tierra, como gusanos o tuberías, y dibujen imágenes sencillas juntos. Usen una caja de arena para enterrar objetos y dejen que los niños los desentierren."
        },
        resources: {
          en: ["Small toys and craft materials for making models of what is underground", "Sandbox", "Crayons, markers, and paper"],
          es: ["Juguetes pequeños y materiales de manualidades para hacer maquetas de lo que hay bajo tierra", "Caja de arena", "Crayones, marcadores y papel"]
        },
        goals: {
          en: "Discover the systems that run underground in cities and why they are important.",
          es: "Descubrir los sistemas que están bajo tierra en las ciudades y por qué son importantes."
        },
        steps: {
          en: [
            "Work together to make a map of what is underground in a city.",
            "Build a model of underground elements.",
            "Explore what bugs and animals live underground.",
            "Compare how deep different things are underground. Talk about scale."
          ],
          es: [
            "Trabajen juntos para crear un mapa de lo que hay bajo tierra en una ciudad.",
            "Construyan un modelo de elementos subterráneos.",
            "Exploren qué insectos y animales viven bajo tierra.",
            "Comparen qué tan profundo está cada cosa bajo tierra. Hablen de escala."
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: inquiry and representation through maps and models.",
            "Play-Based Learning: digging and discovery as joyful engagement.",
            "Constructionism: building underground models with materials.",
            "Individual Expression: children draw and narrate what is underground."
          ],
          es: [
            "Reggio Emilia: indagación y representación a través de mapas y modelos.",
            "Aprendizaje Basado en el Juego: excavar y descubrir como compromiso alegre.",
            "Construccionismo: construir modelos subterráneos con materiales.",
            "Expresión Individual: los niños dibujan y narran lo que hay bajo tierra."
          ]
        }
      }
    ]
  },

  /* ==========================================================
     2. SIMPLE MACHINES, TOOLS, AND GADGETS / MÁQUINAS SIMPLES, HERRAMIENTAS Y GADGETS
     ========================================================== */
  {
    id: "simple-machines-tools-gadgets",
    area: "construction",
    name: { en: "Simple Machines, Tools, and Gadgets", es: "Máquinas simples, herramientas y gadgets" },
    description: {
      en: "Explore how levers, pulleys, wheels, and other simple machines make work easier and allow us to do things we otherwise wouldn't be able to do!",
      es: "Explora cómo las palancas, poleas, ruedas y otras máquinas sencillas facilitan el trabajo y nos permiten hacer cosas que de otro modo no podríamos hacer."
    },
    drivingQuestions: {
      en: [
        "How do simple machines help us do work more easily?",
        "What happens when we push, pull, lift, or roll something?",
        "How do wheels and ramps help things move?",
        "How do people lift heavy things they couldn’t lift alone?",
        "Where do we see simple machines in our city and homes?"
      ],
      es: [
        "¿Cómo nos ayudan las máquinas simples a trabajar con mayor facilidad?",
        "¿Qué pasa cuando empujamos, jalamos, levantamos o rodamos algo?",
        "¿Cómo ayudan las ruedas y las rampas a que las cosas se muevan?",
        "¿Cómo levantan las personas cosas pesadas que no podrían levantar solas?",
        "¿Dónde vemos máquinas simples en nuestra ciudad y en nuestros hogares?"
      ]
    },
    activities: [
      {
        title: { en: "Lever", es: "Palanca" },
        ages: { en: "2–5 years", es: "2–5 años" },
        younger: {
          en: "Compare with an outdoor seesaw or other balance toy, focusing on how things go up or down depending on where children sit and where the fulcrum is. Words to use include lift, fall, heavy, and light.",
          es: "Prueba a comparar con un balancín exterior u otro juguete de equilibrio, centrándote en cómo suben o bajan las cosas según dónde se sienten los niños y dónde esté el punto de apoyo. Palabras útiles: levantar, caer, pesado y ligero."
        },
        resources: {
          en: ["Wooden dowel or ruler", "Blocks for fulcrums", "A box and small weights, rocks, or toys", "An outdoor seesaw if possible"],
          es: ["Varilla o regla de madera", "Bloques para usar como punto de apoyo", "Una caja y pesas pequeñas, piedras o juguetes", "Un balancín exterior si es posible"]
        },
        goals: {
          en: "Explore lifting, balance, and early familiarity with levers; understand how tools make tasks easier; develop observation and experimentation through play.",
          es: "Explorar el levantamiento, el equilibrio y la familiaridad inicial con las palancas; entender cómo las herramientas facilitan las tareas; desarrollar la observación y la experimentación a través del juego."
        },
        steps: {
          en: [
            "Have students experiment with levers, using a ruler to move or lift a box of small items (rocks, toys, etc.) with blocks of different sizes as fulcrums.",
            "Place objects of different weights inside the box and press down on the ruler. Also try longer rulers or dowels, and move the fulcrum closer or farther to test again.",
            "Discuss: “What makes the box easier to lift?” “Does the length of the ruler matter?”"
          ],
          es: [
            "Haz que los estudiantes experimenten con palancas, usando una regla para mover o levantar una caja con objetos pequeños (piedras, juguetes, etc.) y bloques de diferentes tamaños como puntos de apoyo.",
            "Coloca objetos de distintos pesos dentro de la caja y presiona la regla. También prueben con reglas o varillas más largas y muevan el punto de apoyo más cerca o más lejos para volver a probar.",
            "Conversen: “¿Qué hace que la caja sea más fácil de levantar?” “¿Importa la longitud de la regla?”"
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: emergent inquiry through hands-on testing; the environment as third teacher with open-ended materials (rulers, blocks).",
            "Montessori: real-world tools and hands-on manipulation to develop understanding of balance and mechanical advantage.",
            "Constructionism: children build and test lever setups to construct meaning through experimentation.",
            "Play-Based Learning: exploring lifting and balance through play on playground equipment."
          ],
          es: [
            "Reggio Emilia: indagación emergente mediante pruebas prácticas; el ambiente como tercer maestro con materiales abiertos (reglas, bloques).",
            "Montessori: herramientas del mundo real y manipulación práctica para desarrollar la comprensión del equilibrio y la ventaja mecánica.",
            "Construccionismo: los niños construyen y prueban configuraciones de palancas para construir significado a través de la experimentación.",
            "Aprendizaje Basado en el Juego: explorar el levantamiento y el equilibrio mediante el juego en los equipos del patio."
          ]
        }
      },
      {
        title: { en: "Wheels", es: "Ruedas" },
        ages: { en: "1–5 years", es: "1–5 años" },
        younger: {
          en: "Push wheeled toy cars of different sizes. Try changing the surfaces (concrete, tile, grass, dirt, etc.), and focus on words like roll, move, and stop.",
          es: "Empuja carros de juguete con ruedas de diferentes tamaños. Prueba cambiar las superficies (concreto, baldosas, pasto, tierra, etc.) y céntrate en palabras como rodar, mover y parar."
        },
        resources: {
          en: ["Wagons or toy cars", "Boxes (with and without wheels)", "Recycled materials for making wheels", "Open floor space"],
          es: ["Carretas o carros de juguete", "Cajas (con y sin ruedas)", "Materiales reciclados para hacer ruedas", "Espacio abierto en el suelo"]
        },
        goals: {
          en: "Understand rolling as easier movement, including the number and size of wheels; build early engineering awareness.",
          es: "Entender el rodar como un movimiento más fácil, incluyendo el número y el tamaño de las ruedas; desarrollar una conciencia temprana de la ingeniería."
        },
        steps: {
          en: [
            "Explore objects with wheels (wagons, cars, carts, bicycles).",
            "Compare pushing a box with wheels against pushing one without wheels. Wheels can be added to cardboard boxes using pre-made wheels or wheels made from cardboard or recycled materials (toilet paper rolls, tape dispenser rolls, buttons, etc.).",
            "Roll objects across different surfaces, and ask students to consider how the wheels change the way the boxes move.",
            "Discuss: “Which one is easier to move, with wheels or without?” “Do bigger wheels help?” “Do more wheels help?”"
          ],
          es: [
            "Exploren objetos con ruedas (carretas, carros, carritos, bicicletas).",
            "Comparen empujar una caja con ruedas contra empujarla sin ruedas. Las ruedas pueden añadirse a cajas de cartón usando ruedas prefabricadas o hechas con cartón o materiales reciclados (rollos de papel higiénico, rollos de cinta adhesiva, botones, etc.).",
            "Hagan rodar objetos sobre diferentes superficies y piensen cómo las ruedas cambian la forma en que se mueven las cajas.",
            "Conversen: “¿Cuál es más fácil de mover, con ruedas o sin ruedas?” “¿Ayudan las ruedas más grandes?” “¿Ayudan más ruedas?”"
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: inquiry-based exploration of movement and friction; the environment as third teacher with varied surfaces and wheel types.",
            "Montessori: concrete experiences with motion, friction, and wheel size.",
            "Constructionism: children create and test objects with added wheels to understand the mechanics of movement.",
            "Play-Based Learning: uses cars, boxes, and wagons to explore physics in a fun way.",
            "Nature-Based Connection: links wheels to real transportation in Medellín."
          ],
          es: [
            "Reggio Emilia: exploración basada en la indagación del movimiento y la fricción; el ambiente como tercer maestro con superficies y tipos de ruedas variados.",
            "Montessori: experiencias concretas con el movimiento, la fricción y el tamaño de la rueda.",
            "Construccionismo: los niños crean y prueban objetos con ruedas para entender la mecánica del movimiento.",
            "Aprendizaje Basado en el Juego: usa carros, cajas y carretas para explorar la física de forma divertida.",
            "Conexión con la Naturaleza: relaciona las ruedas con el transporte real en Medellín."
          ]
        }
      },
      {
        title: { en: "Pulley", es: "Polea" },
        ages: { en: "2–5 years", es: "2–5 años" },
        younger: {
          en: "Help children when they can’t lift. Focus on motion and storytelling rather than mechanics. For instance, imagine the basket as an elevator for small creatures. How can the students help them get up the tree using a pulley?",
          es: "Ayuda a los niños cuando no puedan levantar. Concéntrate en el movimiento y la narración más que en la mecánica. Por ejemplo, imagina la cesta como un ascensor para criaturas pequeñas. ¿Cómo pueden ayudarlas a subir al árbol usando una polea?"
        },
        resources: {
          en: ["Rope", "Horizontal post or tree branch", "Two baskets or buckets", "Lightweight objects (toys, rocks, etc.)"],
          es: ["Cuerda", "Poste horizontal o rama de árbol", "Dos cestas o baldes", "Objetos ligeros (juguetes, piedras, etc.)"]
        },
        goals: {
          en: "Explore lifting with a pulley; understand direction, movement, and the force needed.",
          es: "Explorar el levantamiento con polea; entender la dirección, el movimiento y la fuerza necesaria."
        },
        steps: {
          en: [
            "Get two baskets and set up a simple pulley using rope, one basket, and something to throw the rope over (a tree branch, a horizontal post, etc.).",
            "Fill each basket with the same amount of weight, using toys, rocks, etc.",
            "Have students take turns lifting one basket by hand, then pulling down on the rope to lift the basket with the pulley.",
            "Have them compare lifting by hand with using the pulley.",
            "Discuss: “Which is easier to lift?” “Does the pulley help us lift more easily?” “Have you ever used a pulley before?”"
          ],
          es: [
            "Toma dos cestas y monta una polea sencilla con cuerda, una cesta y algo sobre lo que pasar la cuerda (una rama de árbol, un poste horizontal, etc.).",
            "Llena cada cesta con la misma cantidad de peso, usando juguetes, piedras, etc.",
            "Haz que los estudiantes se turnen para levantar una cesta con la mano y luego tiren de la cuerda hacia abajo para levantar la cesta con la polea.",
            "Que comparen levantar con la mano frente a usar la polea.",
            "Conversen: “¿Cuál es más fácil de levantar?” “¿La polea nos ayuda a levantar con más facilidad?” “¿Han usado alguna vez una polea?”"
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: collaborative discovery of lifting and directional movement using a simple machine.",
            "Montessori: sequenced steps for comparing lifting by hand with lifting by pulley; promotes independence.",
            "Constructionism: hands-on creation and testing of pulley systems.",
            "Play-Based Learning: turns lifting objects into imaginative play (elevators, animals, transport).",
            "Nature-Based: can be done outside using natural structures such as branches or other landforms.",
            "Environment as Third Teacher: experimenting with ropes and baskets."
          ],
          es: [
            "Reggio Emilia: descubrimiento colaborativo del levantamiento y el movimiento direccional con una máquina sencilla.",
            "Montessori: pasos secuenciados para comparar levantar con la mano frente a usar la polea; promueve la independencia.",
            "Construccionismo: creación y prueba práctica de sistemas de poleas.",
            "Aprendizaje Basado en el Juego: convierte el levantamiento de objetos en juego imaginativo (ascensores, animales, transporte).",
            "Basado en la Naturaleza: puede realizarse al aire libre usando estructuras naturales como ramas u otros relieves.",
            "El Ambiente como Tercer Maestro: experimentar con cuerdas y cestas."
          ]
        }
      },
      {
        title: { en: "Inclined Plane", es: "Plano inclinado" },
        ages: { en: "1–5 years", es: "1–5 años" },
        younger: {
          en: "Focus on rolling versus not rolling, using words like roll, slide, and stop. Use cylinders, balls, cubes, and discs on a flat surface and an adjustable ramp.",
          es: "Concéntrate en rodar frente a no rodar, usando palabras como rodar, deslizar y parar. Usa cilindros, pelotas, cubos y discos sobre una superficie plana y una rampa ajustable."
        },
        resources: {
          en: ["Cylinders, balls, cubes, discs, etc.", "Flat surface and adjustable ramp (cardboard)", "Cardboard or wooden boards", "Outdoor hill (optional)"],
          es: ["Cilindros, pelotas, cubos, discos, etc.", "Superficie plana y rampa ajustable (cartón)", "Tablas de cartón o de madera", "Una colina exterior (opcional)"]
        },
        goals: {
          en: "Explore ramps and slopes; identify how slope affects speed and ease of movement; build early physics concepts; encourage curiosity and testing.",
          es: "Explorar rampas y pendientes; identificar cómo la pendiente afecta la velocidad y la facilidad de movimiento; construir conceptos tempranos de física; fomentar la curiosidad y la experimentación."
        },
        steps: {
          en: [
            "Revisit the Rolling Shapes activity from How Things Move.",
            "Construct ramps using cardboard or wooden boards.",
            "Roll or slide objects down ramps of different heights, and have students test how the steepness of the ramp affects speed.",
            "Ask students when a ramp might be needed instead of stairs. Connect to Medellín’s hills, roads, and accessibility ramps.",
            "This can also be done outside on a good hill.",
            "Discuss: “Is it easier to move objects using a ramp?” “Why is it important to use ramps instead of stairs?”"
          ],
          es: [
            "Retoma la actividad Formas rodantes de Cómo se mueven las cosas.",
            "Construyan rampas con tablas de cartón o de madera.",
            "Hagan rodar o deslizar objetos por rampas de diferentes alturas y prueben cómo la inclinación de la rampa afecta la velocidad.",
            "Pregunten cuándo podría necesitarse una rampa en vez de escaleras. Conecten con las colinas, las calles y las rampas de accesibilidad de Medellín.",
            "Esto también puede hacerse al aire libre, en una buena colina.",
            "Conversen: “¿Es más fácil mover objetos con una rampa?” “¿Por qué es importante usar rampas en lugar de escaleras?”"
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: inquiry-based exploration of ramps and slopes; the environment as third teacher with boards and hills.",
            "Montessori: sensory exploration with real materials to understand slope and movement.",
            "Constructionism: children build and adjust ramps to observe changes in speed and ease of movement.",
            "Nature-Based: connects ramps to Medellín’s hills and to real-life accessibility.",
            "Play-Based Learning: rolling and sliding as accessible, joyful exploration."
          ],
          es: [
            "Reggio Emilia: exploración basada en la indagación de rampas y pendientes; el ambiente como tercer maestro con tablas y colinas.",
            "Montessori: exploración sensorial con materiales reales para comprender la pendiente y el movimiento.",
            "Construccionismo: los niños construyen y ajustan rampas para observar cambios en la velocidad y en la facilidad de movimiento.",
            "Basado en la Naturaleza: conecta las rampas con las colinas de Medellín y con la accesibilidad en la vida real.",
            "Aprendizaje Basado en el Juego: rodar y deslizarse como exploración accesible y alegre."
          ]
        }
      },
      {
        title: { en: "Wedge", es: "Cuña" },
        ages: { en: "2–5 years", es: "2–5 años" },
        younger: {
          en: "Focus on extra-simple, safe wedges. Consider using a soft, food-safe material.",
          es: "Concéntrate en cuñas muy sencillas y seguras. Considera usar un material blando y apto para alimentos."
        },
        resources: {
          en: ["Doorstops or triangular blocks", "Play dough, clay, mud, or sand", "Child-safe wedges"],
          es: ["Topes de puerta o bloques triangulares", "Plastilina, arcilla, lodo o arena", "Cuñas seguras para niños"]
        },
        goals: {
          en: "Understand how wedges separate materials; build hand strength and coordination.",
          es: "Entender cómo las cuñas separan los materiales; fortalecer la fuerza de la mano y la coordinación."
        },
        steps: {
          en: [
            "Introduce wedges as tools that split, cut, or hold things apart.",
            "Identify child-safe wedges such as doorstops, plastic knives, or triangular blocks. Press wedges into soft, moldable materials like clay, mud, play dough, or sand.",
            "Discuss: “What happens when we push the wedge into these things?” “What is the difference between using a wedge and using our hands?”"
          ],
          es: [
            "Presenta las cuñas como herramientas que separan, cortan o mantienen las cosas apartadas.",
            "Identifiquen cuñas seguras para niños, como topes de puerta, cuchillos de plástico o bloques triangulares. Presiónenlas en materiales blandos y moldeables como arcilla, lodo, plastilina o arena.",
            "Conversen: “¿Qué pasa cuando empujamos la cuña en estas cosas?” “¿Cuál es la diferencia entre usar una cuña y usar nuestras manos?”"
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: emergent inquiry through sensory play with wedges and soft materials.",
            "Montessori: purposeful, practical use of tools (doorstops, child-safe wedges) to develop strength and coordination.",
            "Constructionism: discovering how wedges work by pressing them into soft materials.",
            "Play-Based Learning: joyful engagement in comparing wedge pressure with hand pressure."
          ],
          es: [
            "Reggio Emilia: indagación emergente a través del juego sensorial con cuñas y materiales blandos.",
            "Montessori: uso intencionado y práctico de herramientas (topes de puerta, cuñas seguras) para desarrollar fuerza y coordinación.",
            "Construccionismo: descubrir cómo funcionan las cuñas al presionarlas en materiales blandos.",
            "Aprendizaje Basado en el Juego: participación alegre al comparar la presión de la cuña con la de la mano."
          ]
        }
      },
      {
        title: { en: "Screw", es: "Tornillo" },
        ages: { en: "1–5 years", es: "1–5 años" },
        younger: {
          en: "Use larger plastic toy screws to make it easier. Help children understand that turning one way tightens a screw and the other way loosens it (“righty tighty, lefty loosey”).",
          es: "Usa tornillos de juguete de plástico más grandes para que sea más fácil. Ayuda a los niños a entender que girar en un sentido aprieta el tornillo y en el otro lo afloja (“derecha aprieta, izquierda afloja”)."
        },
        resources: {
          en: ["Jars and bottles with screw-top lids", "Cardboard with holes", "Large toy screws"],
          es: ["Frascos y botellas con tapas de rosca", "Cartón con agujeros", "Tornillos grandes de juguete"]
        },
        goals: {
          en: "Understand that twisting can secure items with screws; experience directionality in the direction of movement.",
          es: "Entender que girar puede asegurar objetos con tornillos; experimentar la direccionalidad del movimiento."
        },
        steps: {
          en: [
            "Explore screws through screw-top lids on jars and bottles.",
            "Create a board with holes that fit the tops of the jars and bottles, so the lids can poke through. This can be made from cardboard.",
            "Create a game where students match the right lid to the right container, or test which lids fit which containers.",
            "Example game: fill the jars or bottles with water and challenge students to place the correct lids to keep the water from leaking. When time runs out, flip the board over. If no water comes out, they win!",
            "Discuss: “What happens when we twist?” “Why are screws helpful?”"
          ],
          es: [
            "Explora los tornillos a través de las tapas de rosca de frascos y botellas.",
            "Crea una tabla con agujeros que encajen en las tapas de frascos y botellas, para que las tapas sobresalgan. Puede hacerse con cartón.",
            "Crea un juego en el que los estudiantes deban combinar la tapa correcta con el recipiente adecuado, o probar qué tapas encajan en qué recipientes.",
            "Ejemplo de juego: llena los frascos o botellas con agua y reta a los estudiantes a poner las tapas correctas para que no se escape el agua. Cuando se acabe el tiempo, voltea la tabla. ¡Si no sale agua, ganan!",
            "Conversen: “¿Qué pasa cuando giramos?” “¿Por qué son útiles los tornillos?”"
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: inquiry-based exploration of twisting and fastening; the environment as third teacher with jars and boards.",
            "Montessori: strengthens fine motor skills and understanding of tool function through twisting and directionality work.",
            "Constructionism: hands-on creation of screw-top games and challenges.",
            "Play-Based Learning: matching, twisting, and experimenting turn mechanical concepts into a fun game."
          ],
          es: [
            "Reggio Emilia: exploración basada en la indagación sobre el giro y la sujeción; el ambiente como tercer maestro con frascos y tablas.",
            "Montessori: fortalece la motricidad fina y la comprensión de la función de la herramienta mediante el trabajo de giro y direccionalidad.",
            "Construccionismo: creación práctica de juegos y retos con tapas de rosca.",
            "Aprendizaje Basado en el Juego: emparejar, girar y experimentar convierte conceptos mecánicos en un juego divertido."
          ]
        }
      }
    ]
  },

  /* ==========================================================
     3. BUILDING WITH NATURE / CONSTRUYENDO CON LA NATURALEZA
     ========================================================== */
  {
    id: "building-with-nature",
    area: "construction",
    name: { en: "Building With Nature", es: "Construyendo con la naturaleza" },
    description: {
      en: "Animals create the most incredible structures in nature. We will investigate how different creatures build their homes, and then, using natural materials found outdoors, children will construct shelters and sculptures to discover how design connects with the environment.",
      es: "Los animales crean las estructuras más increíbles de la naturaleza. Investigaremos cómo diferentes criaturas construyen sus hogares y, luego, utilizando materiales naturales que se encuentran al aire libre, los niños construirán refugios y esculturas para descubrir cómo el diseño se conecta con el entorno."
    },
    drivingQuestions: {
      en: [
        "How do animals build their homes?",
        "Why do animals choose certain materials for their shelters?",
        "What makes a nest, burrow, or hive strong and safe?",
        "How do natural materials help animals survive?",
        "How does the environment affect the way animals build? How do animals adapt their structures to their environment?",
        "What shapes and patterns do we see in animal homes?",
        "How do animals work together to build?",
        "How can we design our own structures based on animal structures?"
      ],
      es: [
        "¿Cómo construyen los animales sus hogares?",
        "¿Por qué los animales eligen ciertos materiales para sus refugios?",
        "¿Qué hace que un nido, una madriguera o una colmena sea fuerte y segura?",
        "¿Cómo ayudan los materiales naturales a los animales a sobrevivir?",
        "¿Cómo afecta el entorno la forma en que los animales construyen? ¿Cómo adaptan los animales sus estructuras a su entorno?",
        "¿Qué formas y patrones vemos en los hogares de los animales?",
        "¿Cómo trabajan los animales juntos para construir?",
        "¿Cómo podemos diseñar nuestras propias estructuras basadas en las de los animales?"
      ]
    },
    activities: [
      {
        title: { en: "Animal Homes", es: "Hogares de animales" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Show pictures of nests, burrows, and hives. Let children build a simple “animal home” using sticks and leaves, and talk about who might live there.",
          es: "Muestra fotos de nidos, madrigueras y colmenas. Deja que los niños construyan un sencillo “hogar para animales” con palos y hojas, y hablen sobre quién podría vivir allí."
        },
        resources: {
          en: ["Pictures, videos, and models of nests, burrows, hives, etc.", "Natural materials (sticks, leaves, clay)", "Chart paper and markers", "Craft materials"],
          es: ["Fotos, videos y modelos de nidos, madrigueras, colmenas, etc.", "Materiales naturales (palos, hojas, arcilla)", "Papel gráfico y marcadores", "Materiales de manualidades"]
        },
        goals: {
          en: "Explore where different animals live and how they build their homes.",
          es: "Explorar dónde viven los diferentes animales y cómo construyen sus hogares."
        },
        steps: {
          en: [
            "Observe real examples of animal homes through videos or a nature walk (bird nests, spider webs, anthills).",
            "Compare different homes: Which are strong? Which are hidden? Why?",
            "Create a class chart titled “What makes a good home?” based on observations.",
            "Work in small groups to design and build a model of an animal home using natural materials, then explain why they chose those materials."
          ],
          es: [
            "Observen ejemplos reales de hogares de animales en videos o en un paseo por la naturaleza (nidos de aves, telarañas, hormigueros).",
            "Comparen diferentes hogares: ¿Cuáles son fuertes? ¿Cuáles están escondidos? ¿Por qué?",
            "Creen un cuadro de clase titulado “¿Qué hace que un buen hogar?” a partir de las observaciones.",
            "Trabajen en pequeños grupos para diseñar y construir un modelo de hogar de animal con materiales naturales, y luego expliquen por qué eligieron esos materiales."
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: emergent inquiry; the environment as third teacher.",
            "Constructionism: hands-on building of homes.",
            "Nature-Based Learning: outdoor exploration of habitats.",
            "Making Learning Visible: document observations and models.",
            "Play-Based Learning: collaborative building and storytelling."
          ],
          es: [
            "Reggio Emilia: indagación emergente; el ambiente como tercer maestro.",
            "Construccionismo: construcción práctica de hogares.",
            "Aprendizaje Basado en la Naturaleza: exploración de hábitats al aire libre.",
            "Hacer Visible el Aprendizaje: documentar observaciones y modelos.",
            "Aprendizaje Basado en el Juego: construcción colaborativa y narración de historias."
          ]
        }
      },
      {
        title: { en: "Exploring Natural Materials", es: "Explorando materiales naturales" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Collect natural materials. Sort them by different qualities. Create art pieces.",
          es: "Recoge materiales naturales. Ordénalos según sus diferentes cualidades. Crea obras de arte."
        },
        resources: {
          en: ["Collection baskets", "Natural materials (sticks, leaves, stones)", "Magnifying glasses", "Paper and crayons for journaling"],
          es: ["Cestas de recolección", "Materiales naturales (palos, hojas, piedras)", "Lupas", "Papel y crayones para el diario"]
        },
        goals: {
          en: "Discover the qualities of natural materials, including colors, textures, and uses.",
          es: "Descubrir las cualidades de los materiales naturales, incluyendo colores, texturas y usos."
        },
        steps: {
          en: [
            "Collect and sort natural materials by properties: strong, flexible, soft, rough.",
            "Test materials for strength by stacking, bending, or tying them together.",
            "Predict which materials animals might use and why.",
            "Document the findings in a “Nature Materials Journal” with drawings and labels."
          ],
          es: [
            "Recojan y clasifiquen materiales naturales según sus propiedades: fuerte, flexible, blando, áspero.",
            "Prueben la resistencia de los materiales apilándolos, doblándolos o uniéndolos.",
            "Predigan qué materiales podrían usar los animales y por qué.",
            "Documenten los hallazgos en un “Diario de materiales de la naturaleza” con dibujos y etiquetas."
          ]
        },
        pedagogy: {
          en: [
            "Montessori: sequenced sorting and classification.",
            "Reggio Emilia: inquiry through material exploration.",
            "Constructionism: experimenting with materials for strength and flexibility.",
            "Complementary Curriculum: responsive scaffolding during sorting.",
            "Play-Based Learning: joyful exploration and art-making."
          ],
          es: [
            "Montessori: clasificación y ordenación secuenciadas.",
            "Reggio Emilia: indagación a través de la exploración de materiales.",
            "Construccionismo: experimentar con materiales para medir su fuerza y flexibilidad.",
            "Currículo Complementario: andamiaje receptivo durante la clasificación.",
            "Aprendizaje Basado en el Juego: exploración alegre y creación artística."
          ]
        }
      },
      {
        title: { en: "Treehouses", es: "Casas en los árboles" },
        ages: { en: "3–5 years", es: "3–5 años" },
        younger: {
          en: "Look at pictures of treehouses and bird nests. If possible, visit real treehouses and see real bird nests. Build small treehouses and nests with craft materials, and invent stories about the animals who live there.",
          es: "Mira fotos de casas en los árboles y de nidos de aves. Si es posible, visita casas reales en los árboles y observa nidos reales. Construye pequeñas casas y nidos con materiales de manualidades e inventa historias sobre los animales que viven allí."
        },
        resources: {
          en: ["Photos of treehouses and nests", "Blocks, cardboard, clay, sticks", "Craft materials", "Drawing paper and pencils"],
          es: ["Fotos de casas en los árboles y nidos", "Bloques, cartón, arcilla, palos", "Materiales de manualidades", "Papel de dibujo y lápices"]
        },
        goals: {
          en: "Understand why animals build in trees; practice planning and building for stability and balance.",
          es: "Entender por qué los animales construyen en los árboles; practicar la planeación y la construcción para lograr estabilidad y equilibrio."
        },
        steps: {
          en: [
            "Explore photos of treehouses and of animal homes in trees. Talk about why height matters for safety and food.",
            "Design a treehouse plan on paper before building.",
            "Build a small treehouse model using sticks, cardboard, and clay, focusing on stability and balance.",
            "Share designs and talk about what worked and what was challenging.",
            "Work together to build a full-scale model of the treehouse (on the ground if there is no tree)."
          ],
          es: [
            "Exploren fotos de casas en los árboles y de hogares de animales en los árboles. Hablen de por qué la altura es importante para la seguridad y la alimentación.",
            "Diseñen un plano de la casa en el árbol en papel antes de construir.",
            "Construyan un pequeño modelo de casa en el árbol con palos, cartón y arcilla, centrándose en la estabilidad y el equilibrio.",
            "Compartan sus diseños y conversen sobre lo que funcionó y lo que fue un reto.",
            "Trabajen juntos para construir un modelo a escala real de la casa del árbol (en el suelo, si no hay un árbol)."
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: project-based inquiry and collaboration.",
            "Constructionism: designing and building models.",
            "Play-Based Learning: imaginative role play with treehouse stories.",
            "Individual Expression: multiple languages through art and building."
          ],
          es: [
            "Reggio Emilia: indagación y colaboración basadas en proyectos.",
            "Construccionismo: diseño y construcción de maquetas.",
            "Aprendizaje Basado en el Juego: juego de roles imaginativo con historias de casas en los árboles.",
            "Expresión Individual: múltiples lenguajes a través del arte y la construcción."
          ]
        }
      },
      {
        title: { en: "Nature Sculptures", es: "Esculturas de la naturaleza" },
        ages: { en: "3–5 years", es: "3–5 años" },
        younger: {
          en: "Let children find and pick natural materials like leaves and sticks to make a simple sculpture. Talk about the shapes and colors they see.",
          es: "Deja que los niños encuentren y elijan materiales naturales, como hojas y palos, para hacer una escultura sencilla. Habla de las formas y los colores que ven."
        },
        resources: {
          en: ["Natural materials (leaves, sticks, stones, etc.)", "Craft materials, clay, play dough", "Display space for a gallery", "Materials to make patterns with"],
          es: ["Materiales naturales (hojas, palos, piedras, etc.)", "Materiales de manualidades, arcilla, plastilina", "Espacio de exposición para una galería", "Materiales para crear patrones"]
        },
        goals: {
          en: "Create nature-inspired sculptures using natural materials; learn to identify patterns and shapes in nature.",
          es: "Crear esculturas inspiradas en la naturaleza usando materiales naturales; aprender a identificar patrones y formas en la naturaleza."
        },
        steps: {
          en: [
            "Investigate patterns in animal homes and elsewhere in nature (spirals in shells, hexagons in hives).",
            "Use natural materials to create sculptures inspired by these patterns.",
            "Encourage children to explain their design choices and how nature inspired them.",
            "Display the sculptures in a “Nature Design Gallery” and invite peers to ask questions about each piece."
          ],
          es: [
            "Investiguen patrones en hogares de animales y en otras partes de la naturaleza (espirales en conchas, hexágonos en colmenas).",
            "Usen materiales naturales para crear esculturas inspiradas en estos patrones.",
            "Anima a los niños a explicar sus decisiones de diseño y cómo la naturaleza los inspiró.",
            "Exhiban las esculturas en una “Galería de diseño natural” e inviten a los compañeros a hacer preguntas sobre cada pieza."
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: multiple languages of learning through art.",
            "Waldorf: sensory-rich creative experiences.",
            "Constructionism: making 3D sculptures.",
            "Making Learning Visible: displaying work in a gallery."
          ],
          es: [
            "Reggio Emilia: múltiples lenguajes de aprendizaje a través del arte.",
            "Waldorf: experiencias creativas ricas en sensaciones.",
            "Construccionismo: creación de esculturas en 3D.",
            "Hacer Visible el Aprendizaje: exhibir el trabajo en una galería."
          ]
        }
      },
      {
        title: { en: "Webs and Hives", es: "Telarañas y colmenas" },
        ages: { en: "3–5 years", es: "3–5 años" },
        younger: {
          en: "Show pictures of spider webs and beehives and talk about their shapes. Let children make simple “webs” by gluing yarn onto paper, and roll play dough into small balls to pretend they are parts of a hive.",
          es: "Muestra fotos de telarañas y colmenas y habla de sus formas. Deja que los niños hagan “telarañas” sencillas pegando hilo sobre papel, y que enrollen plastilina en pequeñas bolitas para fingir que son partes de una colmena."
        },
        resources: {
          en: ["Pictures of spider webs and hives", "Yarn or thread", "Play dough or clay", "Paper and glue", "Other craft materials", "Natural materials"],
          es: ["Imágenes de telarañas y colmenas", "Hilo o lana", "Plastilina o arcilla", "Papel y pegamento", "Otros materiales de manualidades", "Materiales naturales"]
        },
        goals: {
          en: "Recognize patterns in animal homes; understand how shapes make structures strong.",
          es: "Reconocer patrones en los hogares de los animales; entender cómo las formas hacen que las estructuras sean fuertes."
        },
        steps: {
          en: [
            "Investigate the shapes and patterns in spider webs, beehives, and wasp nests (hexagons, circles).",
            "Use clay or play dough to create hive-inspired structures with repeating patterns.",
            "Use yarn or thread to create spider webs.",
            "Discuss why these shapes make strong and efficient structures.",
            "Compare these patterns with other patterns in nature (shells, leaves, etc.)."
          ],
          es: [
            "Investiguen las formas y los patrones de las telarañas, las colmenas y los nidos de avispas (hexágonos, círculos).",
            "Usen plastilina o arcilla para crear estructuras inspiradas en colmenas con patrones que se repiten.",
            "Usen lana o hilo para crear telarañas.",
            "Conversen sobre por qué estas formas hacen estructuras fuertes y eficientes.",
            "Comparen estos patrones con otros de la naturaleza (conchas, hojas, etc.)."
          ]
        },
        pedagogy: {
          en: [
            "Montessori: sequenced pattern-making activities.",
            "Reggio Emilia: inquiry into natural patterns.",
            "Constructionism: creating webs and hives with materials.",
            "Play-Based Learning: joyful making and exploration."
          ],
          es: [
            "Montessori: actividades secuenciadas de creación de patrones.",
            "Reggio Emilia: indagación sobre los patrones naturales.",
            "Construccionismo: crear telarañas y colmenas con materiales.",
            "Aprendizaje Basado en el Juego: creación y exploración alegres."
          ]
        }
      },
      {
        title: { en: "Burrows", es: "Madrigueras" },
        ages: { en: "3–5 years", es: "3–5 años" },
        younger: {
          en: "Play in a sandbox or soil tray and dig small holes together. Hide toy animals inside and talk about how they stay safe underground.",
          es: "Juega en un arenero o en una bandeja de tierra y cava pequeños agujeros juntos. Esconde animales de juguete dentro y habla de cómo se mantienen seguros bajo tierra."
        },
        resources: {
          en: ["Sandbox or soil trays", "Small sticks and toy animals", "Videos or pictures of burrows"],
          es: ["Caja de arena o bandejas de tierra", "Palitos pequeños y animales de juguete", "Videos o fotos de madrigueras"]
        },
        goals: {
          en: "Learn why animals dig underground; explore how burrows provide safety and comfort.",
          es: "Descubrir por qué los animales cavan bajo tierra; explorar cómo las madrigueras dan seguridad y comodidad."
        },
        steps: {
          en: [
            "Explore pictures and videos of burrows made by rabbits, foxes, and insects.",
            "Talk about why animals dig underground (protection, temperature control).",
            "Use sand, soil, and small sticks to create burrow models in trays.",
            "Test how strong the burrows are by gently blowing air on them or adding small weights on top."
          ],
          es: [
            "Explora fotos y videos de madrigueras hechas por conejos, zorros e insectos.",
            "Habla de por qué los animales cavan bajo tierra (protección, control de la temperatura).",
            "Usa arena, tierra y palitos pequeños para crear modelos de madrigueras en bandejas.",
            "Prueba la resistencia de las madrigueras soplando suavemente o añadiendo pequeños pesos encima."
          ]
        },
        pedagogy: {
          en: [
            "Nature-Based Learning: outdoor digging and observation.",
            "Reggio Emilia: inquiry and representation through models.",
            "Play-Based Learning: digging and hiding toys as playful engagement.",
            "Constructionism: building burrow models in trays."
          ],
          es: [
            "Aprendizaje Basado en la Naturaleza: excavación y observación al aire libre.",
            "Reggio Emilia: indagación y representación a través de modelos.",
            "Aprendizaje Basado en el Juego: cavar y esconder juguetes como juego alegre.",
            "Construccionismo: construir modelos de madrigueras en bandejas."
          ]
        }
      }
    ]
  }

);
