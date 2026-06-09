// =========================================
// SETUP INICIAL
// =========================================



// la estructura de posts es la siguiente para que lo tengan en cuenta

// posts
{
  _id: ObjectId("..."),
  titulo: String,
  contenido: String,
  autor: {
    nombre: String,
    email: String,
    pais: String
  },
  categoria: String, // "tecnologia", "deportes", "entretenimiento", "educacion"
  tags: [String],
  fecha_creacion: ISODate("2025-10-01"),
  visualizaciones: Number,
  likes: Number,
  publicado: Boolean,
  comentarios: [
    {
      usuario: String,
      texto: String,
      fecha: ISODate("2025-10-02"),
      likes: Number
    }
  ]
}


// la estrcutura de peliculas es la siguiente:

// peliculas
{
  _id: ObjectId("..."),
  titulo: String,
  titulo_original: String,
  anio: Number,
  duracion_minutos: Number,
  generos: [String],
  director: {
    nombre: String,
    nacionalidad: String
  },
  actores: [String],
  idioma: String,
  pais_produccion: String,
  calificacion: Number, // 0-10
  votos: Number,
  premios: [
    {
      nombre: String,
      categoria: String,
      anio: Number
    }
  ],
  presupuesto_millones: Number,
  recaudacion_millones: Number,
  disponible_streaming: Boolean,
  plataformas: [String],
  fecha_estreno: ISODate("...")
}


// Data de prueba. Deben poder cargarla dentro de su shell de la manera que deseen....
// Lo importante es que carguen bien toda la data. Ese es primer paso del parcial

