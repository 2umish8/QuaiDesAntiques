// Fonction qui gère la création d'une réservation
const createReservation = (req, res) => {
  const { guestCount, service, date } = req.body;

  // checkup rapide
  if (!guestCount || !service || !date) {
    return res.status(400).json({
      message: "Tous les champs sont requis.",
    });
  }

  if (guestCount <= 0 || !Number.isInteger(guestCount)) {
    return res.status(400).json({
      message: "Le nombre de convives doit être un entier positif.",
    });
  }

  //console.log("Données reçues :", guestCount, service, date);

  // Avoir la bonne taille de table
  const idealTableSize = getIdealTableSize(guestCount);
  console.log("Taille de table idéale :", idealTableSize);
  res.status(200).json({
    message: "Réservation reçue (logique métier à venir)",
    data: { guestCount, service, date, idealTableSize },
  });
};

/* -------------------------------------------------------------------------- */
/*                                   Helpers                                  */
/* -------------------------------------------------------------------------- */

/* -------------------------------------------------------------------------- */

// Vérifie la disponibilité des tables
function checkTableAvailability(date, guestCount, service) {
  // #TODO: Vérifier la disponibilité des tables
  // Retourner true si des tables sont disponibles, false sinon
}

// Assigne la taille idéale de la table en fonction du nombre de convives
function getIdealTableSize(guestCount) {
  if (guestCount <= 2) return 2;
  if (guestCount <= 4) return 4;
  if (guestCount <= 6) return 6;
  if (guestCount > 6) return "special";
}

/* --------------------------------- export --------------------------------- */
module.exports = { createReservation };
