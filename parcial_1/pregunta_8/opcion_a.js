
db.posts.aggregate([
  { $sortByCount: "cat" }
])

