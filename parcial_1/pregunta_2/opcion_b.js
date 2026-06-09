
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