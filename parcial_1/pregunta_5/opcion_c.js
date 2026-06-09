
db.peliculas.find({ 
  anio: { 
    $lte: 2020, 
    $gte: 2011 
  } 
})