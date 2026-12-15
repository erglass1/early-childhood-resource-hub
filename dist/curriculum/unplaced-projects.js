// unplaced-projects.js
// Projects in the PDF that have descriptions only (no activities yet).
// They show as "For future development" until activities are added.
// Each project's area is my placement. To move one, change its "area" value.
// Load AFTER extra-projects.js. Uses push so it never overwrites other files.

window.EXTRA_PROJECTS = window.EXTRA_PROJECTS || [];
window.EXTRA_PROJECTS.push(

  {
    id: "why-we-sleep",
    area: "rhythms",
    name: { en: "Why We Sleep", es: "Por qué dormimos" },
    description: {
      en: "Children learn why rest is important for humans and other creatures, exploring different bedtime routines, how other animals sleep, and what sleep does for our brains and bodies.",
      es: "Los niños aprenden por qué el descanso es importante para los humanos y otras criaturas, explorando diferentes rutinas antes de dormir, cómo duermen otros animales y qué hace el sueño por nuestro cerebro y nuestro cuerpo."
    },
    future: true,
    activities: []
  },

  {
    id: "helping-and-healing",
    area: "rhythms",
    name: { en: "Helping and Healing", es: "Ayuda y sanación" },
    description: {
      en: "Working together to discover how people care for one another, children will build empathy and an understanding of responsible caregiving through dramatic play and real-world examples.",
      es: "Trabajando juntos para descubrir cómo las personas se cuidan mutuamente, los niños desarrollarán empatía y comprensión del cuidado responsable a través de juegos dramáticos y ejemplos reales."
    },
    future: true,
    activities: []
  },

  {
    id: "reduce-reuse-recycle",
    area: "caring",
    name: { en: "Reduce, Reuse, Recycle", es: "Reducir, reutilizar, reciclar" },
    description: {
      en: "Learn how recycling and reusing materials helps care for the Earth through creative projects that prioritize recycled, found, and reused objects and materials.",
      es: "Descubre cómo reciclar y reutilizar materiales ayuda a cuidar la Tierra a través de proyectos creativos que priorizan objetos y materiales reciclados, encontrados y reutilizados."
    },
    future: true,
    activities: []
  },

  {
    id: "forest-trails",
    area: "caring",
    name: { en: "Forest Trails", es: "Senderos forestales" },
    description: {
      en: "Together, we will explore forest environments by observing plants, trees, bugs, and animals in their natural habitats to build curiosity and respect for nature.",
      es: "Juntos, exploraremos los entornos forestales observando plantas, árboles, insectos y animales en sus hábitats naturales para fomentar la curiosidad y el respeto por la naturaleza."
    },
    future: true,
    activities: []
  },

  {
    id: "changing-landscapes",
    area: "patterns",
    name: { en: "Changing Landscapes", es: "Paisajes cambiantes" },
    description: {
      en: "The Earth did not always look this way. Together, we will explore how wind, water, lava, earthquakes, and other natural phenomena shape and mold our landscape into things like hills, valleys, mountains, and oceans.",
      es: "La Tierra no siempre tuvo ese aspecto. Juntos, exploraremos cómo el viento, el agua, la lava, los terremotos y otros fenómenos naturales moldean nuestro paisaje en cosas como colinas, valles, montañas y océanos."
    },
    future: true,
    activities: []
  },

  {
    id: "cause-and-effect-in-motion",
    area: "patterns",
    name: { en: "Cause and Effect in Motion!", es: "¡Causa y efecto en movimiento!" },
    description: {
      en: "Design playful chain-reaction contraptions that show how one action leads to another, encouraging creativity and an understanding of cause and effect.",
      es: "Diseña artilugios de reacción en cadena lúdicos que muestren cómo una acción conduce a otra, fomentando la creatividad y la comprensión de la causa y el efecto."
    },
    future: true,
    activities: []
  },

  {
    id: "playing-with-shadows",
    area: "design",
    name: { en: "Playing with Shadows", es: "Jugando con las sombras" },
    description: {
      en: "Through art and dramatic play, children will experiment with light and objects to create shadows and patterns.",
      es: "A través del arte y el juego dramático, los niños experimentarán con la luz y los objetos para crear sombras y patrones."
    },
    future: true,
    activities: []
  },

  {
    id: "art-in-public-spaces",
    area: "design",
    name: { en: "Art in Public Spaces", es: "Arte en espacios públicos" },
    description: {
      en: "Children collaborate to create large-scale art, learning how murals, sculptures, and graffiti can tell stories and transform spaces.",
      es: "Los niños colaboran para crear arte a gran escala, aprendiendo cómo los murales, las esculturas y los grafitis pueden contar historias y transformar espacios."
    },
    future: true,
    activities: []
  },

  {
    id: "culture-of-the-metro",
    area: "communities",
    name: { en: "Culture of the Metro", es: "Cultura del Metro" },
    description: {
      en: "Children discover that Medellín’s Metro is more than transportation. It is a symbol of civic pride and respect. Through stories, art, and role-play, they learn about the Metro’s values of courtesy, care for public spaces, and community responsibility, discovering how these traditions shape everyday life in the city.",
      es: "Los niños descubren que el Metro de Medellín es mucho más que transporte. Es un símbolo de orgullo cívico y respeto. A través de historias, arte y juegos de rol, aprenden sobre los valores del Metro: la cortesía, el cuidado de los espacios públicos y la responsabilidad comunitaria, descubriendo cómo estas tradiciones moldean la vida cotidiana en la ciudad."
    },
    future: true,
    activities: []
  },

  {
    id: "family-traditions",
    area: "communities",
    name: { en: "Family Traditions", es: "Tradiciones familiares" },
    description: {
      en: "Children learn about customs and celebrations that families share across generations. Through stories, artifacts, music, and cooking, they explore traditions from their own families, discovering how these practices express love, identity, and cultural roots.",
      es: "Los niños aprenden sobre costumbres y celebraciones que las familias comparten a través de generaciones. A través de historias, artefactos, música y cocina, exploran tradiciones de sus propias familias, descubriendo cómo estas prácticas expresan amor, identidad y raíces culturales."
    },
    future: true,
    activities: []
  },

  {
    id: "once-upon-a-time",
    area: "storytelling",
    name: { en: "Once Upon a Time…", es: "Érase una vez..." },
    description: {
      en: "Beginning with the statement “once upon a time...”, the group will construct a collective story that can be written, drawn, performed, and expanded upon over time.",
      es: "Comenzando con la frase “Érase una vez...”, el grupo construirá una historia colectiva que podrá escribirse, dibujarse, representarse y ampliarse con el tiempo."
    },
    future: true,
    activities: []
  }

);
