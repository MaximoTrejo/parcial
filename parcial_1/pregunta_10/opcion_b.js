
db.peliculas.updateOne(
  { anio: 2020 },
  { $set: { disponible_streaming: true } }
)