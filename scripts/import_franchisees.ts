
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
    const password = await bcrypt.hash("password123", 10);

    // 1. Create the Franchisee "Liu Yingtong" (TW516) - The user in the screenshot
    const franchisee = await prisma.user.upsert({
        where: { email: "tw516@example.com" },
        update: {},
        create: {
            email: "tw516@example.com",
            password,
            name: "劉映彤",
            role: "franchisee",
            franchiseeId: "TW516"
        },
    });

    console.log("Created/Found Franchisee:", franchisee.name);

    // 2. Create some sample customers/downlines for this franchisee
    const customer1 = await prisma.user.upsert({
        where: { email: "customer1@example.com" },
        update: { uplineId: franchisee.id },
        create: {
            email: "customer1@example.com",
            password,
            name: "張小美",
            role: "user",
            uplineId: franchisee.id,
        },
    });

    const customer2 = await prisma.user.upsert({
        where: { email: "customer2@example.com" },
        update: { uplineId: franchisee.id },
        create: {
            email: "customer2@example.com",
            password,
            name: "雖然是",
            role: "user",
            uplineId: franchisee.id,
        },
    });

    console.log("Created/Updated Downlines for TW516");
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
