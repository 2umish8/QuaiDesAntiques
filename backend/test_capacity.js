const axios = require("axios");

async function testFullCapacity() {
    console.log("🔥 Testing full capacity scenario...");

    // Try to make many reservations for the same date/service to fill up tables
    const testDate = "2025-12-31";
    const service = "dinner";

    let successCount = 0;
    let rejectionCount = 0;

    // Try to make 30 reservations (more than our total capacity)
    for (let i = 1; i <= 30; i++) {
        try {
            const response = await axios.post(
                "http://localhost:3000/api/reservations",
                {
                    guestCount: 4,
                    service: service,
                    date: testDate,
                    userId: 1,
                    allergies: null,
                }
            );

            if (response.status === 201) {
                successCount++;
                console.log(
                    `✅ Reservation ${i}: Success - Table type ${response.data.data.table_type.type}`
                );
            }
        } catch (error) {
            if (error.response && error.response.status === 409) {
                rejectionCount++;
                console.log(
                    `❌ Reservation ${i}: ${error.response.data.message}`
                );
            } else {
                console.log(
                    `⚠️ Reservation ${i}: Unexpected error - ${error.message}`
                );
            }
        }
    }

    console.log(`\n📊 Results:`);
    console.log(`   ✅ Successful reservations: ${successCount}`);
    console.log(`   ❌ Rejected reservations: ${rejectionCount}`);
    console.log(`   📊 Total attempts: 30`);
}

testFullCapacity().catch(console.error);