data_posts = [
  {
    titulo: "Introducción a MongoDB y Bases de Datos NoSQL",
    contenido: "MongoDB es una base de datos NoSQL orientada a documentos que almacena datos en formato JSON. Es ideal para aplicaciones modernas que requieren escalabilidad y flexibilidad en el esquema de datos.",
    autor: {
      nombre: "Juan Pérez",
      email: "juan.perez@email.com",
      pais: "Argentina"
    },
    categoria: "tecnologia",
    tags: ["mongodb", "nosql", "bases de datos", "programacion"],
    fecha_creacion: ISODate("2025-09-15"),
    visualizaciones: 1520,
    likes: 245,
    publicado: true,
    comentarios: [
      {
        usuario: "María López",
        texto: "Excelente explicación, muy clara y concisa",
        fecha: ISODate("2025-09-16"),
        likes: 12
      },
      {
        usuario: "Carlos Gómez",
        texto: "Me ayudó mucho para mi proyecto universitario",
        fecha: ISODate("2025-09-17"),
        likes: 8
      }
    ]
  },
  {
    titulo: "Los Mejores Goles de la Champions League 2025",
    contenido: "Repasamos los goles más espectaculares de la temporada actual de la UEFA Champions League, con jugadas increíbles y definiciones magistrales.",
    autor: {
      nombre: "Roberto Martínez",
      email: "roberto.m@deportes.com",
      pais: "España"
    },
    categoria: "deportes",
    tags: ["futbol", "champions", "goles", "uefa"],
    fecha_creacion: ISODate("2025-10-01"),
    visualizaciones: 3420,
    likes: 567,
    publicado: true,
    comentarios: [
      {
        usuario: "Luis Fernández",
        texto: "El gol de Messi fue increíble!",
        fecha: ISODate("2025-10-02"),
        likes: 45
      },
      {
        usuario: "Ana Silva",
        texto: "Faltó el gol de Haaland en la semifinal",
        fecha: ISODate("2025-10-02"),
        likes: 23
      },
      {
        usuario: "Diego Rodríguez",
        texto: "Qué nivel de jugadores hay ahora",
        fecha: ISODate("2025-10-03"),
        likes: 15
      }
    ]
  },
  {
    titulo: "Cómo Aprender Python en 30 Días",
    contenido: "Guía completa para principiantes que quieren dominar Python desde cero. Incluye ejercicios prácticos, proyectos y recursos gratuitos.",
    autor: {
      nombre: "Laura Sánchez",
      email: "laura.dev@techmail.com",
      pais: "México"
    },
    categoria: "educacion",
    tags: ["python", "programacion", "tutorial", "principiantes"],
    fecha_creacion: ISODate("2025-09-20"),
    visualizaciones: 2890,
    likes: 412,
    publicado: false,
    comentarios: [
      {
        usuario: "Pedro González",
        texto: "Justo lo que necesitaba para empezar",
        fecha: ISODate("2025-09-21"),
        likes: 18
      }
    ]
  },
  {
    titulo: "Las Mejores Series de Netflix en Octubre 2025",
    contenido: "Recomendaciones de las series más populares y aclamadas disponibles en Netflix este mes. Desde dramas intensos hasta comedias ligeras.",
    autor: {
      nombre: "Sofía Ramírez",
      email: "sofia.r@entretenimiento.net",
      pais: "Colombia"
    },
    categoria: "entretenimiento",
    tags: ["netflix", "series", "streaming", "recomendaciones"],
    fecha_creacion: ISODate("2025-10-05"),
    visualizaciones: 4120,
    likes: 789,
    publicado: true,
    comentarios: [
      {
        usuario: "Martín Torres",
        texto: "Vi todas las que recomendaste, son geniales",
        fecha: ISODate("2025-10-06"),
        likes: 34
      },
      {
        usuario: "Valentina Ríos",
        texto: "Faltó mencionar Stranger Things",
        fecha: ISODate("2025-10-07"),
        likes: 19
      }
    ]
  },
  {
    titulo: "Inteligencia Artificial: El Futuro de la Tecnología",
    contenido: "Análisis profundo sobre cómo la IA está transformando industrias, desde la medicina hasta el entretenimiento. Exploramos GPT-4, visión computacional y más.",
    autor: {
      nombre: "Fernando Castro",
      email: "f.castro@tech.io",
      pais: "Chile"
    },
    categoria: "tecnologia",
    tags: ["ia", "inteligencia artificial", "gpt", "tecnologia"],
    fecha_creacion: ISODate("2025-09-28"),
    visualizaciones: 5670,
    likes: 923,
    publicado: false,
    comentarios: [
      {
        usuario: "Isabel Méndez",
        texto: "Muy buen análisis del impacto de la IA",
        fecha: ISODate("2025-09-29"),
        likes: 56
      },
      {
        usuario: "Andrés Vega",
        texto: "Me preocupa el tema ético que mencionas",
        fecha: ISODate("2025-09-30"),
        likes: 41
      },
      {
        usuario: "Camila Ortiz",
        texto: "Excelente artículo, muy informativo",
        fecha: ISODate("2025-10-01"),
        likes: 28
      }
    ]
  },
  {
    titulo: "Entrenamiento HIIT: Quema Grasa en 20 Minutos",
    contenido: "Rutina de entrenamiento de alta intensidad para quemar calorías rápidamente. Ideal para personas con poco tiempo.",
    autor: {
      nombre: "Carla Fitness",
      email: "carla@fitnessblog.com",
      pais: "Argentina"
    },
    categoria: "deportes",
    tags: ["fitness", "ejercicio", "hiit", "salud"],
    fecha_creacion: ISODate("2025-10-03"),
    visualizaciones: 2340,
    likes: 456,
    publicado: true,
    comentarios: [
      {
        usuario: "Ricardo Paz",
        texto: "Probé la rutina y funciona!",
        fecha: ISODate("2025-10-04"),
        likes: 22
      }
    ]
  },
  {
    titulo: "Historia del Cine: De los Hermanos Lumière a Marvel",
    contenido: "Un recorrido fascinante por más de 100 años de historia del cine, desde las primeras proyecciones hasta el actual dominio de los superhéroes.",
    autor: {
      nombre: "Gabriel Moreno",
      email: "g.moreno@cineclub.org",
      pais: "Uruguay"
    },
    categoria: "entretenimiento",
    tags: ["cine", "historia", "peliculas", "cultura"],
    fecha_creacion: ISODate("2025-09-18"),
    visualizaciones: 1890,
    likes: 312,
    publicado: true,
    comentarios: [
      {
        usuario: "Lucía Benítez",
        texto: "Me encantó el análisis del cine mudo",
        fecha: ISODate("2025-09-19"),
        likes: 14
      },
      {
        usuario: "Javier Ruiz",
        texto: "Faltó hablar más del cine latinoamericano",
        fecha: ISODate("2025-09-20"),
        likes: 9
      }
    ]
  },
  {
    titulo: "JavaScript Moderno: ES6+ en Profundidad",
    contenido: "Aprende las características más importantes de JavaScript moderno: arrow functions, destructuring, async/await, y mucho más.",
    autor: {
      nombre: "Miguel Ángel Dev",
      email: "miguel@jsdev.io",
      pais: "España"
    },
    categoria: "tecnologia",
    tags: ["javascript", "es6", "programacion", "web"],
    fecha_creacion: ISODate("2025-09-25"),
    visualizaciones: 3120,
    likes: 587,
    publicado: true,
    comentarios: [
      {
        usuario: "Natalia Cruz",
        texto: "Los ejemplos están muy bien explicados",
        fecha: ISODate("2025-09-26"),
        likes: 31
      }
    ]
  },
  {
    titulo: "Matemáticas para Programadores: Lo Esencial",
    contenido: "Conceptos matemáticos fundamentales que todo programador debería conocer: álgebra lineal, estadística, algoritmos y complejidad.",
    autor: {
      nombre: "Patricia Herrera",
      email: "p.herrera@mathcode.edu",
      pais: "Perú"
    },
    categoria: "educacion",
    tags: ["matematicas", "programacion", "algoritmos", "educacion"],
    fecha_creacion: ISODate("2025-09-22"),
    visualizaciones: 2650,
    likes: 478,
    publicado: true,
    comentarios: [
      {
        usuario: "Esteban Lagos",
        texto: "Muy útil para entender Big O notation",
        fecha: ISODate("2025-09-23"),
        likes: 25
      },
      {
        usuario: "Daniela Flores",
        texto: "Podrías hacer una segunda parte más avanzada?",
        fecha: ISODate("2025-09-24"),
        likes: 17
      }
    ]
  },
  {
    titulo: "Olimpiadas París 2024: Los Momentos Inolvidables",
    contenido: "Recordamos los momentos más emocionantes de los Juegos Olímpicos de París: récords mundiales, medallas históricas y sorpresas.",
    autor: {
      nombre: "Carolina Deportes",
      email: "carolina@olimpicnews.com",
      pais: "Brasil"
    },
    categoria: "deportes",
    tags: ["olimpiadas", "paris", "deportes", "medallas"],
    fecha_creacion: ISODate("2025-08-15"),
    visualizaciones: 6780,
    likes: 1245,
    publicado: true,
    comentarios: [
      {
        usuario: "Rodrigo Silva",
        texto: "La final de 100 metros fue épica",
        fecha: ISODate("2025-08-16"),
        likes: 67
      },
      {
        usuario: "Fernanda Lima",
        texto: "Que orgullo las medallas latinoamericanas",
        fecha: ISODate("2025-08-17"),
        likes: 54
      },
      {
        usuario: "Pablo Acosta",
        texto: "Excelente cobertura!",
        fecha: ISODate("2025-08-18"),
        likes: 38
      }
    ]
  },
  {
    titulo: "Los Secretos de la Fotografía Profesional",
    contenido: "Técnicas y consejos de fotógrafos profesionales para mejorar tus fotos: composición, iluminación, edición y equipo recomendado.",
    autor: {
      nombre: "Alejandro Lens",
      email: "a.lens@photography.com",
      pais: "México"
    },
    categoria: "educacion",
    tags: ["fotografia", "tutorial", "arte", "tecnica"],
    fecha_creacion: ISODate("2025-10-08"),
    visualizaciones: 1980,
    likes: 367,
    publicado: true,
    comentarios: [
      {
        usuario: "Marina Soto",
        texto: "Los tips de iluminación son oro puro",
        fecha: ISODate("2025-10-09"),
        likes: 21
      }
    ]
  },
  {
    titulo: "Análisis: El Impacto de ChatGPT en la Educación",
    contenido: "Exploramos cómo la inteligencia artificial generativa está cambiando la forma en que estudiantes y profesores abordan el aprendizaje.",
    autor: {
      nombre: "Dr. Sebastián Torres",
      email: "s.torres@university.edu",
      pais: "Argentina"
    },
    categoria: "educacion",
    tags: ["chatgpt", "educacion", "ia", "tecnologia"],
    fecha_creacion: ISODate("2025-10-10"),
    visualizaciones: 4230,
    likes: 712,
    publicado: true,
    comentarios: [
      {
        usuario: "Profesora García",
        texto: "Muy interesante la perspectiva académica",
        fecha: ISODate("2025-10-11"),
        likes: 43
      },
      {
        usuario: "Estudiante Ramírez",
        texto: "Usamos ChatGPT todos los días en la facultad",
        fecha: ISODate("2025-10-11"),
        likes: 29
      }
    ]
  },
  {
    titulo: "Recetas Saludables para la Semana",
    contenido: "7 recetas nutritivas, fáciles y deliciosas para planificar tus comidas semanales sin sacrificar el sabor.",
    autor: {
      nombre: "Chef Claudia",
      email: "chef.claudia@cooking.com",
      pais: "Colombia"
    },
    categoria: "entretenimiento",
    tags: ["cocina", "recetas", "salud", "comida"],
    fecha_creacion: ISODate("2025-10-07"),
    visualizaciones: 3450,
    likes: 623,
    publicado: true,
    comentarios: [
      {
        usuario: "Mónica Vargas",
        texto: "Hice la ensalada de quinoa, deliciosa!",
        fecha: ISODate("2025-10-08"),
        likes: 18
      }
    ]
  },
  {
    titulo: "Ciberseguridad: Protege tus Datos en 2025",
    contenido: "Guía completa sobre las mejores prácticas de seguridad digital: contraseñas, autenticación de dos factores, VPN y más.",
    autor: {
      nombre: "Ricardo Security",
      email: "ricardo@cybersec.io",
      pais: "Chile"
    },
    categoria: "tecnologia",
    tags: ["ciberseguridad", "seguridad", "tecnologia", "privacidad"],
    fecha_creacion: ISODate("2025-09-30"),
    visualizaciones: 2780,
    likes: 534,
    publicado: true,
    comentarios: [
      {
        usuario: "Laura Mendoza",
        texto: "Gracias por los consejos, muy útiles",
        fecha: ISODate("2025-10-01"),
        likes: 26
      },
      {
        usuario: "Hernán Ponce",
        texto: "Ya cambié todas mis contraseñas",
        fecha: ISODate("2025-10-02"),
        likes: 19
      }
    ]
  },
  {
    titulo: "El Auge del Pádel en Latinoamérica",
    contenido: "Análisis del fenómeno del pádel: por qué se convirtió en el deporte de moda y cuáles son los mejores torneos para seguir.",
    autor: {
      nombre: "Marcelo Deportivo",
      email: "marcelo@padelnews.com",
      pais: "Argentina"
    },
    categoria: "deportes",
    tags: ["padel", "deportes", "tendencias", "latinoamerica"],
    fecha_creacion: ISODate("2025-10-02"),
    visualizaciones: 1670,
    likes: 289,
    publicado: true,
    comentarios: [
      {
        usuario: "Sandra Blanco",
        texto: "Juego pádel hace 2 años, es adictivo!",
        fecha: ISODate("2025-10-03"),
        likes: 15
      }
    ]
  },
  {
    titulo: "Música Indie: Las Bandas Emergentes de 2025",
    contenido: "Descubre las bandas indie más prometedoras del año: nuevos sonidos, álbumes destacados y dónde escucharlos.",
    autor: {
      nombre: "Juliana Music",
      email: "juliana@indiemusic.fm",
      pais: "Uruguay"
    },
    categoria: "entretenimiento",
    tags: ["musica", "indie", "bandas", "rock"],
    fecha_creacion: ISODate("2025-09-27"),
    visualizaciones: 2120,
    likes: 445,
    publicado: true,
    comentarios: [
      {
        usuario: "Tomás Rivera",
        texto: "No conocía estas bandas, gracias!",
        fecha: ISODate("2025-09-28"),
        likes: 12
      },
      {
        usuario: "Victoria Paz",
        texto: "Ya los agregué a mi playlist de Spotify",
        fecha: ISODate("2025-09-29"),
        likes: 8
      }
    ]
  },
  {
    titulo: "Blockchain Explicado para Todos",
    contenido: "Introducción sencilla a la tecnología blockchain: qué es, cómo funciona y por qué está revolucionando las finanzas.",
    autor: {
      nombre: "Andrés Crypto",
      email: "andres@blockchain101.com",
      pais: "España"
    },
    categoria: "tecnologia",
    tags: ["blockchain", "criptomonedas", "finanzas", "tecnologia"],
    fecha_creacion: ISODate("2025-10-04"),
    visualizaciones: 3890,
    likes: 678,
    publicado: true,
    comentarios: [
      {
        usuario: "Elena Castro",
        texto: "Finalmente entendí qué es blockchain!",
        fecha: ISODate("2025-10-05"),
        likes: 34
      }
    ]
  },
  {
    titulo: "Técnicas de Estudio Comprobadas por la Ciencia",
    contenido: "Métodos basados en investigaciones científicas para estudiar mejor: técnica Pomodoro, repetición espaciada, mapas mentales.",
    autor: {
      nombre: "Dra. Valentina Educación",
      email: "valentina@studymethod.edu",
      pais: "Perú"
    },
    categoria: "educacion",
    tags: ["estudio", "aprendizaje", "educacion", "productividad"],
    fecha_creacion: ISODate("2025-09-19"),
    visualizaciones: 3210,
    likes: 589,
    publicado: true,
    comentarios: [
      {
        usuario: "Estudiante Gómez",
        texto: "Apliqué la técnica Pomodoro y mejoré mucho",
        fecha: ISODate("2025-09-20"),
        likes: 27
      },
      {
        usuario: "Profesor Álvarez",
        texto: "Excelente recurso para recomendar a alumnos",
        fecha: ISODate("2025-09-21"),
        likes: 18
      }
    ]
  },
  {
    titulo: "Streaming vs Cable: ¿Quién Gana en 2025?",
    contenido: "Comparativa completa entre servicios de streaming y TV por cable: costos, contenido, calidad y experiencia de usuario.",
    autor: {
      nombre: "David Streaming",
      email: "david@streamingguide.com",
      pais: "México"
    },
    categoria: "entretenimiento",
    tags: ["streaming", "tv", "entretenimiento", "tecnologia"],
    fecha_creacion: ISODate("2025-10-06"),
    visualizaciones: 2890,
    likes: 512,
    publicado: true,
    comentarios: [
      {
        usuario: "Carmen Díaz",
        texto: "Yo cancelé el cable hace un año",
        fecha: ISODate("2025-10-07"),
        likes: 23
      }
    ]
  },
  {
    titulo: "Draft NBA 2025: Análisis de los Top Picks",
    contenido: "Evaluación detallada de los mejores prospectos del draft de la NBA: fortalezas, debilidades y proyección en la liga.",
    autor: {
      nombre: "Marco Basketball",
      email: "marco@nbaanalysis.com",
      pais: "Estados Unidos"
    },
    categoria: "deportes",
    tags: ["nba", "basketball", "draft", "deportes"],
    fecha_creacion: ISODate("2025-09-12"),
    visualizaciones: 4560,
    likes: 823,
    publicado: true,
    comentarios: [
      {
        usuario: "Jorge Basket",
        texto: "El pick número 1 tiene potencial MVP",
        fecha: ISODate("2025-09-13"),
        likes: 42
      },
      {
        usuario: "Andrea Sports",
        texto: "Análisis muy completo, gracias",
        fecha: ISODate("2025-09-14"),
        likes: 31
      },
      {
        usuario: "Kevin Fan",
        texto: "Mi equipo hizo una gran elección",
        fecha: ISODate("2025-09-15"),
        likes: 19
      }
    ]
  }
]




