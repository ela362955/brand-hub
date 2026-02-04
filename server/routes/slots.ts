import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

// 取得講師的可預約時段 (公開 - 學員可查看)
router.get('/lecturer/:lecturerId', async (req: Request, res: Response) => {
    try {
        const lecturerId = parseInt(req.params.lecturerId);

        const slots = await prisma.availableSlot.findMany({
            where: {
                lecturerId,
                isBooked: false,
                datetime: {
                    gte: new Date() // 只顯示未來的時段
                }
            },
            orderBy: { datetime: 'asc' }
        });

        res.json(slots.map(slot => ({
            id: slot.id,
            datetime: slot.datetime.toISOString(),
            duration: slot.duration,
            type: slot.type,
            price: slot.price.toString(),
            format: slot.format
        })));
    } catch (error) {
        console.error('Get available slots error:', error);
        res.status(500).json({ error: '取得時段失敗' });
    }
});

// 取得我的可預約時段 (講師用)
router.get('/my', async (req: Request, res: Response) => {
    try {
        // @ts-ignore
        const userId = req.user?.id;

        if (!userId) {
            return res.status(401).json({ error: '請先登入' });
        }

        const slots = await prisma.availableSlot.findMany({
            where: { lecturerId: userId },
            orderBy: { datetime: 'asc' }
        });

        res.json(slots.map(slot => ({
            id: slot.id,
            datetime: slot.datetime.toISOString(),
            duration: slot.duration,
            type: slot.type,
            price: slot.price.toString(),
            format: slot.format,
            isBooked: slot.isBooked
        })));
    } catch (error) {
        console.error('Get my slots error:', error);
        res.status(500).json({ error: '取得時段失敗' });
    }
});

// 新增可預約時段 (講師用)
router.post('/', async (req: Request, res: Response) => {
    try {
        // @ts-ignore
        const userId = req.user?.id;

        if (!userId) {
            return res.status(401).json({ error: '請先登入' });
        }

        const { datetime, duration, type, price, format } = req.body;

        if (!datetime) {
            return res.status(400).json({ error: '請提供時間' });
        }

        const slot = await prisma.availableSlot.create({
            data: {
                lecturerId: userId,
                datetime: new Date(datetime),
                duration: duration || 60,
                type: type || '一對一諮詢',
                price: price || 0,
                format: format || 'online'
            }
        });

        res.json({
            success: true,
            slot: {
                id: slot.id,
                datetime: slot.datetime.toISOString(),
                duration: slot.duration,
                type: slot.type,
                price: slot.price.toString(),
                format: slot.format
            }
        });
    } catch (error) {
        console.error('Create slot error:', error);
        res.status(500).json({ error: '建立時段失敗' });
    }
});

// 批量新增時段 (講師用)
router.post('/batch', async (req: Request, res: Response) => {
    try {
        // @ts-ignore
        const userId = req.user?.id;

        if (!userId) {
            return res.status(401).json({ error: '請先登入' });
        }

        const { slots } = req.body; // Array of { datetime, duration, type, price, format }

        if (!slots || !Array.isArray(slots)) {
            return res.status(400).json({ error: '請提供時段陣列' });
        }

        const createdSlots = await prisma.availableSlot.createMany({
            data: slots.map((slot: any) => ({
                lecturerId: userId,
                datetime: new Date(slot.datetime),
                duration: slot.duration || 60,
                type: slot.type || '一對一諮詢',
                price: slot.price || 0,
                format: slot.format || 'online'
            }))
        });

        res.json({ success: true, count: createdSlots.count });
    } catch (error) {
        console.error('Batch create slots error:', error);
        res.status(500).json({ error: '批量建立時段失敗' });
    }
});

// 刪除時段 (講師用)
router.delete('/:id', async (req: Request, res: Response) => {
    try {
        // @ts-ignore
        const userId = req.user?.id;
        const slotId = parseInt(req.params.id);

        if (!userId) {
            return res.status(401).json({ error: '請先登入' });
        }

        // 確認是該講師的時段
        const slot = await prisma.availableSlot.findFirst({
            where: {
                id: slotId,
                lecturerId: userId
            }
        });

        if (!slot) {
            return res.status(404).json({ error: '找不到時段' });
        }

        if (slot.isBooked) {
            return res.status(400).json({ error: '此時段已被預約，無法刪除' });
        }

        await prisma.availableSlot.delete({
            where: { id: slotId }
        });

        res.json({ success: true });
    } catch (error) {
        console.error('Delete slot error:', error);
        res.status(500).json({ error: '刪除時段失敗' });
    }
});

export default router;
