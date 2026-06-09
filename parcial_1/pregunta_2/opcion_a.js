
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