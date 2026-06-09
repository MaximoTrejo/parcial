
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