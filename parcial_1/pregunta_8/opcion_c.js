
db.posts.aggregate([
  { $count: "categoria" }
])