// Data de prueba de las peliculas. Deben poder cargarla dentro de su shell de la manera que deseen....
// Lo importante es que carguen bien toda la data. Ese es primer paso del parcial



data_peliculas = [
  {
    titulo: "El Secreto de sus Ojos",
    titulo_original: "El Secreto de sus Ojos",
    anio: 2009,
    duracion_minutos: 129,
    generos: ["Drama", "Thriller", "Romance"],
    director: {
      nombre: "Juan José Campanella",
      nacionalidad: "Argentina"
    },
    actores: ["Ricardo Darín", "Soledad Villamil", "Pablo Rago", "Javier Godino"],
    idioma: "Español",
    pais_produccion: "Argentina",
    calificacion: 8.2,
    votos: 195000,
    premios: [
      {
        nombre: "Oscar",
        categoria: "Mejor Película Extranjera",
        anio: 2010
      },
      {
        nombre: "Goya",
        categoria: "Mejor Película Hispanoamericana",
        anio: 2010
      }
    ],
    presupuesto_millones: 2,
    recaudacion_millones: 35,
    disponible_streaming: true,
    plataformas: ["Netflix", "Prime Video"],
    fecha_estreno: ISODate("2009-08-13")
  },
  {
    titulo: "Interestelar",
    titulo_original: "Interstellar",
    anio: 2014,
    duracion_minutos: 169,
    generos: ["Ciencia Ficción", "Drama", "Aventura"],
    director: {
      nombre: "Christopher Nolan",
      nacionalidad: "Reino Unido"
    },
    actores: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain", "Michael Caine"],
    idioma: "Inglés",
    pais_produccion: "Estados Unidos",
    calificacion: 8.7,
    votos: 1850000,
    premios: [
      {
        nombre: "Oscar",
        categoria: "Mejores Efectos Visuales",
        anio: 2015
      }
    ],
    presupuesto_millones: 165,
    recaudacion_millones: 701,
    disponible_streaming: true,
    plataformas: ["Netflix", "HBO Max"],
    fecha_estreno: ISODate("2014-11-07")
  },
  {
    titulo: "Relatos Salvajes",
    titulo_original: "Relatos Salvajes",
    anio: 2014,
    duracion_minutos: 122,
    generos: ["Comedia", "Drama", "Thriller"],
    director: {
      nombre: "Damián Szifron",
      nacionalidad: "Argentina"
    },
    actores: ["Ricardo Darín", "Oscar Martínez", "Leonardo Sbaraglia", "Érica Rivas"],
    idioma: "Español",
    pais_produccion: "Argentina",
    calificacion: 8.1,
    votos: 187000,
    premios: [
      {
        nombre: "Goya",
        categoria: "Mejor Película Hispanoamericana",
        anio: 2015
      }
    ],
    presupuesto_millones: 3.3,
    recaudacion_millones: 30.5,
    disponible_streaming: true,
    plataformas: ["Prime Video", "Star+"],
    fecha_estreno: ISODate("2014-08-21")
  },
  {
    titulo: "El Padrino",
    titulo_original: "The Godfather",
    anio: 1972,
    duracion_minutos: 175,
    generos: ["Drama", "Crimen"],
    director: {
      nombre: "Francis Ford Coppola",
      nacionalidad: "Estados Unidos"
    },
    actores: ["Marlon Brando", "Al Pacino", "James Caan", "Robert Duvall"],
    idioma: "Inglés",
    pais_produccion: "Estados Unidos",
    calificacion: 9.2,
    votos: 1920000,
    premios: [
      {
        nombre: "Oscar",
        categoria: "Mejor Película",
        anio: 1973
      },
      {
        nombre: "Oscar",
        categoria: "Mejor Actor",
        anio: 1973
      }
    ],
    presupuesto_millones: 6,
    recaudacion_millones: 250,
    disponible_streaming: true,
    plataformas: ["Paramount+", "Prime Video"],
    fecha_estreno: ISODate("1972-03-24")
  },
  {
    titulo: "Parásitos",
    titulo_original: "Gisaengchung",
    anio: 2019,
    duracion_minutos: 132,
    generos: ["Thriller", "Drama", "Comedia Negra"],
    director: {
      nombre: "Bong Joon-ho",
      nacionalidad: "Corea del Sur"
    },
    actores: ["Song Kang-ho", "Lee Sun-kyun", "Cho Yeo-jeong", "Choi Woo-shik"],
    idioma: "Coreano",
    pais_produccion: "Corea del Sur",
    calificacion: 8.5,
    votos: 890000,
    premios: [
      {
        nombre: "Oscar",
        categoria: "Mejor Película",
        anio: 2020
      },
      {
        nombre: "Oscar",
        categoria: "Mejor Director",
        anio: 2020
      },
      {
        nombre: "Palma de Oro",
        categoria: "Mejor Película",
        anio: 2019
      }
    ],
    presupuesto_millones: 11,
    recaudacion_millones: 258,
    disponible_streaming: true,
    plataformas: ["Prime Video", "Apple TV"],
    fecha_estreno: ISODate("2019-05-30")
  },
  {
    titulo: "Coco",
    titulo_original: "Coco",
    anio: 2017,
    duracion_minutos: 105,
    generos: ["Animación", "Familia", "Aventura"],
    director: {
      nombre: "Lee Unkrich",
      nacionalidad: "Estados Unidos"
    },
    actores: ["Anthony Gonzalez", "Gael García Bernal", "Benjamin Bratt"],
    idioma: "Español",
    pais_produccion: "Estados Unidos",
    calificacion: 8.4,
    votos: 520000,
    premios: [
      {
        nombre: "Oscar",
        categoria: "Mejor Película Animada",
        anio: 2018
      },
      {
        nombre: "Oscar",
        categoria: "Mejor Canción Original",
        anio: 2018
      }
    ],
    presupuesto_millones: 175,
    recaudacion_millones: 814,
    disponible_streaming: true,
    plataformas: ["Disney+"],
    fecha_estreno: ISODate("2017-11-22")
  },
  {
    titulo: "Matrix",
    titulo_original: "The Matrix",
    anio: 1999,
    duracion_minutos: 136,
    generos: ["Ciencia Ficción", "Acción"],
    director: {
      nombre: "Lana y Lilly Wachowski",
      nacionalidad: "Estados Unidos"
    },
    actores: ["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss", "Hugo Weaving"],
    idioma: "Inglés",
    pais_produccion: "Estados Unidos",
    calificacion: 8.7,
    votos: 1950000,
    premios: [
      {
        nombre: "Oscar",
        categoria: "Mejores Efectos Visuales",
        anio: 2000
      },
      {
        nombre: "Oscar",
        categoria: "Mejor Edición de Sonido",
        anio: 2000
      }
    ],
    presupuesto_millones: 63,
    recaudacion_millones: 467,
    disponible_streaming: true,
    plataformas: ["HBO Max", "Prime Video"],
    fecha_estreno: ISODate("1999-03-31")
  },
  {
    titulo: "Roma",
    titulo_original: "Roma",
    anio: 2018,
    duracion_minutos: 135,
    generos: ["Drama"],
    director: {
      nombre: "Alfonso Cuarón",
      nacionalidad: "México"
    },
    actores: ["Yalitza Aparicio", "Marina de Tavira", "Diego Cortina Autrey"],
    idioma: "Español",
    pais_produccion: "México",
    calificacion: 7.7,
    votos: 178000,
    premios: [
      {
        nombre: "Oscar",
        categoria: "Mejor Director",
        anio: 2019
      },
      {
        nombre: "Oscar",
        categoria: "Mejor Fotografía",
        anio: 2019
      },
      {
        nombre: "León de Oro",
        categoria: "Mejor Película",
        anio: 2018
      }
    ],
    presupuesto_millones: 15,
    recaudacion_millones: 1.2,
    disponible_streaming: true,
    plataformas: ["Netflix"],
    fecha_estreno: ISODate("2018-08-30")
  },
  {
    titulo: "El Caballero de la Noche",
    titulo_original: "The Dark Knight",
    anio: 2008,
    duracion_minutos: 152,
    generos: ["Acción", "Crimen", "Drama"],
    director: {
      nombre: "Christopher Nolan",
      nacionalidad: "Reino Unido"
    },
    actores: ["Christian Bale", "Heath Ledger", "Aaron Eckhart", "Michael Caine"],
    idioma: "Inglés",
    pais_produccion: "Estados Unidos",
    calificacion: 9.0,
    votos: 2700000,
    premios: [
      {
        nombre: "Oscar",
        categoria: "Mejor Actor de Reparto",
        anio: 2009
      }
    ],
    presupuesto_millones: 185,
    recaudacion_millones: 1005,
    disponible_streaming: true,
    plataformas: ["HBO Max", "Netflix"],
    fecha_estreno: ISODate("2008-07-18")
  },
  {
    titulo: "La La Land",
    titulo_original: "La La Land",
    anio: 2016,
    duracion_minutos: 128,
    generos: ["Musical", "Romance", "Drama"],
    director: {
      nombre: "Damien Chazelle",
      nacionalidad: "Estados Unidos"
    },
    actores: ["Ryan Gosling", "Emma Stone", "John Legend", "Rosemarie DeWitt"],
    idioma: "Inglés",
    pais_produccion: "Estados Unidos",
    calificacion: 8.0,
    votos: 625000,
    premios: [
      {
        nombre: "Oscar",
        categoria: "Mejor Actriz",
        anio: 2017
      },
      {
        nombre: "Oscar",
        categoria: "Mejor Director",
        anio: 2017
      }
    ],
    presupuesto_millones: 30,
    recaudacion_millones: 472,
    disponible_streaming: true,
    plataformas: ["Prime Video", "Star+"],
    fecha_estreno: ISODate("2016-12-09")
  },
  {
    titulo: "El Origen",
    titulo_original: "Inception",
    anio: 2010,
    duracion_minutos: 148,
    generos: ["Ciencia Ficción", "Acción", "Thriller"],
    director: {
      nombre: "Christopher Nolan",
      nacionalidad: "Reino Unido"
    },
    actores: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Ellen Page", "Tom Hardy"],
    idioma: "Inglés",
    pais_produccion: "Estados Unidos",
    calificacion: 8.8,
    votos: 2400000,
    premios: [
      {
        nombre: "Oscar",
        categoria: "Mejor Fotografía",
        anio: 2011
      },
      {
        nombre: "Oscar",
        categoria: "Mejores Efectos Visuales",
        anio: 2011
      }
    ],
    presupuesto_millones: 160,
    recaudacion_millones: 836,
    disponible_streaming: true,
    plataformas: ["Netflix", "HBO Max"],
    fecha_estreno: ISODate("2010-07-16")
  },
  {
    titulo: "Toy Story 3",
    titulo_original: "Toy Story 3",
    anio: 2010,
    duracion_minutos: 103,
    generos: ["Animación", "Familia", "Comedia"],
    director: {
      nombre: "Lee Unkrich",
      nacionalidad: "Estados Unidos"
    },
    actores: ["Tom Hanks", "Tim Allen", "Joan Cusack", "Don Rickles"],
    idioma: "Inglés",
    pais_produccion: "Estados Unidos",
    calificacion: 8.3,
    votos: 890000,
    premios: [
      {
        nombre: "Oscar",
        categoria: "Mejor Película Animada",
        anio: 2011
      }
    ],
    presupuesto_millones: 200,
    recaudacion_millones: 1067,
    disponible_streaming: true,
    plataformas: ["Disney+"],
    fecha_estreno: ISODate("2010-06-18")
  },
  {
    titulo: "Pulp Fiction",
    titulo_original: "Pulp Fiction",
    anio: 1994,
    duracion_minutos: 154,
    generos: ["Crimen", "Drama"],
    director: {
      nombre: "Quentin Tarantino",
      nacionalidad: "Estados Unidos"
    },
    actores: ["John Travolta", "Uma Thurman", "Samuel L. Jackson", "Bruce Willis"],
    idioma: "Inglés",
    pais_produccion: "Estados Unidos",
    calificacion: 8.9,
    votos: 2100000,
    premios: [
      {
        nombre: "Oscar",
        categoria: "Mejor Guión Original",
        anio: 1995
      },
      {
        nombre: "Palma de Oro",
        categoria: "Mejor Película",
        anio: 1994
      }
    ],
    presupuesto_millones: 8,
    recaudacion_millones: 213,
    disponible_streaming: true,
    plataformas: ["Netflix", "Prime Video"],
    fecha_estreno: ISODate("1994-10-14")
  },
  {
    titulo: "El Lado Bueno de las Cosas",
    titulo_original: "Silver Linings Playbook",
    anio: 2012,
    duracion_minutos: 122,
    generos: ["Comedia", "Drama", "Romance"],
    director: {
      nombre: "David O. Russell",
      nacionalidad: "Estados Unidos"
    },
    actores: ["Bradley Cooper", "Jennifer Lawrence", "Robert De Niro", "Jacki Weaver"],
    idioma: "Inglés",
    pais_produccion: "Estados Unidos",
    calificacion: 7.7,
    votos: 745000,
    premios: [
      {
        nombre: "Oscar",
        categoria: "Mejor Actriz",
        anio: 2013
      }
    ],
    presupuesto_millones: 21,
    recaudacion_millones: 236,
    disponible_streaming: true,
    plataformas: ["Prime Video", "Star+"],
    fecha_estreno: ISODate("2012-11-16")
  },
  {
    titulo: "Forrest Gump",
    titulo_original: "Forrest Gump",
    anio: 1994,
    duracion_minutos: 142,
    generos: ["Drama", "Romance"],
    director: {
      nombre: "Robert Zemeckis",
      nacionalidad: "Estados Unidos"
    },
    actores: ["Tom Hanks", "Robin Wright", "Gary Sinise", "Sally Field"],
    idioma: "Inglés",
    pais_produccion: "Estados Unidos",
    calificacion: 8.8,
    votos: 2150000,
    premios: [
      {
        nombre: "Oscar",
        categoria: "Mejor Película",
        anio: 1995
      },
      {
        nombre: "Oscar",
        categoria: "Mejor Actor",
        anio: 1995
      },
      {
        nombre: "Oscar",
        categoria: "Mejor Director",
        anio: 1995
      }
    ],
    presupuesto_millones: 55,
    recaudacion_millones: 678,
    disponible_streaming: true,
    plataformas: ["Paramount+", "Netflix"],
    fecha_estreno: ISODate("1994-07-06")
  }
]


