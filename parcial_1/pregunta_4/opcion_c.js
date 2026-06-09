
db.posts.aggregate([
  {
    $group: {
      _id: "$categoria",
      total_visualizaciones: { $sum: 1 }
    }
  }
])
