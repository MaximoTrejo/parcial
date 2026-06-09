
db.peliculas.aggregate([
  {
    $group: {
      _id: "$director.nacionalidad",
      calificacion_maxima: { $maximum: "$calificacion" }
    }
  }
])