// =========================================
// FIN SETUP INICIAL
// =========================================


// =========================================
// PREGUNTA 1 - ENUNCIADO
// =========================================

# Pregunta 1

## Preparación de la base de datos

Lo primero que debes hacer es cargar correctamente los datos de prueba en las dos colecciones.

### Recomendación importante sobre las bases de datos

Te recomiendo mantener **una base de datos original** que conserve siempre los datos iniciales que cargaste, ya que algunas preguntas del parcial requieren eliminar datos. Por otro lado, trabaja con **otra base de datos** donde puedas ejecutar todas tus consultas. De esta manera, si eliminas algo accidentalmente, podrás continuar con tu base original. También puedes crear varias copias idénticas de la base original para mayor seguridad.

## Consejos para el parcial

Para rendir el parcial de manera exitosa, es fundamental que estés tranquilo/a. Recuerda que contas con **2 horas**, tiempo más que suficiente para trabajar sin apuro.

### Metodología de trabajo recomendada

- **Piensa como programador/a**: aborda los problemas de manera metódica y estructurada
- **Trabaja despacio**: la velocidad no es tu prioridad, la precisión sí
- **Busca documentación** cuando sea necesario
- **Sigue cuidadosamente el repositorio** proporcionado
- **Analiza los errores** que surjan durante el proceso
- **Anota todo** en un cuaderno o papel: consultas, errores, soluciones y observaciones
- **Al final hay una pregunta abierta** Acá pueden detallar en los puntos alguna observación que me indique a mi que saben de la materia. Esto lo puedo utilizar para agregar algun punto extra a la nota final.

