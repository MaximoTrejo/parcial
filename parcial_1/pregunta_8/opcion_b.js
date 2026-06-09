
db.posts.aggregate([
  { $sortByCount: "$categoria" }
])

