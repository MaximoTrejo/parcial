
db.posts.aggregate([
  {
    $group: {
      _id: "$categoria",
      total_visualizaciones: { $count: "$visualizaciones" }
    }
  }
])
