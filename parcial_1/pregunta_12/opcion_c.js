
db.peliculas.aggregate([
  {
    $group: {
      _id: "$director.nombre",
      calificacion_maxima: { $max: "$calificacion" }
    }
  }
])
