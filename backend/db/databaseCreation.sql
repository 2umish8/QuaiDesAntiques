CREATE TABLE IF NOT EXISTS users (
    id INT PRIMARY KEY,
    first_name VARCHAR(255),
    last_name VARCHAR(255),
    email VARCHAR(255),
    password VARCHAR(255),
    role VARCHAR(255),
    default_guests INT,
    default_allergies VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS categories (
    id INT PRIMARY KEY,
    title VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS dishes (
    id INT PRIMARY KEY,
    title VARCHAR(255),
    description TEXT,
    price DECIMAL(10, 2)
);

CREATE TABLE IF NOT EXISTS menus (
    id INT PRIMARY KEY,
    title VARCHAR(255),
    description TEXT,
    price DECIMAL(10, 2)
);

CREATE TABLE IF NOT EXISTS images (
    id INT PRIMARY KEY,
    dish_id INT,
    title VARCHAR(255),
    file_name VARCHAR(255),
    FOREIGN KEY (dish_id) REFERENCES dishes(id)
);

CREATE TABLE IF NOT EXISTS restaurant (
    id INT PRIMARY KEY,
    max_capacity INT,
    lunch_opening_time TIME,
    lunch_closing_time TIME,
    dinner_opening_time TIME,
    dinner_closing_time TIME
);

CREATE TABLE IF NOT EXISTS tables (
    id INT PRIMARY KEY,
    restaurant_id INT,
    type VARCHAR(50), -- "2", "4", "6", "special"
    capacity INT,
    quantity INT,
    FOREIGN KEY (restaurant_id) REFERENCES restaurant(id)
);

CREATE TABLE IF NOT EXISTS menu_dish (
    id INT PRIMARY KEY,
    menu_id INT,
    dish_id INT,
    FOREIGN KEY (menu_id) REFERENCES menus(id),
    FOREIGN KEY (dish_id) REFERENCES dishes(id)
);

CREATE TABLE IF NOT EXISTS category_dish (
    id INT PRIMARY KEY,
    category_id INT,
    dish_id INT,
    FOREIGN KEY (category_id) REFERENCES categories(id),
    FOREIGN KEY (dish_id) REFERENCES dishes(id)
);

CREATE TABLE IF NOT EXISTS reservations (
    id INT PRIMARY KEY,
    date DATE,
    service VARCHAR(50),
    number_of_guests INT,
    allergies VARCHAR(255),
    user_id INT,
    restaurant_id INT,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (restaurant_id) REFERENCES restaurant(id)
);

CREATE TABLE IF NOT EXISTS restaurant_dish (
    id INT PRIMARY KEY,
    restaurant_id INT,
    dish_id INT,
    FOREIGN KEY (restaurant_id) REFERENCES restaurant(id),
    FOREIGN KEY (dish_id) REFERENCES dishes(id)
);

CREATE TABLE IF NOT EXISTS restaurant_menu (
    id INT PRIMARY KEY,
    restaurant_id INT,
    menu_id INT,
    FOREIGN KEY (restaurant_id) REFERENCES restaurant(id),
    FOREIGN KEY (menu_id) REFERENCES menus(id)
);
