const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// Fonction qui gère la création d'une réservation
const createReservation = async (req, res) => {
    try {
        const { guestCount, service, date, userId, allergies } = req.body;

        // Validation des données d'entrée
        if (!guestCount || !service || !date || !userId) {
            return res.status(400).json({
                message:
                    "Tous les champs requis doivent être fournis (guestCount, service, date, userId).",
            });
        }

        if (guestCount <= 0 || !Number.isInteger(guestCount)) {
            return res.status(400).json({
                message: "Le nombre de convives doit être un entier positif.",
            });
        }

        if (!["lunch", "dinner"].includes(service)) {
            return res.status(400).json({
                message: "Le service doit être 'lunch' ou 'dinner'.",
            });
        }

        // Vérification de l'existence de l'utilisateur
        const user = await prisma.user.findUnique({
            where: { id: userId },
        });

        if (!user) {
            return res.status(404).json({
                message: "Utilisateur non trouvé.",
            });
        }

        // Rechercher le restaurant (pour l'instant on prend le premier)
        const restaurant = await prisma.restaurant.findFirst();
        if (!restaurant) {
            return res.status(500).json({
                message: "Aucun restaurant configuré.",
            });
        }

        // Vérifier la disponibilité des tables
        const availableTable = await findAvailableTable(
            date,
            guestCount,
            service,
            restaurant.id
        );

        if (!availableTable) {
            return res.status(409).json({
                message:
                    "Désolé, aucune table n'est disponible pour ce service. Veuillez choisir un autre horaire.",
            });
        }

        // Créer la réservation
        const reservation = await prisma.reservation.create({
            data: {
                date: new Date(date),
                service: service,
                number_of_guests: guestCount,
                allergies: allergies || null,
                userId: userId,
                restaurantId: restaurant.id,
                tableTypeId: availableTable.id,
            },
            include: {
                user: {
                    select: {
                        first_name: true,
                        last_name: true,
                        email: true,
                    },
                },
                table_type: true,
                restaurant: true,
            },
        });

        res.status(201).json({
            message: "Réservation créée avec succès.",
            data: reservation,
        });
    } catch (error) {
        console.error("Erreur lors de la création de la réservation:", error);
        res.status(500).json({
            message: "Erreur interne du serveur.",
            error: error.message,
        });
    }
};

/* -------------------------------------------------------------------------- */
/*                                   Helpers                                  */
/* -------------------------------------------------------------------------- */

// Fonction principale qui trouve une table disponible selon la logique métier
async function findAvailableTable(date, guestCount, service, restaurantId) {
    // Obtenir la taille de table idéale
    const idealTableSize = getIdealTableSize(guestCount);

    // Essayer d'abord la taille idéale
    let availableTable = await checkTableTypeAvailability(
        date,
        idealTableSize,
        service,
        restaurantId
    );

    if (availableTable) {
        return availableTable;
    }

    // Si la taille idéale n'est pas disponible, essayer les tailles supérieures
    const tableSizes = [2, 4, 6, "special"];
    const currentIndex = tableSizes.indexOf(idealTableSize);

    for (let i = currentIndex + 1; i < tableSizes.length; i++) {
        availableTable = await checkTableTypeAvailability(
            date,
            tableSizes[i],
            service,
            restaurantId
        );
        if (availableTable) {
            return availableTable;
        }
    }

    // Aucune table disponible
    return null;
}

// Vérifie la disponibilité d'un type de table spécifique
async function checkTableTypeAvailability(
    date,
    tableSize,
    service,
    restaurantId
) {
    try {
        // Convertir la taille de table en string pour la recherche
        const tableTypeString = tableSize.toString();

        // Récupérer les informations du type de table
        const tableType = await prisma.tableType.findFirst({
            where: {
                restaurantId: restaurantId,
                type: tableTypeString,
            },
        });

        if (!tableType) {
            console.log(
                `Type de table '${tableTypeString}' non trouvé pour le restaurant ${restaurantId}`
            );
            return null;
        }

        // Calculer le nombre de réservations existantes pour ce type de table, cette date et ce service
        const existingReservations = await prisma.reservation.count({
            where: {
                restaurantId: restaurantId,
                tableTypeId: tableType.id,
                service: service,
                date: {
                    equals: new Date(date),
                },
            },
        });

        console.log(
            `Table type ${tableTypeString}: ${existingReservations}/${tableType.quantity} réservations`
        );

        // Vérifier si il reste des tables disponibles
        if (existingReservations < tableType.quantity) {
            return tableType;
        }

        return null;
    } catch (error) {
        console.error(
            "Erreur lors de la vérification de disponibilité:",
            error
        );
        return null;
    }
}

// Assigne la taille idéale de la table en fonction du nombre de convives
function getIdealTableSize(guestCount) {
    if (guestCount <= 2) return 2;
    if (guestCount <= 4) return 4;
    if (guestCount <= 6) return 6;
    if (guestCount > 6) return "special";
}

// Fonction pour obtenir toutes les réservations (pour testing/admin)
const getAllReservations = async (req, res) => {
    try {
        const reservations = await prisma.reservation.findMany({
            include: {
                user: {
                    select: {
                        first_name: true,
                        last_name: true,
                        email: true,
                    },
                },
                table_type: true,
                restaurant: true,
            },
            orderBy: {
                date: "asc",
            },
        });

        res.status(200).json({
            message: "Réservations récupérées avec succès.",
            data: reservations,
            count: reservations.length,
        });
    } catch (error) {
        console.error(
            "Erreur lors de la récupération des réservations:",
            error
        );
        res.status(500).json({
            message: "Erreur interne du serveur.",
            error: error.message,
        });
    }
};

/* --------------------------------- export --------------------------------- */
module.exports = { createReservation, getAllReservations };
