
db.peliculas.updateMany(
  { anio: 2020 },
  { $set: { disponible_streaming: true } }
)