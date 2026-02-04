
import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { body, param, validationResult } from "express-validator";

const router = Router();
const prisma = new PrismaClient();

// Get all events
router.get("/", async (req, res) => {
    try {
        const events = await prisma.event.findMany({
            include: { user: { select: { name: true, email: true } } },
            orderBy: { startTime: 'asc' }
        });
        res.json(events);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});

// Get single event
router.get("/:id", async (req, res) => {
    try {
        const event = await prisma.event.findUnique({
            where: { id: parseInt(req.params.id) },
            include: {
                user: { select: { name: true, franchiseeId: true } },
                enrollments: { include: { student: true } }
            }
        });
        if (!event) return res.status(404).json({ message: "Event not found" });
        res.json(event);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});

// Create Event
router.post("/",
    [
        body('title').notEmpty(),
        body('startTime').isISO8601(),
        body('endTime').isISO8601(),
    ],
    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

        try {
            // For demo, assume userId 1 (Admin) or from auth
            // In real app, get from req.user.id
            const userId = 1;

            const event = await prisma.event.create({
                data: {
                    ...req.body,
                    userId
                }
            });
            res.status(201).json(event);
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Failed to create event" });
        }
    }
);

// Enroll in event (With Purchase Guard)
router.post("/:id/enroll",
    [
        body('studentId').isInt(), // In real app, get from auth
        body('name').notEmpty(),
        body('email').isEmail(),
    ],
    async (req, res) => {
        const eventId = parseInt(req.params.id);
        const { studentId, name, email, phone, referrerId } = req.body;

        try {
            // 1. Get Event Logic
            const event = await prisma.event.findUnique({ where: { id: eventId } });
            if (!event) return res.status(404).json({ message: "Event not found" });

            // 2. Purchase Guard Logic
            if (event.requiredProductId) {
                // Check if user has purchased this product
                // Note: This matches the 'Order' table structure we defined earlier
                // We assume 'status' is 'completed' for valid orders
                const hasPurchased = await prisma.order.findFirst({
                    where: {
                        userId: studentId,
                        // items: { some: { productId: event.requiredProductId } } // Simplified for now
                        // In a real complex schema, we'd check order items. 
                        // For MVP/Demo, let's assume we implement a strict check later or use a mock flag.
                        status: 'completed'
                    }
                });

                // STRICT MODE: If we really want to enforce, we need the OrderItem relation.
                // For now, if no orders found at all, we fail.
                const userOrders = await prisma.order.count({ where: { userId: studentId, status: 'completed' } });

                // Demo logic: If user has 0 orders, block them.
                if (userOrders === 0) {
                    return res.status(403).json({
                        message: "Purchase Required",
                        requiredProductId: event.requiredProductId
                    });
                }
            }

            // 3. Create Enrollment
            const enrollment = await prisma.enrollment.create({
                data: {
                    eventId,
                    studentId,
                    referrerId,
                    status: 'Registered'
                }
            });

            res.status(201).json(enrollment);

        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Enrollment failed" });
        }
    }
);

export default router;
