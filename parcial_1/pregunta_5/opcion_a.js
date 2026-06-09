
db.peliculas.find({ 
  anio: { 
    $gte: 2010, 
    $lte: 2020 
  } 
})