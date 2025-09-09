const axios = require("axios");

const BASE_URL = "http://localhost:3000/api/reservations";

// Test function to create a reservation
async function testCreateReservation() {
    console.log("🧪 Testing reservation creation...\n");

    // First, let's get all existing reservations to see the current state
    try {
        console.log("📋 Checking current reservations...");
        const existingReservations = await axios.get(BASE_URL);
        console.log(
            `Current reservations count: ${existingReservations.data.count}`
        );
        console.log("---\n");
    } catch (error) {
        console.log(
            "Error getting existing reservations:",
            error.response?.data || error.message
        );
    }

    // Test case 1: Normal reservation (should work)
    try {
        console.log("✅ Test 1: Normal reservation for 2 guests");
        const reservationData = {
            guestCount: 2,
            service: "lunch",
            date: "2025-12-25",
            userId: 1,
            allergies: "none",
        };

        const response = await axios.post(BASE_URL, reservationData);
        console.log("✅ Success:", response.data.message);
        console.log(
            "Table assigned:",
            response.data.data.table_type.type,
            "capacity:",
            response.data.data.table_type.capacity
        );
        console.log("---\n");
    } catch (error) {
        console.log(
            "❌ Error:",
            error.response?.data?.message || error.message
        );
        console.log("---\n");
    }

    // Test case 2: Large group (should get special table or escalate)
    try {
        console.log("✅ Test 2: Large group reservation for 8 guests");
        const reservationData = {
            guestCount: 8,
            service: "dinner",
            date: "2025-12-25",
            userId: 2,
            allergies: "gluten",
        };

        const response = await axios.post(BASE_URL, reservationData);
        console.log("✅ Success:", response.data.message);
        console.log(
            "Table assigned:",
            response.data.data.table_type.type,
            "capacity:",
            response.data.data.table_type.capacity
        );
        console.log("---\n");
    } catch (error) {
        console.log(
            "❌ Error:",
            error.response?.data?.message || error.message
        );
        console.log("---\n");
    }

    // Test case 3: Try to fill up tables to test availability logic
    console.log("🔄 Test 3: Testing table availability limits...");
    for (let i = 0; i < 15; i++) {
        try {
            const reservationData = {
                guestCount: 4,
                service: "lunch",
                date: "2025-12-26",
                userId: (i % 10) + 1, // Cycle through users 1-10
                allergies: null,
            };

            const response = await axios.post(BASE_URL, reservationData);
            console.log(
                `Reservation ${i + 1}: ✅ Table type ${
                    response.data.data.table_type.type
                } assigned`
            );
        } catch (error) {
            console.log(
                `Reservation ${i + 1}: ❌ ${
                    error.response?.data?.message || error.message
                }`
            );
            break; // Stop when tables are full
        }
    }
    console.log("---\n");

    // Final state check
    try {
        console.log("📋 Final reservation count...");
        const finalReservations = await axios.get(BASE_URL);
        console.log(`Total reservations: ${finalReservations.data.count}`);

        // Group by service and date
        const byServiceAndDate = finalReservations.data.data.reduce(
            (acc, res) => {
                const key = `${res.service} - ${res.date.split("T")[0]}`;
                acc[key] = (acc[key] || 0) + 1;
                return acc;
            },
            {}
        );

        console.log("Reservations by service and date:");
        Object.entries(byServiceAndDate).forEach(([key, count]) => {
            console.log(`  ${key}: ${count} reservations`);
        });
    } catch (error) {
        console.log(
            "Error getting final reservations:",
            error.response?.data || error.message
        );
    }
}

// Test function for invalid data
async function testValidation() {
    console.log("\n🔍 Testing input validation...\n");

    const invalidCases = [
        {
            name: "Missing required fields",
            data: { guestCount: 2 },
        },
        {
            name: "Invalid guest count (negative)",
            data: {
                guestCount: -1,
                service: "lunch",
                date: "2025-12-25",
                userId: 1,
            },
        },
        {
            name: "Invalid guest count (decimal)",
            data: {
                guestCount: 2.5,
                service: "lunch",
                date: "2025-12-25",
                userId: 1,
            },
        },
        {
            name: "Invalid service",
            data: {
                guestCount: 2,
                service: "breakfast",
                date: "2025-12-25",
                userId: 1,
            },
        },
        {
            name: "Non-existent user",
            data: {
                guestCount: 2,
                service: "lunch",
                date: "2025-12-25",
                userId: 999,
            },
        },
    ];

    for (const testCase of invalidCases) {
        try {
            console.log(`❌ Testing: ${testCase.name}`);
            await axios.post(BASE_URL, testCase.data);
            console.log(
                "⚠️ Unexpected success - validation should have failed"
            );
        } catch (error) {
            console.log(
                `✅ Correctly rejected: ${
                    error.response?.data?.message || error.message
                }`
            );
        }
        console.log("---");
    }
}

// Run the tests
async function runAllTests() {
    console.log("🚀 Starting Reservation System Tests\n");
    console.log("=".repeat(50));

    await testCreateReservation();
    await testValidation();

    console.log("\n" + "=".repeat(50));
    console.log("🏁 Tests completed!");
}

runAllTests().catch(console.error);