**¡Mucha suerte!**


// =========================================
// PREGUNTA 1 - OPCIÓN a
// =========================================


console.log("Perfecto profe! Todo cargado, arranco examen.");


// =========================================
// PREGUNTA 1 - OPCIÓN b
// =========================================



// =========================================
// PREGUNTA 1 - OPCIÓN c
// =========================================



// =========================================
// PREGUNTA 1 - OPCIÓN d
// =========================================



// =========================================
// PREGUNTA 2 - ENUNCIADO
// =========================================

# Pregunta 2

Insertar 3 documentos usando un solo un método en la colección posts que contengan al menos 2 comentarios cada uno


// =========================================
// PREGUNTA 2 - OPCIÓN a
// =========================================

db.posts.insertMany([
  {
    titulo: "Desarrollo Web con React 2025",
    contenido: "Aprende React desde cero con este tutorial completo que cubre hooks, context y optimización de rendimiento.",
    autor: {
      nombre: "Pedro Martínez",
      email: "pedro@webdev.com",
      pais: "España"
    },
    categoria: "tecnologia",
    tags: ["react", "javascript", "web", "frontend"],
    fecha_creacion: new Date("2025-10-12"),
    visualizaciones: 1250,
    likes: 180,
    publicado: true,
    comentarios: [
      {
        usuario: "Ana García",
        texto: "Muy buen tutorial, me sirvió mucho",
        fecha: new Date("2025-10-13"),
        likes: 10
      },
      {
        usuario: "Luis Fernández",
        texto: "Excelente explicación de hooks",
        fecha: new Date("2025-10-13"),
        likes: 8
      }
    ]
  },
  {
    titulo: "Guía Completa de Docker y Contenedores",
    contenido: "Todo lo que necesitas saber sobre Docker: desde instalación hasta orquestación con Kubernetes.",
    autor: {
      nombre: "María Rodríguez",
      email: "maria@devops.io",
      pais: "Argentina"
    },
    categoria: "tecnologia",
    tags: ["docker", "devops", "contenedores", "kubernetes"],
    fecha_creacion: new Date("2025-10-11"),
    visualizaciones: 980,
    likes: 145,
    publicado: true,
    comentarios: [
      {
        usuario: "Carlos López",
        texto: "Perfecto para comenzar con Docker",
        fecha: new Date("2025-10-12"),
        likes: 12
      },
      {
        usuario: "Sofía Martínez",
        texto: "Me ayudó a entender los volúmenes",
        fecha: new Date("2025-10-12"),
        likes: 7
      }
    ]
  },
  {
    titulo: "Yoga para Principiantes: Posturas Básicas",
    contenido: "Descubre las posturas fundamentales del yoga y aprende a meditar correctamente.",
    autor: {
      nombre: "Claudia Wellness",
      email: "claudia@yogalife.com",
      pais: "Colombia"
    },
    categoria: "deportes",
    tags: ["yoga", "salud", "bienestar", "ejercicio"],
    fecha_creacion: new Date("2025-10-10"),
    visualizaciones: 1450,
    likes: 220,
    publicado: true,
    comentarios: [
      {
        usuario: "Patricia Sánchez",
        texto: "Comencé hace una semana y ya noto mejoras",
        fecha: new Date("2025-10-11"),
        likes: 15
      },
      {
        usuario: "Roberto Gómez",
        texto: "Muy claras las explicaciones de cada postura",
        fecha: new Date("2025-10-11"),
        likes: 9
      }
    ]
  }
])


