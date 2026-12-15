// rhythms.js
// Rhythms of Everyday Life (Ritmos de la vida cotidiana)
// Projects: Healthy Habits, Mapping Our Neighborhood, Jobs in Our Community
// Load AFTER extra-projects.js and our-senses.js. Uses push so it never overwrites other files.

window.EXTRA_PROJECTS = window.EXTRA_PROJECTS || [];
window.EXTRA_PROJECTS.push(

  /* ==========================================================
     1. HEALTHY HABITS / HÁBITOS SALUDABLES
     ========================================================== */
  {
    id: "healthy-habits",
    area: "rhythms",
    name: { en: "Healthy Habits", es: "Hábitos saludables" },
    description: {
      en: "The Healthy Habits project invites children to explore, through play, inquiry and experimentation, how to take care of themselves, others and the environment. From different approaches, children actively investigate topics such as food, movement, rest, hygiene, emotions and connection with their community. The proposal promotes autonomy, critical thinking, creativity and body awareness, integrating meaningful experiences where the environment becomes a third teacher that guides choices and discoveries.",
      es: "El proyecto “Hábitos Saludables” invita a los niños y niñas a explorar, mediante el juego, la indagación y la experimentación, cómo cuidarse a sí mismos, a los demás y al entorno. Desde los diferentes enfoques, los niños y niñas investigan de forma activa temas como la alimentación, el movimiento, el descanso, la higiene, las emociones y la conexión con su comunidad. La propuesta promueve autonomía, pensamiento crítico, creatividad y conciencia corporal, integrando experiencias significativas donde el entorno se convierte en un tercer maestro que guía elecciones y descubrimientos."
    },
    drivingQuestions: {
      en: [
        "What does my body need to feel good every day?",
        "How does food, movement, and rest help me grow strong?",
        "What can I do to take care of my health and the health of those around me?",
        "How do I find out what my body wants to tell me?",
        "How does the environment and nature influence my well-being?",
        "What habits can I practice to stay healthy and happy?"
      ],
      es: [
        "¿Qué necesita mi cuerpo para sentirse bien cada día?",
        "¿Cómo me ayuda la comida, el movimiento y el descanso a crecer fuerte?",
        "¿Qué puedo hacer para cuidar mi salud y la de quienes me rodean?",
        "¿Cómo descubro lo que mi cuerpo me quiere decir?",
        "¿Cómo influye el entorno y la naturaleza en mi bienestar?",
        "¿Qué hábitos puedo practicar para mantenerme sano y feliz?"
      ]
    },
    activities: [
      {
        title: { en: "My Living Plate: Exploring Healthy Foods", es: "“Mi Plato Vivo”: explorando alimentos saludables" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Explore fruits and vegetables by texture, color, and smell, building a small, unclassified sensory plate.",
          es: "Exploran las frutas y verduras por textura, color y olor, construyendo un pequeño plato sensorial sin clasificar formalmente."
        },
        resources: {
          en: ["Food magnets or replicas", "Sorting trays", "Plate divided by color", "Fruit and vegetable cards in Spanish and English"],
          es: ["Imanes o réplicas de alimentos", "Bandejas de clasificación", "Plato dividido por colores", "Tarjetas de frutas y verduras en español e inglés"]
        },
        goals: {
          en: "Identify healthy foods; understand the importance of a varied diet; develop bilingual classification and vocabulary.",
          es: "Identificar alimentos saludables; comprender la importancia de una alimentación variada; desarrollar clasificación y vocabulario bilingüe."
        },
        steps: {
          en: [
            "Gather real foods or replicas representing different colors and food groups.",
            "Classify foods by color, texture, and group (fruits, vegetables, proteins, grains).",
            "Build a large “Healthy Plate” on poster paper with sections for each group.",
            "Children create their own mini plates using drawings or cutouts.",
            "Extend the activity by discussing: What colors do you find in food? Which foods give your body energy? How do you decide what to put on your plate?"
          ],
          es: [
            "Reúne alimentos reales o réplicas que representen diferentes colores y grupos de alimentos.",
            "Clasifica los alimentos por color, textura y grupo (frutas, verduras, proteínas, cereales).",
            "Construye un gran plato saludable sobre cartulina, con secciones para cada grupo de alimentos.",
            "Los niños crean sus propios mini platos usando dibujos o recortes.",
            "Amplía la actividad discutiendo: ¿Qué colores encuentras en la comida? ¿Qué alimentos dan energía a tu cuerpo? ¿Cómo decides qué poner en tu plato?"
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: emergent inquiry through food classification; the environment as third teacher with colorful displays.",
            "Montessori: structured independence in sorting and building plates; sequenced materials for food groups.",
            "Play-Based Learning: joyful engagement in creating plates and discussing choices.",
            "Complementary Curriculum: compelling materials (real foods, replicas) and responsive scaffolding during classification.",
            "Bilingualism: foods labeled in two languages for cultural connection."
          ],
          es: [
            "Reggio Emilia: indagación emergente a través de la clasificación de alimentos; el ambiente como tercer maestro con exposiciones coloridas.",
            "Montessori: independencia estructurada en la clasificación y construcción de platos; materiales secuenciados para grupos alimentarios.",
            "Aprendizaje Basado en el Juego: participación alegre en la creación de platos y la discusión de elecciones.",
            "Currículo Complementario: materiales atractivos (alimentos reales, réplicas) y andamiaje receptivo durante la clasificación.",
            "Bilingüismo: etiquetar los alimentos en dos idiomas para la conexión cultural."
          ]
        }
      },
      {
        title: { en: "The Challenge of Movement", es: "“El Reto del Movimiento”" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "They can do simple crawling circuits, walk on lines, and throw large balls.",
          es: "Pueden realizar circuitos sencillos de gateo, caminar sobre líneas y lanzar pelotas grandes."
        },
        resources: {
          en: ["Hoops, strings, cones", "Music", "Simple movement posters"],
          es: ["Aros, cuerdas, conos", "Música", "Carteles de movimientos simples"]
        },
        goals: {
          en: "Promote conscious physical activity; recognize parts of the body; develop motor creativity.",
          es: "Promover actividad física consciente; reconocer partes del cuerpo; desarrollar la creatividad motriz."
        },
        steps: {
          en: [
            "Invite children to design a movement circuit using ropes, hoops, blocks, and ribbons.",
            "Sketch the circuit on paper before building it.",
            "Children take turns going through the circuit and suggest changes to make it harder or easier.",
            "Add challenges like balancing, jumping, crawling, and spinning."
          ],
          es: [
            "Invita a los niños a diseñar un circuito de movimiento usando cuerdas, aros, bloques y cintas.",
            "Dibuja el circuito en papel antes de construirlo.",
            "Los niños se turnan para recorrer el circuito y sugieren cambios para hacerlo más difícil o más fácil.",
            "Añade desafíos como mantener el equilibrio, saltar, gatear y girar."
          ]
        },
        pedagogy: {
          en: [
            "SEL (social and emotional learning): body awareness.",
            "Waldorf: rhythm and imaginative movement through body play.",
            "Reggio Emilia: the environment as third teacher; movement circuit designed by children.",
            "Play-Based Learning: choice and delight in creating and transforming circuits.",
            "Montessori: practical independence in navigating the circuit.",
            "Individual Expression: movement as a language of learning."
          ],
          es: [
            "SEL (aprendizaje social y emocional): conciencia corporal.",
            "Waldorf: ritmo y movimiento imaginativo a través del juego corporal.",
            "Reggio Emilia: el ambiente como tercer maestro; circuito de movimiento diseñado por los niños.",
            "Aprendizaje Basado en el Juego: elección y disfrute al crear y transformar circuitos.",
            "Montessori: independencia práctica al recorrer el circuito.",
            "Expresión Individual: el movimiento como lenguaje de aprendizaje."
          ]
        }
      },
      {
        title: { en: "The Magic Water Laboratory: Importance of Hydration", es: "“El Laboratorio del Agua Mágica”: importancia de la hidratación" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Explore water in trays with large cups and sponges; fill and empty. The focus is on experiencing the temperature, texture, and movement of water without complex concepts.",
          es: "Explorar agua en bandejas con vasos grandes y esponjas; llenar y vaciar. El foco está en vivenciar la temperatura, textura y movimiento del agua sin conceptos complejos."
        },
        resources: {
          en: ["Reusable bottles", "Droppers, clear containers", "Vegetable dyes", "Sponges, cotton, pipettes"],
          es: ["Botellas reutilizables", "Goteros, recipientes transparentes", "Colorantes vegetales", "Esponjas, algodón, pipetas"]
        },
        goals: {
          en: "Understand the function of water in the body; stimulate scientific curiosity; promote the habit of drinking water daily.",
          es: "Comprender la función del agua en el cuerpo; estimular la curiosidad científica; promover el hábito de beber agua diariamente."
        },
        steps: {
          en: [
            "Show two plants: one healthy and watered, one wilted and dry. Discuss how water helps plants and connect this to our bodies.",
            "Set up three experiment stations: 1) Absorption: use sponges to show how water is absorbed, like in our bodies. 2) Mixing: add natural colors to water to demonstrate how water carries nutrients. 3) Temperature: compare cold, warm, and icy water. How do they feel and taste?",
            "Children decorate their own reusable water bottles.",
            "Create a classroom Hydration Tracker Chart to mark each time they drink water."
          ],
          es: [
            "Muestra dos plantas: una sana y regada, otra marchita y seca. Habla sobre cómo el agua ayuda a las plantas y conecta esto con nuestro cuerpo.",
            "Establece tres estaciones experimentales: 1) Absorción: utiliza esponjas para mostrar cómo se absorbe el agua, como en nuestro cuerpo. 2) Mezcla: añade colores naturales al agua para demostrar cómo el agua transporta nutrientes. 3) Temperatura: compara agua fría, tibia y helada. ¿Cómo se sienten y saben?",
            "Los niños decoran sus propias botellas de agua reutilizables.",
            "Crea una tabla de seguimiento de hidratación en el aula para marcar cada vez que beban agua."
          ]
        },
        pedagogy: {
          en: [
            "Constructionism: hands-on experiments with water and color mixing.",
            "Reggio Emilia: inquiry-based exploration of water’s role in health.",
            "Montessori: sequenced steps for experiments and bottle personalization.",
            "Play-Based Learning: joyful engagement in sensory water play."
          ],
          es: [
            "Construccionismo: experimentos prácticos con la mezcla de agua y colores.",
            "Reggio Emilia: exploración basada en la indagación sobre el papel del agua en la salud.",
            "Montessori: pasos secuenciados para experimentos y personalización de botellas.",
            "Aprendizaje Basado en el Juego: participación alegre en el juego sensorial acuático."
          ]
        }
      },
      {
        title: { en: "The Guardians of Clean Hands: Self-Care and Hygiene", es: "“Los Guardianes de las Manos Limpias”: autocuidado e higiene" },
        ages: { en: "3–5 years", es: "3–5 años" },
        younger: {
          en: "Apply paint to hands, touch surfaces, and then wash them together while singing. The goal is to recognize the feeling of clean versus dirty.",
          es: "Aplicar pintura en manos, tocar superficies y luego lavarlas juntos mientras se canta. El objetivo es reconocer la sensación de limpio versus sucio."
        },
        resources: {
          en: ["Washable paint", "Liquid soap and foam", "Towels", "Magnifier or magnifying glasses"],
          es: ["Pintura lavable", "Jabón líquido y espuma", "Toallas", "Lupa o lentes de aumento"]
        },
        goals: {
          en: "Understand the importance of handwashing; learn the correct sequence of hygiene; develop daily independence.",
          es: "Comprender la importancia del lavado de manos; aprender la secuencia correcta de higiene; desarrollar independencia diaria."
        },
        steps: {
          en: [
            "Use paint or powder to represent invisible microbes on hands.",
            "Use magnifying glasses to observe details.",
            "Teach proper handwashing steps with foam and rhythmic songs.",
            "Children practice and demonstrate the technique.",
            "Extend the activity by asking: What happens to germs when we use soap and water? Why do our hands need a “bath” after playing or exploring?"
          ],
          es: [
            "Usa pintura o polvo para representar microbios invisibles en las manos.",
            "Usa lupas para observar detalles.",
            "Enseña los pasos correctos de lavado de manos con espuma y canciones rítmicas.",
            "Los niños practican y demuestran la técnica.",
            "Amplía la actividad preguntando: ¿Qué pasa con los gérmenes cuando usamos jabón y agua? ¿Por qué nuestras manos necesitan un baño después de jugar o explorar?"
          ]
        },
        pedagogy: {
          en: [
            "Montessori: practical life skills through handwashing routines.",
            "Reggio Emilia: emergent inquiry using magnifiers and foam play.",
            "Waldorf: rhythm and sensory-rich experience through songs and washing.",
            "Play-Based Learning: joyful imitation and repetition of hygiene habits."
          ],
          es: [
            "Montessori: habilidades prácticas para la vida a través de rutinas de lavado de manos.",
            "Reggio Emilia: investigación emergente usando lupas y juego con espuma.",
            "Waldorf: experiencia rica en ritmo y sensaciones a través de canciones y lavado.",
            "Aprendizaje Basado en el Juego: imitación y repetición alegre de hábitos de higiene."
          ]
        }
      },
      {
        title: { en: "Superfood Garden", es: "“Huerto de Súper alimentos”" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Plant seeds in moist cotton or soil inside clear cups to watch them germinate. Water with adult support. What do you think this little plant needs to grow strong and happy? Is it bigger, does it have more leaves, or is it a different color? What do you feel when you take care of the soil, water the plant, or touch it?",
          es: "Plantar semillas en algodón húmedo o tierra dentro de vasos transparentes para ver germinar. Regar con apoyo del adulto. ¿Qué crees que necesita esta plantita para crecer fuerte y feliz? ¿Está más grande, tiene más hojas o tiene otro color? ¿Qué sientes cuando cuidas la tierra, riegas la planta o la tocas?"
        },
        resources: {
          en: ["Small pots or recycled containers", "Soil, seeds", "Watering cans", "Labels with photos of the plants"],
          es: ["Macetas pequeñas o envases reciclados", "Tierra, semillas", "Regaderas", "Etiquetas con fotos de las plantas"]
        },
        goals: {
          en: "Understand the origin of food; encourage healthy eating habits; develop responsibility when caring for plants.",
          es: "Comprender el origen de los alimentos; fomentar hábitos de alimentación saludable; desarrollar responsabilidad al cuidar plantas."
        },
        steps: {
          en: [
            "Prepare small pots or garden space for spinach, cherry tomatoes, and herbs.",
            "Children plant seeds and water them regularly.",
            "Observe and record growth in a weekly diary with drawings or photos.",
            "Discuss how these foods help keep us healthy and strong.",
            "Extend the activity by asking: What changes do you see today in our plant? How do these foods help us feel energized? What do you feel when you care for the soil or water the plant?"
          ],
          es: [
            "Prepara macetas pequeñas o espacio de huerto para espinacas, tomates cherry y hierbas.",
            "Los niños plantan semillas y las riegan regularmente.",
            "Observa y registra el crecimiento en un diario semanal con dibujos o fotos.",
            "Hablen de cómo estos alimentos nos ayudan a mantenernos sanos y fuertes.",
            "Amplía la actividad preguntando: ¿Qué cambios ves hoy en nuestra planta? ¿Cómo nos ayudan estos alimentos a sentirnos con energía? ¿Qué sientes cuando cuidas la tierra o riegas la planta?"
          ]
        },
        pedagogy: {
          en: [
            "Constructionism: creating a collective living space.",
            "Nature-Based: outdoor experiential learning fosters ecological awareness and responsibility.",
            "Reggio Emilia: the environment as third teacher; the garden as a living lab.",
            "Montessori: structured independence in caring for plants.",
            "Play-Based Learning: joyful engagement in planting and watering."
          ],
          es: [
            "Construccionismo: crear un espacio vivo colectivo.",
            "Educación Basada en la Naturaleza: el aprendizaje experiencial al aire libre fomenta la conciencia ecológica y la responsabilidad.",
            "Reggio Emilia: el ambiente como tercer maestro; el huerto como laboratorio vivo.",
            "Montessori: independencia estructurada en el cuidado de las plantas.",
            "Aprendizaje Basado en el Juego: participación alegre en la siembra y el riego."
          ]
        }
      },
      {
        title: { en: "My Healthy Routine of the Day: Comprehensive Daily Habits", es: "“Mi Rutina Saludable del Día”: hábitos diarios integrales" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Use only three large images: eating, moving, and sleeping. They are arranged on a table or pasted on cardboard, without the need to create the clock. If you could draw your healthy day, what would you put on your clock or timeline?",
          es: "Usar solo tres imágenes grandes: comer, moverse y dormir. Se ordenan en una mesa o se pegan en una cartulina, sin necesidad de crear el reloj. Si pudieras dibujar tu “día saludable”, ¿qué pondrías en tu reloj o línea del tiempo?"
        },
        resources: {
          en: ["Visual cards", "Cardboard clock-like circles", "Hooks or clasps", "Colored pencils"],
          es: ["Tarjetas visuales", "Círculos de cartón tipo reloj", "Ganchos o broches", "Lápices de colores"]
        },
        goals: {
          en: "Identify healthy habits throughout the day; develop temporal sequences; encourage autonomy in personal routines.",
          es: "Identificar hábitos saludables a lo largo del día; desarrollar secuencias temporales; fomentar la autonomía en las rutinas personales."
        },
        steps: {
          en: [
            "Provide illustrated cards for daily healthy habits: eat breakfast, move, drink water, rest, bathe, sleep.",
            "Children arrange the cards to create a timeline of their day.",
            "Build a large “Healthy Clock” on poster paper and let children add their routines.",
            "Extend the activity by asking: What things help your body feel strong and happy? What comes first in your day: eating, playing, resting, or moving? Which activity helps you feel calm and energetic the most?"
          ],
          es: [
            "Proporciona tarjetas ilustradas para hábitos saludables diarios: desayunar, moverse, beber agua, descansar, bañarse, dormir.",
            "Los niños colocan las tarjetas para crear una línea de tiempo de su día.",
            "Construye un gran Reloj Saludable en cartulina y deja que los niños añadan sus rutinas.",
            "Amplía la actividad preguntando: ¿Qué cosas ayudan a tu cuerpo a sentirse fuerte y feliz? ¿Qué es lo primero en tu día: comer, jugar, descansar o moverte? ¿Qué actividad te ayuda más a sentirte tranquilo y enérgico?"
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: project-based inquiry; timeline and clock as collaborative artifacts.",
            "Montessori: sequenced steps for organizing routines.",
            "Play-Based Learning: choice and delight in creating healthy clocks.",
            "Individual Expression: art and storytelling as languages of learning.",
            "Optional bilingualism: vocabulary for morning-to-night routines."
          ],
          es: [
            "Reggio Emilia: indagación basada en proyectos; la línea de tiempo y el reloj como artefactos colaborativos.",
            "Montessori: pasos secuenciados para organizar rutinas.",
            "Aprendizaje Basado en el Juego: elección y disfrute al crear relojes saludables.",
            "Expresión Individual: el arte y la narración como lenguajes de aprendizaje.",
            "Bilingüismo opcional: vocabulario de rutinas de la mañana a la noche."
          ]
        }
      }
    ]
  },

  /* ==========================================================
     2. MAPPING OUR NEIGHBORHOOD / MAPEANDO NUESTRO BARRIO
     ========================================================== */
  {
    id: "mapping-our-neighborhood",
    area: "rhythms",
    name: { en: "Mapping Our Neighborhood", es: "Mapeando nuestro barrio" },
    description: {
      en: "This project helps younger children discover their community through real-life experiences and creative play. They learn who lives in their homes, explore local landmarks, and share family stories. Through routines and hands-on tasks, children develop a sense of belonging, spatial awareness, and social responsibility while practicing early language and math skills.",
      es: "Este proyecto ayuda a los niños más pequeños a descubrir su comunidad a través de experiencias reales y juegos creativos. Aprenden quién vive en sus casas, exploran lugares emblemáticos locales y comparten historias familiares. A través de rutinas y tareas prácticas, los niños desarrollan un sentido de pertenencia, conciencia espacial y responsabilidad social mientras practican habilidades tempranas de lenguaje y matemáticas."
    },
    drivingQuestions: {
      en: [
        "Who lives in our neighborhood and where do they come from?",
        "What places are important in our community and why?",
        "How do we take care of the places and people in our neighborhood?",
        "How can we show where we live and the places we visit every day?",
        "What paths do we take every day, and how can we draw them on a map?"
      ],
      es: [
        "¿Quién vive en nuestro barrio y de dónde viene?",
        "¿Qué lugares son importantes en nuestra comunidad y por qué?",
        "¿Cómo cuidamos de los lugares y la gente de nuestro barrio?",
        "¿Cómo podemos mostrar dónde vivimos y los lugares que visitamos cada día?",
        "¿Qué caminos tomamos cada día y cómo podemos dibujarlos en un mapa?"
      ]
    },
    activities: [
      {
        title: { en: "Family Interviews: Where Do We Come From?", es: "Entrevistas familiares: ¿De dónde venimos?" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Instead of formal interviews, ask families to send a photo or an object from their origin. During circle time, children share what it is and say, “This is from my family.”",
          es: "En lugar de entrevistas formales, pide a las familias que envíen una foto o un objeto de su origen. Durante el círculo, los niños comparten lo que es y dicen: “Esto es de mi familia.”"
        },
        resources: {
          en: ["Interview sheet (with pictures for younger children)", "Paper", "Crayons or colored pencils", "Country map"],
          es: ["Hoja de entrevista (con fotos para niños pequeños)", "Papel", "Crayones o lápices de colores", "Mapa del país"]
        },
        goals: {
          en: "Build cultural identity and emotional resilience by connecting family stories to classroom life; practice asking questions and listening respectfully.",
          es: "Construir la identidad cultural y la resiliencia emocional conectando las historias familiares con la vida en el aula; practicar hacer preguntas y escuchar con respeto."
        },
        steps: {
          en: [
            "Children prepare simple questions with teacher guidance.",
            "Interview family members about origins and traditions.",
            "Children draw pictures of their family composition.",
            "Share during circle time as a storytelling ritual."
          ],
          es: [
            "Los niños preparan preguntas sencillas con la guía del profesor.",
            "Entrevistan a miembros de la familia sobre orígenes y tradiciones.",
            "Los niños dibujan la composición de su familia.",
            "Comparten durante el tiempo del círculo como ritual de narración."
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: emergent inquiry through family stories; the environment as third teacher with a storytelling corner.",
            "Montessori: structured independence in preparing questions and sharing.",
            "Waldorf: rhythm and ritual in circle-time storytelling.",
            "Complementary Curriculum: compelling materials (photos, maps) and responsive scaffolding during interviews.",
            "Play-Based Learning: joyful sharing and social interaction.",
            "Making Learning Visible: document interviews and drawings for display.",
            "Bilingualism: use two languages for family names and traditions.",
            "Individual Expression: drawing and storytelling as multiple languages of learning."
          ],
          es: [
            "Reggio Emilia: indagación emergente a través de historias familiares; el ambiente como tercer maestro con un rincón de narración.",
            "Montessori: independencia estructurada al preparar preguntas y compartir.",
            "Waldorf: ritmo y ritual en la narración durante el círculo.",
            "Currículo Complementario: materiales atractivos (fotos, mapas) y andamiaje receptivo durante las entrevistas.",
            "Aprendizaje Basado en el Juego: compartir alegremente e interacción social.",
            "Hacer Visible el Aprendizaje: documentar entrevistas y dibujos para exhibición.",
            "Bilingüismo: usar dos idiomas para nombres y tradiciones familiares.",
            "Expresión Individual: dibujo y narración como múltiples lenguajes de aprendizaje."
          ]
        }
      },
      {
        title: { en: "Community Walk: Discover Landmarks", es: "Paseo comunitario: descubre puntos de interés" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Use photo cards or toy models of familiar places (church, park, CEC). Ask simple questions: “Have you been here?” “What do we do there?” Then role-play visiting these places in the classroom.",
          es: "Utiliza tarjetas fotográficas o modelos de juguetes de lugares conocidos (iglesia, parque, CEC). Haz preguntas sencillas: “¿Has estado aquí?” “¿Qué hacemos allí?” Luego haz un juego de roles visitando esos lugares en el aula."
        },
        resources: {
          en: ["Photos of landmarks for later discussion", "Safety checklist"],
          es: ["Fotos de puntos de referencia para la discusión posterior", "Lista de comprobación de seguridad"]
        },
        goals: {
          en: "Develop autonomy and responsibility through practical exploration; connect health and movement with learning.",
          es: "Desarrollar autonomía y responsabilidad mediante la exploración práctica; conectar la salud y el movimiento con el aprendizaje."
        },
        steps: {
          en: [
            "Take a short walk to observe landmarks (church, park, pharmacy, police station).",
            "Practice routines: holding hands, staying together, noticing details.",
            "Talk with the children about what they observed. Ask: Have we visited before? Are we familiar with these places? Why are these important places in our neighborhood?"
          ],
          es: [
            "Da un paseo corto para observar puntos de referencia (iglesia, parque, farmacia, comisaría de policía).",
            "Practica rutinas: tomarse de la mano, mantenerse juntos, fijarse en los detalles.",
            "Trabaja junto con los niños en su observación. Pregunta: ¿Hemos visitado antes? ¿Conocemos estos lugares? ¿Por qué son importantes estos lugares en nuestro barrio?"
          ]
        },
        pedagogy: {
          en: [
            "Nature-Based: outdoor experiential learning builds resilience and ecological awareness.",
            "Reggio Emilia: the environment as third teacher; real spaces provoke inquiry.",
            "Montessori: practical life routines (holding hands, staying together).",
            "Play-Based Learning: wonder and delight in discovering familiar places.",
            "Complementary Curriculum: explicit presentation of landmarks, following children’s interests.",
            "Making Learning Visible: document observations with photos and reflections."
          ],
          es: [
            "Basado en la Naturaleza: aprendizaje experiencial al aire libre que fomenta resiliencia y conciencia ecológica.",
            "Reggio Emilia: el ambiente como tercer maestro; los espacios reales provocan indagación.",
            "Montessori: rutinas de vida práctica (tomarse de las manos, permanecer juntos).",
            "Aprendizaje Basado en el Juego: asombro y alegría al descubrir lugares familiares.",
            "Currículo Complementario: presentación explícita de puntos de referencia, siguiendo los intereses de los niños.",
            "Hacer Visible el Aprendizaje: documentar observaciones con fotos y reflexiones."
          ]
        }
      },
      {
        title: { en: "Invite a Local Organization", es: "Invita a una organización local" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Choose an activity with hands-on sensory engagement (for example, planting seeds or simple animal care). Keep the visit short and interactive.",
          es: "Elige una actividad que implique sensorialmente de forma práctica (por ejemplo, plantar semillas o cuidar animales de forma sencilla). Mantén la visita corta e interactiva."
        },
        resources: {
          en: ["Space for group activity", "Costumes for role play, depending on the organization", "Seeds and soil"],
          es: ["Espacio para actividades grupales", "Disfraces para juegos de rol, según la organización", "Semillas y tierra"]
        },
        goals: {
          en: "Foster social responsibility and community connection; model care through role play with real helpers.",
          es: "Fomentar la responsabilidad social y la conexión comunitaria; modelar el cuidado a través del juego de roles con ayudantes reales."
        },
        steps: {
          en: [
            "Invite a cultural or environmental group to lead a hands-on activity (for example, planting or storytelling).",
            "Have children imitate roles (helper, guide) during the session.",
            "Connect to the previous activity by adding the organization to the list of landmarks."
          ],
          es: [
            "Invita a un grupo cultural o medioambiental a liderar una actividad práctica (por ejemplo, plantación o narración de cuentos).",
            "Que los niños imiten roles (ayudante, guía) durante la sesión.",
            "Conecta con actividades anteriores añadiendo la organización a la lista de puntos de referencia."
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: project-based inquiry; collaboration with community experts.",
            "Montessori: structured independence in imitating roles.",
            "Waldorf: sensory-rich, imaginative role play during the session.",
            "Play-Based Learning: active engagement through hands-on tasks.",
            "Complementary Curriculum: responsive scaffolding and compelling materials.",
            "Environment as Third Teacher: classroom transformed into a community hub."
          ],
          es: [
            "Reggio Emilia: indagación basada en proyectos; colaboración con expertos de la comunidad.",
            "Montessori: independencia estructurada al imitar roles.",
            "Waldorf: juego sensorial e imaginativo durante la sesión.",
            "Aprendizaje Basado en el Juego: participación activa mediante tareas prácticas.",
            "Currículo Complementario: andamiaje receptivo y materiales atractivos.",
            "El Ambiente como Tercer Maestro: el aula transformada en un centro comunitario."
          ]
        }
      },
      {
        title: { en: "Who Lives in My Home?", es: "¿Quién vive en mi casa?" },
        ages: { en: "3–5 years", es: "3–5 años" },
        younger: {
          en: "Provide family photos or stickers instead of detailed drawings. Children place photos on paper and point to family members, saying simple words like “Mama” or “Papa.” End with a quick “Home Gallery Walk” where children look at each other’s work and clap together.",
          es: "Proporciona fotos familiares o pegatinas en lugar de dibujos detallados. Los niños colocan fotos sobre papel y señalan a los miembros de la familia, diciendo palabras sencillas como “Mamá” o “Papá”. Termina con un rápido “Home Gallery Walk”, donde los niños miran el trabajo de los demás y aplauden juntos."
        },
        resources: {
          en: ["Paper", "Crayons, colored pencils, or markers"],
          es: ["Papel", "Crayones, lápices de colores o marcadores"]
        },
        goals: {
          en: "Anchor learning in daily life routines (home, family roles); build emotional security by sharing familiar contexts.",
          es: "Anclar el aprendizaje en las rutinas diarias (hogar, roles familiares); construir seguridad emocional compartiendo contextos familiares."
        },
        steps: {
          en: [
            "Children draw their homes and name family members.",
            "Hold a conversation about family members and roles.",
            "Share drawings in a “home gallery” ritual."
          ],
          es: [
            "Los niños dibujan sus hogares y nombran a los miembros de la familia.",
            "Organiza una conversación sobre los miembros de la familia y sus roles.",
            "Comparte los dibujos en un ritual de galería en casa."
          ]
        },
        pedagogy: {
          en: [
            "Montessori: prepared environment for drawing and naming family members.",
            "Reggio Emilia: emergent narrative through home stories.",
            "Waldorf: rhythm and ritual in the shared “home gallery.”",
            "Individual Expression: art and conversation as languages of learning.",
            "Making Learning Visible: display drawings in a gallery format."
          ],
          es: [
            "Montessori: ambiente preparado para dibujar y nombrar a los miembros de la familia.",
            "Reggio Emilia: narrativa emergente a través de historias del hogar.",
            "Waldorf: ritmo y ritual en la “galería del hogar” compartida.",
            "Expresión Individual: arte y conversación como lenguajes de aprendizaje.",
            "Hacer Visible el Aprendizaje: exhibir dibujos en formato de galería."
          ]
        }
      },
      {
        title: { en: "Build a Community Map", es: "Crea un mapa comunitario" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Create a floor map with tape in the classroom. Children place toy houses, trees, and landmarks, then walk along the “streets” and travel from place to place.",
          es: "Crea un mapa de la planta del aula con cinta adhesiva. Los niños colocan casas de juguete, árboles y puntos de referencia, y caminan por las calles y “viajan” de un lugar a otro."
        },
        resources: {
          en: ["Poster board", "Colored paper, markers", "Recycled materials (bottles, cardboard, etc.)", "Costumes for role play, depending on the organization"],
          es: ["Cartulina", "Papel de colores, marcadores", "Materiales reciclados (botellas, cartón, etc.)", "Disfraces para juegos de rol, según la organización"]
        },
        goals: {
          en: "Practice collaboration and responsibility through a shared project; connect spatial awareness to real-life places children visit daily.",
          es: "Practicar la colaboración y la responsabilidad a través de un proyecto compartido; conectar la conciencia espacial con lugares reales que los niños visitan a diario."
        },
        steps: {
          en: [
            "Create a large map on poster paper.",
            "Draw a sketch of the map based on the children’s observations and previous activities. Add homes, church, park, Pascual Bravo, CEC, and other landmarks.",
            "Children locate their own house and add drawings.",
            "Have children imagine stories that take place on the map and role-play them.",
            "Extend the activity by keeping a living map and continuing to add places."
          ],
          es: [
            "Crea un mapa grande en cartulina.",
            "Dibuja un boceto del mapa basado en las observaciones de los niños y en actividades previas. Añade viviendas, iglesia, parque, Pascual Bravo, CEC y otros lugares emblemáticos.",
            "Los niños ubican su propia casa y añaden dibujos.",
            "Que los niños imaginen historias que transcurren en el mapa y hagan juegos de roles.",
            "Extiende la actividad manteniendo un mapa vivo donde se sigan añadiendo lugares."
          ]
        },
        pedagogy: {
          en: [
            "Constructionism: children learn by making and creating meaningful artifacts.",
            "Reggio Emilia: collaborative map-making as project-based inquiry.",
            "Montessori: sequenced steps for spatial organization.",
            "Play-Based Learning: role play and storytelling on the map spark joy.",
            "Environment as Third Teacher: map displayed as a living document.",
            "Making Learning Visible: document additions and changes over time."
          ],
          es: [
            "Construccionismo: los niños aprenden creando artefactos significativos.",
            "Reggio Emilia: creación colaborativa de mapas como indagación basada en proyectos.",
            "Montessori: pasos secuenciados para la organización espacial.",
            "Aprendizaje Basado en el Juego: el juego de roles y la narración en el mapa despiertan alegría.",
            "El Ambiente como Tercer Maestro: el mapa exhibido como documento vivo.",
            "Hacer Visible el Aprendizaje: documentar adiciones y cambios a lo largo del tiempo."
          ]
        }
      },
      {
        title: { en: "Where We Come From Corner", es: "“De dónde venimos”: rincón de esquina" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Display flags and photos at child’s eye level. Add a daily ritual: children greet the corner or point to their family’s flag during the morning routine.",
          es: "Exhibe banderas y fotos a la altura de los ojos del niño. Añade un ritual diario: los niños saludan en la esquina o señalan la bandera de su familia durante la rutina matutina."
        },
        resources: {
          en: ["Map of Colombia (or of the world or a continent, depending on the children)", "Flags, photos, and symbols brought by families"],
          es: ["Mapa de Colombia (puede ser del mundo o de un continente, según los niños)", "Banderas, fotos y símbolos traídos por las familias"]
        },
        goals: {
          en: "Celebrate diversity and build empathy through shared rituals; reinforce routines of caring for classroom displays.",
          es: "Celebrar la diversidad y fomentar la empatía a través de rituales compartidos; reforzar las rutinas de cuidado de las exposiciones en el aula."
        },
        steps: {
          en: [
            "Children bring objects that represent where their families come from (flags, photos, symbols, etc.).",
            "Use the country map to place those objects in the classroom.",
            "Children maintain the corner as part of the daily care routine."
          ],
          es: [
            "Que los niños traigan objetos que representen de dónde vienen sus familias (banderas, fotos, símbolos, etc.).",
            "Utiliza el mapa del país para colocar esos objetos en el aula.",
            "Que los niños mantengan la esquina como parte de la rutina diaria de cuidado."
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: the environment as third teacher; the cultural corner invites inquiry.",
            "Montessori: structured independence in maintaining the space.",
            "Waldorf: ritual care of the corner builds rhythm and responsibility.",
            "Complementary Curriculum: compelling materials (flags, photos) and responsive scaffolding.",
            "Individual Expression: children choose objects that represent identity."
          ],
          es: [
            "Reggio Emilia: el ambiente como tercer maestro; el rincón cultural invita a la indagación.",
            "Montessori: independencia estructurada en el mantenimiento del espacio.",
            "Waldorf: el cuidado ritual del rincón construye ritmo y responsabilidad.",
            "Currículo Complementario: materiales atractivos (banderas, fotos) y andamiaje receptivo.",
            "Expresión Individual: los niños eligen objetos que representan su identidad."
          ]
        }
      }
    ]
  },

  /* ==========================================================
     3. JOBS IN OUR COMMUNITY / EMPLEOS EN NUESTRA COMUNIDAD
     ========================================================== */
  {
    id: "jobs-in-our-community",
    area: "rhythms",
    name: { en: "Jobs in Our Community", es: "Empleos en nuestra comunidad" },
    description: {
      en: "Starting with the university, this project introduces children to the people and roles that make daily life work. Through activities like meeting helpers, role play, exploring tools, reading stories, mapping jobs, and discovering STEAM careers, children learn how different jobs contribute to learning, safety, and care. These experiences build curiosity, autonomy, and social-emotional skills through hands-on, playful engagement.",
      es: "Utilizando la universidad como punto de partida, los niños exploran diferentes roles en la comunidad a través de historias y experiencias interactivas que destacan cómo las personas contribuyen a la vida diaria."
    },
    drivingQuestions: {
      en: [
        "Who helps us in our community every day, and what do they do?",
        "What jobs are at the university?",
        "Why do people come to the university? How does the university make learning possible?",
        "Why do people need tools for their jobs? Why are tools important?",
        "How do jobs in our community help us stay healthy, safe, and learning?",
        "How do people choose their jobs? What kinds of jobs exist? Why are different jobs important?"
      ],
      es: [
        "¿Quién nos ayuda en nuestra comunidad cada día y qué hacen?",
        "¿Qué trabajos hay en la universidad?",
        "¿Por qué viene la gente a la universidad? ¿Cómo hace posible la universidad el aprendizaje?",
        "¿Por qué necesitan las herramientas para su trabajo? ¿Por qué son importantes las herramientas?",
        "¿Cómo nos ayudan los empleos en nuestra comunidad a mantenernos sanos, seguros y aprendiendo?",
        "¿Cómo eligen las personas sus trabajos? ¿Qué tipos de trabajos existen? ¿Por qué son importantes los diferentes trabajos?"
      ]
    },
    activities: [
      {
        title: { en: "Who Helps Us at the University?", es: "¿Quién nos ayuda en la universidad?" },
        ages: { en: "3–5 years", es: "3–5 años" },
        younger: {
          en: "Use photo cards and simple greetings like “Hello!” instead of full questions.",
          es: "Usa tarjetas con fotos y saludos sencillos como “¡Hola!” en lugar de preguntas completas."
        },
        resources: {
          en: ["Photos of university staff", "Question cards"],
          es: ["Fotos del personal universitario", "Tarjetas de preguntas"]
        },
        goals: {
          en: "Build awareness of community helpers and their roles; foster respect and gratitude for people who care for our spaces; encourage social interaction and confidence in asking questions.",
          es: "Crear conciencia sobre los ayudantes comunitarios y sus roles; fomentar el respeto y la gratitud hacia las personas que cuidan nuestros espacios; fomentar la interacción social y la confianza para hacer preguntas."
        },
        steps: {
          en: [
            "Show photos of staff (security, gardener, cafeteria worker) at Pascual Bravo.",
            "Invite one helper to visit and greet the children.",
            "Ask simple questions: “What do you do?” “What tools do you use?”"
          ],
          es: [
            "Muestra fotos del personal de la institución (seguridad, jardinero, trabajador de cafetería) en Pascual Bravo.",
            "Invita a un ayudante a visitar y saludar a los niños.",
            "Haz preguntas sencillas: “¿A qué te dedicas?” “¿Qué herramientas usas?”"
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: emergent inquiry through real-world connections; the environment as third teacher when helpers visit.",
            "Montessori: structured independence in greeting and asking questions.",
            "Play-Based Learning: joyful social interaction and curiosity about roles.",
            "Complementary Curriculum: compelling materials (photos, tools) and responsive scaffolding during Q&A.",
            "Making Learning Visible: document visits with photos and children’s reflections."
          ],
          es: [
            "Reggio Emilia: indagación emergente a través de conexiones con el mundo real; el ambiente como tercer maestro cuando los ayudantes visitan.",
            "Montessori: independencia estructurada al saludar y hacer preguntas.",
            "Aprendizaje Basado en el Juego: interacción social alegre y curiosidad sobre los roles.",
            "Currículo Complementario: materiales atractivos (fotos, herramientas) y andamiaje receptivo durante preguntas y respuestas.",
            "Hacer Visible el Aprendizaje: documentar las visitas con fotos y reflexiones de los niños."
          ]
        }
      },
      {
        title: { en: "Dress Up and Role Play", es: "Disfrazarse y hacer juegos de roles" },
        ages: { en: "2–5 years", es: "2–5 años" },
        younger: {
          en: "Keep props simple and allow free play without structured roles.",
          es: "Para los más pequeños, mantén los accesorios sencillos y permite el juego libre sin roles estructurados."
        },
        resources: {
          en: ["Hats", "Badges", "Toy tools (broom, notebook, stethoscope, computer, etc.)"],
          es: ["Sombreros", "Insignias", "Herramientas de juguete (escoba, cuaderno, estetoscopio, ordenador, etc.)"]
        },
        goals: {
          en: "Develop autonomy and imagination through imitation; practice social-emotional skills like turn-taking and empathy; connect routines (cleaning, teaching) to real-life jobs.",
          es: "Desarrollar autonomía e imaginación mediante la imitación; practicar habilidades socioemocionales como respetar el turno y la empatía; conectar rutinas (limpieza, enseñanza) con trabajos reales."
        },
        steps: {
          en: [
            "Set up a dramatic play area with hats, badges, and toy tools.",
            "Model a role (professor, gardener, nurse).",
            "Let children choose roles and act out routines."
          ],
          es: [
            "Monta un área de juego dramático con sombreros, insignias y herramientas de juguete.",
            "Modela un rol (profesor, jardinero, enfermero).",
            "Deja que los niños elijan los roles y representen rutinas."
          ]
        },
        pedagogy: {
          en: [
            "Waldorf: imaginative play and rhythm through repeated role-playing.",
            "Reggio Emilia: project-based inquiry; children explore roles through props.",
            "Play-Based Learning: choice and delight in selecting roles and acting out routines.",
            "Montessori: prepared environment with sequenced materials for independence.",
            "Individual Expression: acting and movement as languages of learning."
          ],
          es: [
            "Waldorf: juego imaginativo y ritmo mediante la repetición de roles.",
            "Reggio Emilia: indagación basada en proyectos; los niños exploran roles con accesorios.",
            "Aprendizaje Basado en el Juego: elección y disfrute al seleccionar roles y actuar rutinas.",
            "Montessori: ambiente preparado con materiales secuenciados para la independencia.",
            "Expresión Individual: actuación y movimiento como lenguajes de aprendizaje."
          ]
        }
      },
      {
        title: { en: "Story Time About Jobs", es: "Hora del cuento sobre los trabajos" },
        ages: { en: "2–5 years", es: "2–5 años" },
        younger: {
          en: "Use short, repetitive phrases and invite children to point to pictures or mimic actions. Focus on books about a single job (police, doctor, engineer, etc.).",
          es: "Utiliza frases cortas y repetitivas e invita a los niños a señalar imágenes o imitar acciones. Concéntrate en libros sobre un solo trabajo (policía, médico, ingeniero, etc.)."
        },
        resources: {
          en: ["Board books or picture books about jobs, with special emphasis on STEAM careers"],
          es: ["Libros de cartón o libros ilustrados sobre trabajos, con especial énfasis en las carreras STEAM"]
        },
        goals: {
          en: "Build vocabulary and comprehension through shared reading; introduce diversity in jobs and routines; encourage listening and participation in group rituals.",
          es: "Ampliar el vocabulario y la comprensión mediante la lectura compartida; introducir la diversidad en los trabajos y rutinas; fomentar la escucha y la participación en rituales grupales."
        },
        steps: {
          en: [
            "Read a picture book about helpers or STEAM careers.",
            "Pause to point at pictures and name jobs.",
            "Ask: “What job would you like to try?”"
          ],
          es: [
            "Lee un libro ilustrado sobre ayudantes o carreras STEAM.",
            "Pausa para señalar imágenes y nombrar trabajos.",
            "Pregunta: “¿Qué trabajo te gustaría probar?”"
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: emergent dialogue during shared reading.",
            "Waldorf: rhythm and sensory-rich experience through storytelling.",
            "Play-Based Learning: joyful engagement and imagination sparked by stories.",
            "Complementary Curriculum: explicit presentation and scaffolding through questions."
          ],
          es: [
            "Reggio Emilia: diálogo emergente durante la lectura compartida.",
            "Waldorf: ritmo y experiencia sensorial rica a través de la narración.",
            "Aprendizaje Basado en el Juego: participación alegre e imaginación despertada por las historias.",
            "Currículo Complementario: presentación explícita y andamiaje mediante preguntas."
          ]
        }
      },
      {
        title: { en: "Tools and Task Exploration", es: "Herramientas y exploración de tareas" },
        ages: { en: "3–5 years", es: "3–5 años" },
        younger: {
          en: "Focus on touching and naming rather than guessing functions.",
          es: "Céntrate en tocar y nombrar en lugar de adivinar funciones."
        },
        resources: {
          en: ["Toy tools (watering can, keyboard, binoculars, measuring tape, drill, etc.)"],
          es: ["Herramientas de juguete (regadera, teclado, prismáticos, cinta métrica, taladro, etc.)"]
        },
        goals: {
          en: "Connect practical life skills with curiosity and sensory learning; develop fine motor skills and problem-solving; encourage naming and matching tools to jobs.",
          es: "Conectar habilidades prácticas para la vida con la curiosidad y el aprendizaje sensorial; desarrollar habilidades motoras finas y resolución de problemas; fomentar la denominación y la asociación de herramientas con los trabajos."
        },
        steps: {
          en: [
            "Display safe tools or replicas.",
            "Let children touch and name each item.",
            "Match tools to jobs using photo cards."
          ],
          es: [
            "Muestra herramientas o réplicas seguras.",
            "Deja que los niños toquen y nombren cada objeto.",
            "Empareja herramientas con trabajos usando tarjetas con fotos."
          ]
        },
        pedagogy: {
          en: [
            "Montessori: practical life skills through real tools and structured independence.",
            "Constructionism: hands-on exploration of artifacts to build understanding.",
            "Play-Based Learning: active engagement and wonder in matching tools to jobs.",
            "Reggio Emilia: the environment as third teacher with an organized tool display.",
            "Making Learning Visible: document matches and discussions for portfolios."
          ],
          es: [
            "Montessori: habilidades prácticas de vida con herramientas reales e independencia estructurada.",
            "Construccionismo: exploración práctica de artefactos para construir comprensión.",
            "Aprendizaje Basado en el Juego: participación activa y asombro al relacionar herramientas con trabajos.",
            "Reggio Emilia: el ambiente como tercer maestro con una exhibición organizada de herramientas.",
            "Hacer Visible el Aprendizaje: documentar coincidencias y discusiones para portafolios."
          ]
        }
      },
      {
        title: { en: "STEAM Career Exploration", es: "Exploración de carreras en STEAM" },
        ages: { en: "4–5 years", es: "4–5 años" },
        younger: {
          en: "Simplify tasks to color mixing or stacking blocks.",
          es: "Simplifica las tareas a mezclar colores o apilar bloques."
        },
        resources: {
          en: ["Simple experiment materials, depending on the focus"],
          es: ["Materiales experimentales simples, según el enfoque"]
        },
        goals: {
          en: "Introduce science and engineering roles through hands-on experiences; foster curiosity and confidence in trying new tasks; connect learning to real-world innovation.",
          es: "Introducir roles en ciencia e ingeniería mediante experiencias prácticas; fomentar la curiosidad y la confianza para probar nuevas tareas; conectar el aprendizaje con la innovación real."
        },
        steps: {
          en: [
            "Invite an engineer or lab technician for a simple demonstration (color mixing, building blocks). If possible, organize a visit to one of the Pascual Bravo labs.",
            "Children engage in specific tasks with guidance from the hosts.",
            "Talk about what scientists and engineers do. Invite children to ask: What do you do every day? How does your job help other people? What kinds of tools do you use? Do you work with other people?"
          ],
          es: [
            "Invita a un ingeniero o técnico de laboratorio para una demostración sencilla (mezcla de colores, bloques de construcción). Si es posible, organiza una visita a uno de los laboratorios de Pascual Bravo.",
            "Los niños realizan tareas concretas con la guía de los anfitriones.",
            "Habla de lo que hacen científicos e ingenieros. Invita a los niños a formular preguntas: ¿Qué haces cada día? ¿Cómo ayuda tu trabajo a los demás? ¿Qué tipo de herramientas usas? ¿Trabajas con otras personas?"
          ]
        },
        pedagogy: {
          en: [
            "Reggio Emilia: project-based inquiry; collaboration with experts.",
            "Constructionism: learning by making and experimenting during demonstrations.",
            "Play-Based Learning: joyful imitation of scientific tasks.",
            "Complementary Curriculum: compelling materials and responsive scaffolding during lab visits.",
            "Environment as Third Teacher: labs and maker spaces provoke inquiry.",
            "Honoring Choice and Agency: children ask their own questions about careers."
          ],
          es: [
            "Reggio Emilia: indagación basada en proyectos; colaboración con expertos.",
            "Construccionismo: aprender haciendo y experimentando durante las demostraciones.",
            "Aprendizaje Basado en el Juego: imitación alegre de tareas científicas.",
            "Currículo Complementario: materiales atractivos y andamiaje receptivo durante las visitas al laboratorio.",
            "El Ambiente como Tercer Maestro: laboratorios y espacios de creación provocan la indagación.",
            "Honrar la Elección y la Agencia: los niños hacen sus propias preguntas sobre las carreras."
          ]
        }
      },
      {
        title: { en: "Different Kinds of Jobs", es: "Diferentes tipos de trabajos" },
        ages: { en: "3–5 years", es: "3–5 años" },
        younger: {
          en: "Use fewer cards (2–3 jobs at a time), focus on naming and pointing rather than matching, encourage imitation (“Can you pretend to water like the gardener?”), and keep sessions short and repeat them often for routine learning.",
          es: "Usa menos tarjetas (2–3 trabajos a la vez), céntrate en nombrar y señalar en lugar de emparejar, fomenta la imitación preguntando “¿Puedes fingir que riegas como el jardinero?” y mantén las sesiones cortas, repitiéndolas a menudo para el aprendizaje rutinario."
        },
        resources: {
          en: ["Job cards with pictures (teacher, gardener, engineer, nurse, chef, doctor)", "Tool cards or safe replicas (watering can, notebook, stethoscope, wrench, pans, etc.)", "Large mat or table for sorting"],
          es: ["Tarjetas de trabajo con fotos (profesor, jardinero, ingeniero, enfermero, chef, médico)", "Tarjetas de herramientas o réplicas seguras (regadera, cuaderno, estetoscopio, llave inglesa, sartenes, etc.)", "Esterilla o mesa grande para clasificar"]
        },
        goals: {
          en: "Build awareness of diverse jobs and their functions; develop language skills by naming jobs and tools; foster social-emotional learning through discussion and role play; encourage autonomy and confidence in making choices.",
          es: "Fomentar la conciencia sobre la diversidad de empleos y sus funciones; desarrollar habilidades lingüísticas nombrando trabajos y herramientas; fomentar el aprendizaje socioemocional a través de la discusión y el juego de roles; fomentar la autonomía y la confianza al tomar decisiones."
        },
        steps: {
          en: [
            "Show children a set of job cards and name each job.",
            "Display tool cards and ask: “Which tool goes with this job?”",
            "Let children match jobs to tools on the mat.",
            "After matching, talk about what each person does and why their job is important.",
            "Possible extension: add role play where children pretend to use the tool like the worker."
          ],
          es: [
            "Muestra a los niños un conjunto de tarjetas de trabajo y nombra cada trabajo.",
            "Muestra tarjetas de herramientas y pregunta: “¿Qué herramienta va con este trabajo?”",
            "Deja que los niños emparejen trabajos con herramientas sobre la esterilla.",
            "Después de emparejar, habla sobre lo que hace cada persona y por qué su trabajo es importante.",
            "Posible extensión: añade juegos de roles en los que los niños fingen usar la herramienta como lo haría la persona."
          ]
        },
        pedagogy: {
          en: [
            "Montessori: sequenced matching of cards and tools for independence.",
            "Play-Based Learning: choice and delight in matching and role play.",
            "Reggio Emilia: emergent inquiry through discussion of why jobs matter.",
            "Individual Expression: children share preferences and reasons for liking jobs.",
            "Making Learning Visible: display matched cards and photos of role play."
          ],
          es: [
            "Montessori: secuenciación de tarjetas y herramientas para la independencia.",
            "Aprendizaje Basado en el Juego: elección y disfrute al emparejar y jugar roles.",
            "Reggio Emilia: indagación emergente mediante la discusión sobre la importancia del trabajo.",
            "Expresión Individual: los niños comparten preferencias y razones para gustarles los trabajos.",
            "Hacer Visible el Aprendizaje: exhibir tarjetas emparejadas y fotos del juego de roles."
          ]
        }
      },
      {
        title: { en: "Map of the Community and Different Types of Jobs", es: "Mapa de la comunidad y los diferentes tipos de empleos" },
        ages: { en: "3–5 years", es: "3–5 años" },
        younger: {
          en: "Create a floor map with tape and toy buildings for hands-on play.",
          es: "Crea un mapa del suelo con cinta adhesiva y edificios de juguete para el juego práctico."
        },
        resources: {
          en: ["Large poster board or kraft paper", "Pictures of jobs and places", "Toy figures that represent different careers"],
          es: ["Cartulina grande o papel kraft", "Fotos de trabajos y lugares", "Figuras de juguete que representan diferentes carreras"]
        },
        goals: {
          en: "Build spatial awareness and connect jobs to real-life locations; encourage collaboration and shared responsibility; develop early math and geography concepts.",
          es: "Desarrollar la conciencia espacial y conectar los empleos con ubicaciones reales; fomentar la colaboración y la responsabilidad compartida; desarrollar conceptos iniciales de matemáticas y geografía."
        },
        steps: {
          en: [
            "Draw a large map on poster paper or on the floor with tape. The focus can be the community, connecting with previous projects, or the city, country, etc. It can include the locations of landmarks and the placement of people in those places.",
            "Add pictures of places to the map: homes, university, clinics, fire department, and other workplaces.",
            "Talk about the different jobs the children have been learning about in other university activities, STEAM careers, etc., and have children think about where those people work."
          ],
          es: [
            "Dibuja un mapa grande en cartulina o papel kraft, o en el suelo con cinta adhesiva. El enfoque puede estar en la comunidad, conectando con proyectos anteriores, o en la ciudad, el país, etc. Puede incluir la ubicación de los lugares emblemáticos y la colocación de personas en esos lugares.",
            "Añade imágenes de lugares al mapa: casas, la universidad, clínicas, la estación de bomberos y otros lugares de trabajo.",
            "Habla sobre los diferentes trabajos que han aprendido en otras actividades de la universidad, sobre las carreras STEAM, etc., y pide a los niños que piensen en los lugares donde trabajan esas personas."
          ]
        },
        pedagogy: {
          en: [
            "Constructionism: children create a meaningful artifact, a community map.",
            "Reggio Emilia: collaborative project-based inquiry connecting jobs to places.",
            "Montessori: sequenced steps for spatial organization and mapping.",
            "Play-Based Learning: role play and storytelling on the map spark joy.",
            "Environment as Third Teacher: map displayed as a living document for ongoing learning.",
            "Making Learning Visible: document additions and changes over time."
          ],
          es: [
            "Construccionismo: los niños crean un artefacto significativo, un mapa comunitario.",
            "Reggio Emilia: proyecto colaborativo basado en la indagación que conecta trabajos con lugares.",
            "Montessori: pasos secuenciados para la organización espacial y el mapeo.",
            "Aprendizaje Basado en el Juego: el juego de roles y la narración en el mapa despiertan alegría.",
            "El Ambiente como Tercer Maestro: el mapa se exhibe como documento vivo para el aprendizaje continuo.",
            "Hacer Visible el Aprendizaje: documentar adiciones y cambios a lo largo del tiempo."
          ]
        }
      }
    ]
  }

);
