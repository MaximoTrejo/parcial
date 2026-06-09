
db.peliculas.find({ 
  $or: [
    { anio: { $gte: 2010 } },
    { anio: { $lte: 2020 } }
  ]
})