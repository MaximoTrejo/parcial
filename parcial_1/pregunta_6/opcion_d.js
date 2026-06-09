
db.posts.find(
  { likes: { $gt: 100 } },
  { titulo: 0, fecha_creacion: 0 }
)