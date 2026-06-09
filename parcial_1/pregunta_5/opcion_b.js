
db.peliculas.find({ 
  anio: { 
    $gt: 2010, 
    $lt: 2020 
  } 
})