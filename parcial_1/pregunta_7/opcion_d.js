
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