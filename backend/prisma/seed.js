const { PrismaClient } = require("@prisma/client");
const { faker } = require("@faker-js/faker");

const prisma = new PrismaClient();

async function main() {
    // --- Users ---
    const users = [];
    for (let i = 0; i < 10; i++) {
        const user = await prisma.user.create({
            data: {
                first_name: faker.person.firstName(),
                last_name: faker.person.lastName(),
                email: faker.internet.email(),
                password: faker.internet.password(),
                role: faker.helpers.arrayElement(["customer", "admin"]),
                default_guests: faker.number.int({ min: 1, max: 6 }),
                default_allergies: faker.helpers.arrayElement([
                    "nuts",
                    "gluten",
                    "none",
                ]),
            },
        });
        users.push(user);
    }

    // --- Restaurants ---
    const restaurants = [];
    const restaurant = await prisma.restaurant.create({
        data: {
            lunch_opening_time: faker.date.recent(),
            lunch_closing_time: faker.date.recent(),
            dinner_opening_time: faker.date.recent(),
            dinner_closing_time: faker.date.recent(),
        },
    });
    restaurants.push(restaurant);

    // --- TableTypes ---
    const tableSizes = [
        { type: "2", capacity: 2 },
        { type: "4", capacity: 4 },
        { type: "6", capacity: 6 },
        { type: "special", capacity: 8 },
    ];
    const tableTypes = [];
    for (const table of tableSizes) {
        const tableType = await prisma.tableType.create({
            data: {
                restaurantId: restaurant.id,
                type: table.type,
                capacity: table.capacity,
                quantity: faker.number.int({ min: 2, max: 8 }),
            },
        });
        tableTypes.push(tableType);
    }

    // --- Categories ---
    const categories = [];
    for (let i = 0; i < 5; i++) {
        const category = await prisma.category.create({
            data: { title: faker.commerce.department() },
        });
        categories.push(category);
    }

    // --- Dishes ---
    const dishes = [];
    for (let i = 0; i < 20; i++) {
        const dish = await prisma.dish.create({
            data: {
                title: faker.commerce.productName(),
                description: faker.commerce.productDescription(),
                price: faker.number.float({ min: 5, max: 50 }),
                categories: {
                    connect: { id: faker.helpers.arrayElement(categories).id },
                }, // M:N
                restaurants: {
                    connect: { id: restaurant.id },
                }, // M:N
            },
        });
        dishes.push(dish);
    }

    // --- Menus ---
    const menus = [];
    for (let i = 0; i < 5; i++) {
        const menu = await prisma.menu.create({
            data: {
                title: faker.commerce.productName(),
                description: faker.commerce.productDescription(),
                price: faker.number.float({ min: 10, max: 100 }),
                dishes: {
                    connect: { id: faker.helpers.arrayElement(dishes).id },
                }, // M:N
                restaurants: {
                    connect: { id: restaurant.id },
                }, // M:N
            },
        });
        menus.push(menu);
    }

    // --- Reservations ---
    for (let i = 0; i < 15; i++) {
        await prisma.reservation.create({
            data: {
                date: faker.date.future(),
                service: faker.helpers.arrayElement(["lunch", "dinner"]),
                number_of_guests: faker.number.int({ min: 1, max: 6 }),
                allergies: faker.helpers.arrayElement([
                    "nuts",
                    "gluten",
                    "none",
                ]),
                userId: faker.helpers.arrayElement(users).id,
                restaurantId: restaurant.id,
                tableTypeId: faker.helpers.arrayElement(tableTypes).id,
            },
        });
    }

    console.log("Database seeded 🌱");
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
