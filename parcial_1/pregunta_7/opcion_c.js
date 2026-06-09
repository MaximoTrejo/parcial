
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