// =========================================
// PREGUNTA 2 - OPCIÓN b
// =========================================

db.posts.insertMany([
  {
    titulo: "Nuevo Post 1",
    contenido: "Contenido del post",
    autor: { nombre: "Usuario", email: "email@test.com", pais: "Argentina" },
    categoria: "tecnologia",
    tags: ["test"],
    fecha_creacion: new Date(),
    visualizaciones: 100,
    likes: 50,
    publicado: true,
    comentarios: [
      { usuario: "User1", texto: "Comentario 1", fecha: new Date(), likes: 5 },
      { usuario: "User2", texto: "Comentario 2", fecha: new Date(), likes: 3 }
    ]
  },
  {
    titulo: "Nuevo Post 2",
    contenido: "Contenido del post",
    autor: { nombre: "Usuario", email: "email@test.com", pais: "Argentina" },
    categoria: "deportes",
    tags: ["test"],
    fecha_creacion: new Date(),
    visualizaciones: 150,
    likes: 75,
    publicado: true,
    comentarios: [
      { usuario: "User3", texto: "Comentario 3", fecha: new Date(), likes: 4 },
      { usuario: "User4", texto: "Comentario 4", fecha: new Date(), likes: 2 }
    ]
  }
])


// =========================================
// PREGUNTA 2 - OPCIÓN c
// =========================================

