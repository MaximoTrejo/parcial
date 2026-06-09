
db.posts.aggregate([
  {
    $group: {
      _id: "$autor.pais",
      promedio_likes: { $mean: "$likes" }
    }
  }
])
