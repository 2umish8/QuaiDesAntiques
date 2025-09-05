// Importer express
const express = require("express");

// Créer une application express
const app = express();

// Middleware pour lire le JSON envoyé par le client
app.use(express.json());

// Import de la route des réservations
const reservationRoutes = require("./routes/reservations");
app.use("/api/reservations", reservationRoutes);

// Créer une route de test
app.get("/", (req, res) => {
  res.send("Serveur Express opérationnel !");
});

// Lancer le serveur sur le port 3000
app.listen(3000, () => {
  console.log("Serveur démarré sur http://localhost:3000");
});