db.posts.insertMany([
  {
    titulo: "Post Test 1",
    contenido: "Contenido",
    autor: { nombre: "Test", email: "test@test.com", pais: "Argentina" },
    categoria: "tecnologia",
    tags: ["test"],
    fecha_creacion: new Date(),
    visualizaciones: 100,
    likes: 50,
    publicado: true,
    comentarios: [
      { usuario: "User1", texto: "Solo un comentario", fecha: new Date(), likes: 5 }
    ]
  },
  {
    titulo: "Post Test 2",
    contenido: "Contenido",
    autor: { nombre: "Test", email: "test@test.com", pais: "Argentina" },
    categoria: "deportes",
    tags: ["test"],
    fecha_creacion: new Date(),
    visualizaciones: 150,
    likes: 75,
    publicado: true,
    comentarios: [
      { usuario: "User2", texto: "Solo un comentario", fecha: new Date(), likes: 3 }
    ]
  },
  {
    titulo: "Post Test 3",
    contenido: "Contenido",
    autor: { nombre: "Test", email: "test@test.com", pais: "Argentina" },
    categoria: "educacion",
    tags: ["test"],
    fecha_creacion: new Date(),
    visualizaciones: 200,
    likes: 100,
    publicado: true,
    comentarios: [
      { usuario: "User3", texto: "Solo un comentario", fecha: new Date(), likes: 7 }
    ]
  }
])


// =========================================
// PREGUNTA 2 - OPCIÓN d
// =========================================

db.posts.insertOne({
  titulo: "Post 1",
  contenido: "Contenido",
  autor: { nombre: "Usuario", email: "email@test.com", pais: "Argentina" },
  categoria: "tecnologia",
  tags: ["test"],
  fecha_creacion: new Date(),
  visualizaciones: 100,
  likes: 50,
  publicado: true,
  comentarios: [
    { usuario: "User1", texto: "Comentario 1", fecha: new Date(), likes: 5 },
    { usuario: "User2", texto: "Comentario 2", fecha: new Date(), likes: 3 }
  ]
})

db.posts.insertOne({
  titulo: "Post 2",
  contenido: "Contenido",
  autor: { nombre: "Usuario", email: "email@test.com", pais: "Argentina" },
  categoria: "deportes",
  tags: ["test"],
  fecha_creacion: new Date(),
  visualizaciones: 150,
  likes: 75,
  publicado: true,
  comentarios: [
    { usuario: "User3", texto: "Comentario 3", fecha: new Date(), likes: 4 },
    { usuario: "User4", texto: "Comentario 4", fecha: new Date(), likes: 2 }
  ]
})

db.posts.insertOne({
  titulo: "Post 3",
  contenido: "Contenido",
  autor: { nombre: "Usuario", email: "email@test.com", pais: "Argentina" },
  categoria: "educacion",
  tags: ["test"],
  fecha_creacion: new Date(),
  visualizaciones: 200,
  likes: 100,
  publicado: true,
  comentarios: [
    { usuario: "User5", texto: "Comentario 5", fecha: new Date(), likes: 6 },
    { usuario: "User6", texto: "Comentario 6", fecha: new Date(), likes: 8 }
  ]
})


// =========================================
// PREGUNTA 3 - ENUNCIADO
// =========================================

# Pregunta 3

Eliminar todos los posts de la categoría "deportes". Al utilizar el método correspondiente NO debe estar deprecado.


// =========================================
// PREGUNTA 3 - OPCIÓN a
// =========================================

db.posts.deleteOne({ categoria: "DEPORTES" })


// =========================================
// PREGUNTA 3 - OPCIÓN b
// =========================================

db.posts.deleteOne({ categoria: "deportes" })


// =========================================
// PREGUNTA 3 - OPCIÓN c
// =========================================

db.posts.remove({ categoria: "deportes" })


// =========================================
// PREGUNTA 3 - OPCIÓN d
// =========================================

db.posts.deleteMany({ categoria: "deportes" })


// =========================================
// PREGUNTA 4 - ENUNCIADO
// =========================================

# Pregunta 4

Usando agregación, calcular el total de visualizaciones de los posts agrupados por categoría.


// =========================================
// PREGUNTA 4 - OPCIÓN a
// =========================================

db.posts.aggregate([
  {
    $group: {
      _id: "categoria",
      total_visualizaciones: { $sum: "$visualizaciones" }
    }
  }
])


// =========================================
// PREGUNTA 4 - OPCIÓN b
// =========================================

db.posts.aggregate([
  {
    $group: {
      _id: "$categoria",
      total_visualizaciones: { $sum: "$visualizaciones" }
    }
  }
])


// =========================================
// PREGUNTA 4 - OPCIÓN c
// =========================================

db.posts.aggregate([
  {
    $group: {
      _id: "$categoria",
      total_visualizaciones: { $sum: 1 }
    }
  }
])


// =========================================
// PREGUNTA 4 - OPCIÓN d
// =========================================

db.posts.aggregate([
  {
    $group: {
      _id: "$categoria",
      total_visualizaciones: { $count: "$visualizaciones" }
    }
  }
])


// =========================================
// PREGUNTA 5 - ENUNCIADO
// =========================================

# Pregunta 5

Buscar películas estrenadas entre 2010 y 2020, inclusive esos años


// =========================================
// PREGUNTA 5 - OPCIÓN a
// =========================================

db.peliculas.find({
  anio: {
    $gte: 2010,
    $lte: 2020
  }
})


// =========================================
// PREGUNTA 5 - OPCIÓN b
// =========================================

db.peliculas.find({
  anio: {
    $gt: 2010,
    $lt: 2020
  }
})


// =========================================
// PREGUNTA 5 - OPCIÓN c
// =========================================

db.peliculas.find({
  anio: {
    $lte: 2020,
    $gte: 2011
  }
})


// =========================================
// PREGUNTA 5 - OPCIÓN d
// =========================================

db.peliculas.find({
  $or: [
    { anio: { $gte: 2010 } },
    { anio: { $lte: 2020 } }
  ]
})


// =========================================
// PREGUNTA 6 - ENUNCIADO
// =========================================

# Pregunta 6

Encontrar posts con más de 100 likes y mostrar solamente campos título y fecha_creacion. Los posts que tengan exactamente 100 likes no deben ser encontrados.


// =========================================
// PREGUNTA 6 - OPCIÓN a
// =========================================

db.posts.find(
  { likes: { $gte: 100 } },
  { titulo: 1, fecha_creacion: 1, _id: 0 }
)


// =========================================
// PREGUNTA 6 - OPCIÓN b
// =========================================

