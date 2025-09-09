-- This file is OUTDATED and should no longer be used
-- Use Prisma and the seed.js script to manage and seed the database
-- This file is kept for reference only
INSERT INTO
    users (
        id,
        first_name,
        last_name,
        email,
        password,
        role,
        default_guests,
        default_allergies
    )
VALUES
    (
        1,
        'Jean',
        'Dupont',
        'jean.dupont@example.com',
        'motdepasse1',
        'client',
        2,
        'fruits de mer'
    ),
    (
        2,
        'Marie',
        'Durand',
        'marie.durand@example.com',
        'motdepasse2',
        'client',
        4,
        NULL
    ),
    (
        3,
        'Pierre',
        'Lefevre',
        'pierre.lefevre@example.com',
        'motdepasse3',
        'client',
        1,
        'lactose'
    ),
    (
        4,
        'Sophie',
        'Martin',
        'sophie.martin@example.com',
        'motdepasse4',
        'client',
        3,
        NULL
    ),
    (
        5,
        'Lucas',
        'Petit',
        'lucas.petit@example.com',
        'motdepasse5',
        'client',
        2,
        'arachides'
    ),
    (
        6,
        'Chloé',
        'Roux',
        'chloe.roux@example.com',
        'motdepasse6',
        'client',
        5,
        'gluten'
    ),
    (
        7,
        'Alex',
        'Moreau',
        'alex.moreau@example.com',
        'motdepasse7',
        'client',
        2,
        'fruits à coque'
    ),
    (
        8,
        'Emma',
        'Fournier',
        'emma.fournier@example.com',
        'motdepasse8',
        'client',
        4,
        NULL
    ),
    (
        9,
        'Marc',
        'Girard',
        'marc.girard@example.com',
        'motdepasse9',
        'client',
        3,
        'œufs'
    ),
    (
        10,
        'Léa',
        'Dubois',
        'lea.dubois@example.com',
        'motdepasse10',
        'client',
        2,
        NULL
    );

INSERT INTO
    restaurant (
        id,
        max_capacity,
        lunch_opening_time,
        lunch_closing_time,
        dinner_opening_time,
        dinner_closing_time
    )
VALUES
    (
        1,
        50,
        '12:00:00',
        '14:00:00',
        '19:00:00',
        '22:00:00'
    );

INSERT INTO
    tables (id, restaurant_id, type, capacity, quantity)
VALUES
    (1, 1, '2', 2, 6),
    (2, 1, '4', 4, 8),
    (3, 1, '6', 6, 4),
    (4, 1, 'special', 10, 2);

INSERT INTO
    categories (id, title)
VALUES
    (1, 'Entrees'),
    (2, 'Plats principaux'),
    (3, 'Desserts'),
    (4, 'Boissons'),
    (5, 'Vins');

INSERT INTO
    dishes (id, title, description, price)
VALUES
    (
        1,
        'Salade de chevre chaud',
        'Salade verte, chevre chaud sur toast, miel et noix.',
        14.50
    ),
    (
        2,
        'Soupe a l''oignon gratinee',
        'Soupe traditionnelle a l''oignon, gratinee au fromage.',
        12.00
    ),
    (
        3,
        'Boeuf bourguignon',
        'Boeuf mijote dans une sauce au vin rouge, carottes et champignons.',
        22.00
    ),
    (
        4,
        'Steak frites',
        'Entrecote grillee servie avec des frites maison et une sauce au poivre.',
        24.50
    ),
    (
        5,
        'Poisson du jour',
        'Filet de poisson frais, legumes de saison et sauce citronnee.',
        21.00
    ),
    (
        6,
        'Creme brulee',
        'Dessert classique a la vanille, avec une croute de sucre caramélisée.',
        8.50
    ),
    (
        7,
        'Mousse au chocolat',
        'Mousse onctueuse au chocolat noir.',
        9.00
    ),
    (8, 'Eau minerale', 'Bouteille de 50cl.', 4.00),
    (9, 'Cafe', 'Expresso pur arabica.', 2.50),
    (
        10,
        'Verre de vin rouge',
        'Vin de la region.',
        7.00
    );

INSERT INTO
    category_dish (id, category_id, dish_id)
VALUES
    (1, 1, 1),
    (2, 1, 2),
    (3, 2, 3),
    (4, 2, 4),
    (5, 2, 5),
    (6, 3, 6),
    (7, 3, 7),
    (8, 4, 8),
    (9, 4, 9),
    (10, 5, 10);

INSERT INTO
    menus (id, title, description, price)
VALUES
    (
        1,
        'Menu du Marche',
        'Entree, plat et dessert du jour.',
        35.00
    ),
    (
        2,
        'Menu Degustation',
        'Selection du chef en cinq services.',
        60.00
    );

INSERT INTO
    menu_dish (id, menu_id, dish_id)
VALUES
    (1, 1, 1),
    (2, 1, 3),
    (3, 1, 6),
    (4, 2, 2),
    (5, 2, 5),
    (6, 2, 4),
    (7, 2, 7);

INSERT INTO
    images (id, dish_id, title, file_name)
VALUES
    (1, 1, 'Salade de chevre', 'salade-chevre.jpg'),
    (
        2,
        3,
        'Boeuf bourguignon',
        'boeuf-bourguignon.jpg'
    ),
    (3, 6, 'Creme brulee', 'creme-brulee.jpg'),
    (4, 5, 'Poisson du jour', 'poisson-jour.jpg');

INSERT INTO
    restaurant_dish (id, restaurant_id, dish_id)
VALUES
    (1, 1, 1),
    (2, 1, 3),
    (3, 1, 4),
    (4, 1, 5);

