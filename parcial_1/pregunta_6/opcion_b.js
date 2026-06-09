
db.posts.find(
  { likes: { $gt: 100 } },
  { titulo: 1, fecha_creacion: 1 }
)