const express = require("express");
const router = express.Router();
const { createReservation } = require("../controllers/reservationController");

// Route POST pour créer une réservation
router.post("/", createReservation);

module.exports = router;
