
db.peliculas.update(
  { anio: 2020 },
  { $set: { disponible_streaming: true } },
  { multi: true }
)