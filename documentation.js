// ------------------ Inserciones ------------------

db.users.insertMany([
  {
    name: "Ana Torres",
    email: "ana.torres@example.com",
    country: "México",
    prefer_genders: ["Drama", "Romance"],
    historial_looks: [3455]
  },
  {
    name: "Carlos Ruiz",
    email: "carlos.ruiz@example.com",
    country: "Argentina",
    prefer_genders: ["Acción", "Suspenso"],
    historial_looks: [2334]
  }
]);

db.contents.insertMany([
  {
    type: "película",
    tittle: "Inception",
    duration: 148,
    year: 2010,
    genders: ["Ciencia ficción", "Acción"],
    actors: ["Leonardo DiCaprio"],
    score: []
  },
  {
    type: "serie",
    tittle: "Stranger Things",
    duration: 50,
    year: 2016,
    genders: ["Terror", "Drama"],
    actors: ["Millie Bobby Brown"],
    score: []
  }
]);

db.lists.insertOne({
  user_id: ObjectId("1"),
  name_list: "Mi Lista de Acción",
  creation_date: new Date(),
  tittles: [ObjectId("1")]
});

// ------------------ Consultas con find ------------------

// Películas con más de 2 horas
db.contents.find({ duration: { $gt: 120 } });

// Usuarios que vieron más de 5 contenidos
db.users.find({ "historial_looks.5": { $exists: true } });

// Buscar películas por género
db.contents.find({ genders: { $in: ["Acción"] } });

// Buscar por título con regex
db.contents.find({ tittle: { $regex: "in", $options: "i" } });

// ------------------ Actualizaciones ------------------

// Agregar reseña a una película
db.contents.updateOne(
  { tittles: "Inception" },
  {
    $push: {
      score: {
        user_id: ObjectId("1"),
        score: 4,
        coment: "Muy buena"
      }
    }
  }
);

// Actualizar país del usuario
db.users.updateOne(
  { email: "carlos.ruiz@example.com" },
  { $set: { country: "Chile" } }
);

// ------------------ Eliminaciones ------------------

// Eliminar contenido específico
db.contents.deleteOne({ tittle: "Stranger Things" });

// Eliminar usuarios de un país
db.users.deleteMany({ country: "Venezuela" });

// ------------------ Índices ------------------

// Índice por título
db.contents.createIndex({ tittle: 1 });

// Índice por género
db.contents.createIndex({ genders: 1 });

// Ver los índices
db.contents.getIndexes();

// ------------------ Agregaciones ------------------

// Promedio de calificación por película
db.contents.aggregate([
  { $unwind: "$valorations" },
  {
    $group: {
      _id: "$tittle",
      promedio: { $avg: "$valorations.score" }
    }
  }
]);

// Número total de contenidos vistos por usuario
db.users.aggregate([
  {
    $project: {
      name: 1,
      total_looks: { $size: "$historial_looks" }
    }
  }
]);

// Géneros más populares
db.contents.aggregate([
  { $unwind: "$genders" },
  {
    $group: {
      _id: "$genders",
      total: { $sum: 1 }
    }
  },
  { $sort: { total: -1 } }
]);
