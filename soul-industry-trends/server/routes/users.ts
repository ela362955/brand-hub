
import { Router } from "express";
import { PrismaClient } from "@prisma/client";

const router = Router();
const prisma = new PrismaClient();

// GET /api/users
router.get("/", async (req, res) => {
    try {
        const users = await prisma.user.findMany({
            orderBy: { id: "asc" },
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                franchiseeId: true,
            }
        });
        res.json(users);
    } catch (error) {
        console.error("Error fetching users:", error);
        res.status(500).json({ error: "Failed to fetch users" });
    }
});

// PUT /api/users/:id/franchisee
router.put("/:id/franchisee", async (req, res) => {
    try {
        const userId = parseInt(req.params.id);
        const { franchiseeId } = req.body;

        const updatedUser = await prisma.user.update({
            where: { id: userId },
            data: {
                franchiseeId: franchiseeId || null,
                role: franchiseeId ? "lecturer" : "user" // Auto-promote to lecturer if ID assigned
            },
        });

        // If promoting to lecturer, create empty profile if needed
        if (franchiseeId) {
            const existingProfile = await prisma.lecturerProfile.findUnique({ where: { userId } });
            if (!existingProfile) {
                await prisma.lecturerProfile.create({
                    data: {
                        userId,
                        displayName: updatedUser.name || "Lecturer",
                        sections: "[]"
                    }
                });
            }
        }

        res.json(updatedUser);
    } catch (error) {
        console.error("Error updating user:", error);
        res.status(500).json({ error: "Failed to update user" });
    }
});

export default router;
