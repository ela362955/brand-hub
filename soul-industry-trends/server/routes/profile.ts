
import { Router } from "express";
import { PrismaClient } from "@prisma/client";

const router = Router();
const prisma = new PrismaClient();

// Initial Default Sections
const DEFAULT_SECTIONS = [
    {
        id: "1",
        type: "hero",
        title: "主視覺",
        headline: "您的標題",
        subheadline: "您的副標題或頭銜",
        bgImage: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&q=80&w=2000",
        avatar: "",
    },
    {
        id: "2",
        type: "about",
        title: "關於我",
        content: "請在此輸入您的介紹...",
    },
    {
        id: "3",
        type: "contact",
        title: "聯絡資訊",
        email: "",
        lineId: "",
        bookingLink: "",
    }
];

// GET /api/profile
// In a real app, this would use the logged-in user's ID from the session/token.
// For now, we'll mock it or pass a userId query param for testing, 
// OR assume a specific user (e.g., ID 2 for demo purposes).
router.get("/", async (req, res) => {
    try {
        // TODO: Get userId from session. Hardcoding to '2' (Kathy) for demo if not provided.
        // Or if we want to simulate Admin editing their own profile.
        // Let's assume userId = 2 for "Kathy" demo.
        const userId = 2;

        let profile = await prisma.lecturerProfile.findUnique({
            where: { userId: userId },
        });

        if (!profile) {
            // Auto-create if not exists (Lazy creation)
            profile = await prisma.lecturerProfile.create({
                data: {
                    userId: userId,
                    displayName: "New Lecturer",
                    sections: JSON.stringify(DEFAULT_SECTIONS),
                }
            });
        }

        res.json(profile);
    } catch (error) {
        console.error("Error fetching profile:", error);
        res.status(500).json({ error: "Failed to fetch profile" });
    }
});

// PUT /api/profile
router.put("/", async (req, res) => {
    try {
        const userId = 2; // TODO: Get from session
        const { displayName, title, bio, avatarUrl, themeColor, sections, isPublished } = req.body;

        const updatedProfile = await prisma.lecturerProfile.update({
            where: { userId: userId },
            data: {
                displayName,
                title,
                bio,
                avatarUrl,
                themeColor,
                sections, // Should be passed as JSON string or handled by Prisma if valid
                isPublished
            }
        });

        res.json(updatedProfile);
    } catch (error) {
        console.error("Error updating profile:", error);
        res.status(500).json({ error: "Failed to update profile" });
    }
});

export default router;