INSERT INTO
    restaurant_menu (id, restaurant_id, menu_id)
VALUES
    (1, 1, 1),
    (2, 1, 2);

INSERT INTO
    reservations (
        id,
        date,
        service,
        number_of_guests,
        allergies,
        user_id,
        restaurant_id
    )
VALUES
    (
        1,
        '2025-09-10',
        'dinner',
        4,
        'fruits de mer',
        1,
        1
    ),
    (2, '2025-09-11', 'lunch', 2, NULL, 2, 1),
    (3, '2025-09-12', 'dinner', 3, 'lactose', 3, 1),
    (4, '2025-09-13', 'dinner', 5, NULL, 4, 1),
    (5, '2025-09-14', 'lunch', 2, 'arachides', 5, 1),
    (6, '2025-09-15', 'dinner', 6, 'gluten', 6, 1),
    (7, '2025-09-16', 'dinner', 2, NULL, 7, 1),
    (8, '2025-09-17', 'lunch', 4, 'poissons', 8, 1),
    (9, '2025-09-18', 'dinner', 3, NULL, 9, 1),
    (10, '2025-09-19', 'lunch', 2, 'oeufs', 10, 1);

-- Fin du jeu de données de test
INSERT INTO
    categories (id, title)
VALUES
    (1, 'Entrées'),
    (2, 'Plats principaux'),
    (3, 'Desserts'),
    (4, 'Boissons'),
    (5, 'Vins');

INSERT INTO
    dishes (id, title, description, price)
VALUES
    (
        1,
        'Salade de chèvre chaud',
        'Salade verte, chèvre chaud sur toast, miel et noix.',
        14.50
    ),
    (
        2,
        'Soupe à l''oignon gratinée',
        'Soupe traditionnelle à l''oignon, gratinée au fromage.',
        12.00
    ),
    (
        3,
        'Boeuf bourguignon',
        'Bœuf mijoté dans une sauce au vin rouge, carottes et champignons.',
        22.00
    ),
    (
        4,
        'Steak frites',
        'Entrecôte grillée servie avec des frites maison et une sauce au poivre.',
        24.50
    ),
    (
        5,
        'Poisson du jour',
        'Filet de poisson frais, légumes de saison et sauce citronnée.',
        21.00
    ),
    (
        6,
        'Crème brûlée',
        'Dessert classique à la vanille, avec une croûte de sucre caramélisée.',
        8.50
    ),
    (
        7,
        'Mousse au chocolat',
        'Mousse onctueuse au chocolat noir.',
        9.00
    ),
    (8, 'Eau minérale', 'Bouteille de 50cl.', 4.00),
    (9, 'Café', 'Expresso pur arabica.', 2.50),
    (
        10,
        'Verre de vin rouge',
        'Vin de la région.',
        7.00
    );

INSERT INTO
    category_dish (id, category_id, dish_id)
VALUES
    (1, 1, 1), -- Salade de chèvre chaud est une entrée
    (2, 1, 2), -- Soupe à l'oignon est une entrée
    (3, 2, 3), -- Boeuf bourguignon est un plat principal
    (4, 2, 4), -- Steak frites est un plat principal
    (5, 2, 5), -- Poisson du jour est un plat principal
    (6, 3, 6), -- Crème brûlée est un dessert
    (7, 3, 7), -- Mousse au chocolat est un dessert
    (8, 4, 8), -- Eau minérale est une boisson
    (9, 4, 9), -- Café est une boisson
    (10, 5, 10);

-- Verre de vin rouge est un vin
INSERT INTO
    menus (id, title, description, price)
VALUES
    (
        1,
        'Menu du Marché',
        'Entrée, plat et dessert du jour.',
        35.00
    ),
    (
        2,
        'Menu Dégustation',
        'Sélection du chef en cinq services.',
        60.00
    );

INSERT INTO
    menu_dish (id, menu_id, dish_id)
VALUES
    (1, 1, 1), -- Entrée pour le Menu du Marché
    (2, 1, 3), -- Plat pour le Menu du Marché
    (3, 1, 6), -- Dessert pour le Menu du Marché
    (4, 2, 2), -- Entrée pour le Menu Dégustation
    (5, 2, 5), -- Plat 1 pour le Menu Dégustation
    (6, 2, 4), -- Plat 2 pour le Menu Dégustation
    (7, 2, 7);

-- Dessert pour le Menu Dégustation
INSERT INTO
    gallery_images (id, title, file_name)
VALUES
    (
        1,
        'Façade du restaurant',
        'facade-restaurant.jpg'
    ),
    (2, 'Salle de restaurant', 'salle-restaurant.jpg'),
    (
        3,
        'Plat Boeuf bourguignon',
        'boeuf-bourguignon.jpg'
    ),
    (4, 'Verre de vin', 'verre-vin.jpg'),
    (5, 'Terrasse extérieure', 'terrasse.jpg'),
    (
        6,
        'Détail de la décoration',
        'decoration-detail.jpg'
    ),
    (7, 'Crème brûlée', 'creme-brulee.jpg'),
    (8, 'Cuisine en action', 'cuisine-en-action.jpg'),
    (9, 'Cocktail maison', 'cocktail.jpg'),
    (10, 'Table dressée', 'table-dressee.jpg');

INSERT INTO
    restaurant_settings (
        id,
        max_capacity,
        lunch_opening_time,
        lunch_closing_time,
        dinner_opening_time,
        dinner_closing_time
    )
VALUES
    (
        1,
        50,
        '12:00:00',
        '14:00:00',
        '19:00:00',
        '22:00:00'
    );