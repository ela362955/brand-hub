import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

// 取得講師的所有通知
router.get('/', async (req: Request, res: Response) => {
    try {
        // @ts-ignore
        const userId = req.user?.id;

        if (!userId) {
            return res.status(401).json({ error: '請先登入' });
        }

        const notifications = await prisma.notification.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
            take: 50 // 最多取 50 筆
        });

        const formattedNotifications = notifications.map(n => ({
            id: n.id,
            type: n.type,
            title: n.title,
            message: n.message,
            read: n.read,
            metadata: JSON.parse(n.metadata),
            createdAt: n.createdAt.toISOString()
        }));

        res.json(formattedNotifications);
    } catch (error) {
        console.error('Get notifications error:', error);
        res.status(500).json({ error: '取得通知失敗' });
    }
});

// 取得未讀通知數量
router.get('/unread-count', async (req: Request, res: Response) => {
    try {
        // @ts-ignore
        const userId = req.user?.id;

        if (!userId) {
            return res.status(401).json({ error: '請先登入' });
        }

        const count = await prisma.notification.count({
            where: {
                userId,
                read: false
            }
        });

        res.json({ count });
    } catch (error) {
        console.error('Get unread count error:', error);
        res.status(500).json({ error: '取得未讀數量失敗' });
    }
});

// 標記單則通知為已讀
router.patch('/:id/read', async (req: Request, res: Response) => {
    try {
        // @ts-ignore
        const userId = req.user?.id;
        const notificationId = parseInt(req.params.id);

        if (!userId) {
            return res.status(401).json({ error: '請先登入' });
        }

        const notification = await prisma.notification.updateMany({
            where: {
                id: notificationId,
                userId // 確保只能更新自己的通知
            },
            data: { read: true }
        });

        res.json({ success: true });
    } catch (error) {
        console.error('Mark as read error:', error);
        res.status(500).json({ error: '標記失敗' });
    }
});

// 全部標記為已讀
router.patch('/read-all', async (req: Request, res: Response) => {
    try {
        // @ts-ignore
        const userId = req.user?.id;

        if (!userId) {
            return res.status(401).json({ error: '請先登入' });
        }

        await prisma.notification.updateMany({
            where: {
                userId,
                read: false
            },
            data: { read: true }
        });

        res.json({ success: true });
    } catch (error) {
        console.error('Mark all as read error:', error);
        res.status(500).json({ error: '標記失敗' });
    }
});

// 建立通知 (內部使用的 helper function，也可透過 API 呼叫)
export async function createNotification({
    userId,
    type,
    title,
    message,
    metadata = {}
}: {
    userId: number;
    type: string;
    title: string;
    message: string;
    metadata?: Record<string, any>;
}) {
    return prisma.notification.create({
        data: {
            userId,
            type,
            title,
            message,
            metadata: JSON.stringify(metadata)
        }
    });
}

export default router;