db.posts.find(
  { likes: { $gt: 100 } },
  { titulo: 1, fecha_creacion: 1 }
)


// =========================================
// PREGUNTA 6 - OPCIÓN c
// =========================================

db.posts.find(
  { likes: { $gt: 100 } },
  { titulo: 1, fecha_creacion: 1, _id: 0 }
)


// =========================================
// PREGUNTA 6 - OPCIÓN d
// =========================================

db.posts.find(
  { likes: { $gt: 100 } },
  { titulo: 0, fecha_creacion: 0 }
)


// =========================================
// PREGUNTA 7 - ENUNCIADO
// =========================================

# Pregunta 7

Listar posts de octubre 2025 mostrando título y visualizaciones (usar $size en projection no aplica, solo título y visualizaciones)


// =========================================
// PREGUNTA 7 - OPCIÓN a
// =========================================

db.posts.find(
  {
    fecha_creacion: {
      $gte: ISODate("2025-10-01"),
      $lt: ISODate("2025-11-01")
    }
  },
  {
    titulo: 1,
    visualizaciones: 1,
    _id: 0
  }
)


// =========================================
// PREGUNTA 7 - OPCIÓN b
// =========================================

db.posts.find(
  {
    fecha_creacion: {
      $gte: ISODate("2025-10-01"),
      $lte: ISODate("2025-10-31")
    }
  },
  {
    titulo: 1,
    visualizaciones: 1,
    _id: 0
  }
)


// =========================================
// PREGUNTA 7 - OPCIÓN c
// =========================================

db.posts.find(
  {
    fecha_creacion: {
      $gte: ISODate("2025-10-01"),
      $lt: ISODate("2025-11-01")
    }
  },
  {
    titulo: 1,
    cantidad_comentarios: { $size: "$comentarios" },
    _id: 0
  }
)


// =========================================
// PREGUNTA 7 - OPCIÓN d
// =========================================

db.posts.find(
  {
    fecha_creacion: {
      $gte: "2025-10-01",
      $lt: "2025-11-01"
    }
  },
  {
    titulo: 1,
    visualizaciones: 1
  }
)


// =========================================
// PREGUNTA 8 - ENUNCIADO
// =========================================

# Pregunta 8

Agrupar posts por categoría y contar cuántos hay de cada una (usar $sortByCount)


// =========================================
// PREGUNTA 8 - OPCIÓN a
// =========================================

db.posts.aggregate([
  { $sortByCount: "cat" }
])


// =========================================
// PREGUNTA 8 - OPCIÓN b
// =========================================

db.posts.aggregate([
  { $sortByCount: "$categoria" }
])


// =========================================
// PREGUNTA 8 - OPCIÓN c
// =========================================

db.posts.aggregate([
  { $count: "categoria" }
])


// =========================================
// PREGUNTA 8 - OPCIÓN d
// =========================================

db.posts.aggregate([
  { $sortByCount: "categoria" }
])


// =========================================
// PREGUNTA 9 - ENUNCIADO
// =========================================

# Pregunta 9

Usando agregación, calcular el promedio de likes de los posts agrupados por país del autor.


// =========================================
// PREGUNTA 9 - OPCIÓN a
// =========================================

db.posts.aggregate([
  {
    $group: {
      _id: "$autor.pais",
      promedio_likes: { $mean: "$likes" }
    }
  }
])


// =========================================
// PREGUNTA 9 - OPCIÓN b
// =========================================

db.posts.aggregate([
  {
    $group: {
      _id: "autor.pais",
      promedio_likes: { $avg: "$likes" }
    }
  }
])


// =========================================
// PREGUNTA 9 - OPCIÓN c
// =========================================

db.posts.aggregate([
  {
    $group: {
      _id: "$autor.pais",
      promedio_likes: { $avg: "likes" }
    }
  }
])


// =========================================
// PREGUNTA 9 - OPCIÓN d
// =========================================

db.posts.aggregate([
  {
    $group: {
      _id: "$autor.pais",
      promedio_likes: { $avg: "$likes" }
    }
  }
])


// =========================================
// PREGUNTA 10 - ENUNCIADO
// =========================================

# Pregunta 10

Cambiar el campo disponible_streaming a true en todas las películas del año 2020
No se debe usar un metodo deprecado.


// =========================================
// PREGUNTA 10 - OPCIÓN a
// =========================================

db.peliculas.updateMany(
  { anio: 2020 },
  { $set: { disponible_streaming: true } }
)


// =========================================
// PREGUNTA 10 - OPCIÓN b
// =========================================

db.peliculas.updateOne(
  { anio: 2020 },
  { $set: { disponible_streaming: true } }
)


// =========================================
// PREGUNTA 10 - OPCIÓN c
// =========================================

db.peliculas.updateMany(
  { anio: 2020 },
  { disponible_streaming: true }
)


// =========================================
// PREGUNTA 10 - OPCIÓN d
// =========================================

db.peliculas.update(
  { anio: 2020 },
  { $set: { disponible_streaming: true } },
  { multi: true }
)


// =========================================
// PREGUNTA 11 - ENUNCIADO
// =========================================

# Pregunta 11

Eliminar todos los posts no publicados


// =========================================
// PREGUNTA 11 - OPCIÓN a
// =========================================

db.posts.deleteMany({ publicado: true })


// =========================================
// PREGUNTA 11 - OPCIÓN b
// =========================================

db.posts.deleteOne({ publicado: false })


// =========================================
// PREGUNTA 11 - OPCIÓN c
// =========================================

db.posts.deleteMany({ publicado: false })


// =========================================
// PREGUNTA 11 - OPCIÓN d
// =========================================

db.posts.remove({ publicado: false })


// =========================================
// PREGUNTA 12 - ENUNCIADO
// =========================================

# Pregunta 12

Usando agregación, obtener la calificación máxima de películas agrupadas por nacionalidad del director.


// =========================================
// PREGUNTA 12 - OPCIÓN a
// =========================================

db.peliculas.aggregate([
  {
    $group: {
      _id: "$director.nacionalidad",
      calificacion_maxima: { $max: "$calificacion" }
    }
  }
])


// =========================================
// PREGUNTA 12 - OPCIÓN b
// =========================================

db.peliculas.aggregate([
  {
    $group: {
      _id: "$director.nacionalidad",
      calificacion_maxima: { $maximum: "$calificacion" }
    }
  }
])


// =========================================
// PREGUNTA 12 - OPCIÓN c
// =========================================

db.peliculas.aggregate([
  {
    $group: {
      _id: "$director.nombre",
      calificacion_maxima: { $max: "$calificacion" }
    }
  }
])


// =========================================
// PREGUNTA 12 - OPCIÓN d
// =========================================

db.peliculas.aggregate([
  {
    $group: {
      _id: "director.nacionalidad",
      calificacion_maxima: { $max: "calificacion" }
    }
  }
])
