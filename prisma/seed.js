// prisma/seed.js
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding demo quote requests...");

  await prisma.quoteRequest.createMany({
    data: [
      {
        name: "James Whitmore",
        email: "james.whitmore@wpgroup.com",
        phone: "(212) 555-0191",
        company: "Whitmore Property Group",
        borough: "MANHATTAN",
        properties: 12,
        poolType: "COMMERCIAL",
        poolSize: "LARGE",
        services: JSON.stringify(["Weekly Maintenance", "DOH Compliance", "Opening & Closing"]),
        message: "We manage 12 luxury residential buildings in the Upper East Side. Looking for a reliable long-term partner.",
        status: "CONTACTED",
      },
      {
        name: "Sandra Chen",
        email: "s.chen@metropolitanmgmt.com",
        phone: "(718) 555-0247",
        company: "Metropolitan Management LLC",
        borough: "BROOKLYN",
        properties: 5,
        poolType: "RESIDENTIAL",
        poolSize: "MEDIUM",
        services: JSON.stringify(["Weekly Maintenance", "Emergency Response"]),
        message: "Portfolio of 5 buildings in Park Slope and Carroll Gardens. Need seasonal opening this May.",
        status: "NEW",
      },
      {
        name: "Robert Asante",
        email: "rasante@harborview.nyc",
        phone: "(646) 555-0318",
        company: "Harborview Realty Partners",
        borough: "QUEENS",
        properties: 3,
        poolType: "COMMERCIAL",
        poolSize: "OLYMPIC",
        services: JSON.stringify(["Weekly Maintenance", "DOH Compliance", "Chemical Balancing", "Equipment Repair"]),
        message: null,
        status: "QUOTED",
      },
    ],
  });

  console.log("Done. 3 demo leads created.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
