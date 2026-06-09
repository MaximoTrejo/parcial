
db.posts.aggregate([
  {
    $group: {
      _id: "$autor.pais",
      promedio_likes: { $avg: "$likes" }
    }
  }
])
