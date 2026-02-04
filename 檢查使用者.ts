
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
    const email = "admin@example.com";
    const user = await prisma.user.findUnique({ where: { email } });

    if (user) {
        console.log("SUCCESS: Admin user found:", user.email, "Has Password:", !!user.password);
    } else {
        console.log("FAILURE: Admin user NOT found.");
    }
}

main()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
