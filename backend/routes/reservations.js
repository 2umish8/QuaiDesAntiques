const express = require("express");
const router = express.Router();
const {
    createReservation,
    getAllReservations,
} = require("../controllers/reservationController");

// Route GET pour obtenir toutes les réservations
router.get("/", getAllReservations);

// Route POST pour créer une réservation
router.post("/", createReservation);

module.exports = router;
