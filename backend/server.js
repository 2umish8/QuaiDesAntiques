// Charger les variables d'environnement (si présentes) et importer express
require('dotenv').config();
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

// Lancer le serveur sur le port défini dans l'environnement ou 3000
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
