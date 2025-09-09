-- OUTDATED FILE - DO NOT USE --
-- This SQL script have been generated from the Prisma schema and is kept for reference only.
-- Use Prisma "schema.prisma" and Migrate to manage the database schema.
CREATE TABLE
    User (
        id INT AUTO_INCREMENT PRIMARY KEY,
        first_name VARCHAR(255) NOT NULL,
        last_name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        role VARCHAR(255) NOT NULL,
        default_guests INT,
        default_allergies VARCHAR(255)
    );

CREATE TABLE
    Category (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL
    );

CREATE TABLE
    Dish (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description TEXT,
        price DECIMAL(10, 2) NOT NULL
    );

CREATE TABLE
    Menu (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description TEXT,
        price DECIMAL(10, 2) NOT NULL
    );

CREATE TABLE
    Image (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255),
        file_name VARCHAR(255) NOT NULL,
        dishId INT,
        FOREIGN KEY (dishId) REFERENCES Dish (id)
    );

CREATE TABLE
    Restaurant (
        id INT AUTO_INCREMENT PRIMARY KEY,
        lunch_opening_time DATETIME,
        lunch_closing_time DATETIME,
        dinner_opening_time DATETIME,
        dinner_closing_time DATETIME
    );

CREATE TABLE
    TableType (
        id INT AUTO_INCREMENT PRIMARY KEY,
        type VARCHAR(255) NOT NULL,
        capacity INT NOT NULL,
        quantity INT NOT NULL,
        restaurantId INT NOT NULL,
        FOREIGN KEY (restaurantId) REFERENCES Restaurant (id)
    );

CREATE TABLE
    Reservation (
        id INT AUTO_INCREMENT PRIMARY KEY,
        date DATETIME NOT NULL,
        service VARCHAR(255) NOT NULL,
        number_of_guests INT NOT NULL,
        allergies VARCHAR(255),
        userId INT NOT NULL,
        restaurantId INT NOT NULL,
        tableTypeId INT NOT NULL,
        FOREIGN KEY (userId) REFERENCES User (id),
        FOREIGN KEY (restaurantId) REFERENCES Restaurant (id),
        FOREIGN KEY (tableTypeId) REFERENCES TableType (id)
    );

-- Many-to-Many Join Tables
CREATE TABLE
    Category_Dish (
        categoryId INT NOT NULL,
        dishId INT NOT NULL,
        PRIMARY KEY (categoryId, dishId),
        FOREIGN KEY (categoryId) REFERENCES Category (id),
        FOREIGN KEY (dishId) REFERENCES Dish (id)
    );

CREATE TABLE
    Dish_Menu (
        dishId INT NOT NULL,
        menuId INT NOT NULL,
        PRIMARY KEY (dishId, menuId),
        FOREIGN KEY (dishId) REFERENCES Dish (id),
        FOREIGN KEY (menuId) REFERENCES Menu (id)
    );

CREATE TABLE
    Dish_Restaurant (
        dishId INT NOT NULL,
        restaurantId INT NOT NULL,
        PRIMARY KEY (dishId, restaurantId),
        FOREIGN KEY (dishId) REFERENCES Dish (id),
        FOREIGN KEY (restaurantId) REFERENCES Restaurant (id)
    );

CREATE TABLE
    Menu_Restaurant (
        menuId INT NOT NULL,
        restaurantId INT NOT NULL,
        PRIMARY KEY (menuId, restaurantId),
        FOREIGN KEY (menuId) REFERENCES Menu (id),
        FOREIGN KEY (restaurantId) REFERENCES Restaurant (id)
    );