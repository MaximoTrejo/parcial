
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