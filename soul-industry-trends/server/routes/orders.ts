import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

// 取得當前用戶的所有訂單
router.get('/', async (req: Request, res: Response) => {
    try {
        // @ts-ignore - user is added by auth middleware
        const userId = req.user?.id;

        if (!userId) {
            return res.status(401).json({ error: '請先登入' });
        }

        const orders = await prisma.order.findMany({
            where: { userId },
            include: {
                items: {
                    include: {
                        product: true
                    }
                }
            },
            orderBy: { createdAt: 'desc' }
        });

        // 格式化訂單資料
        const formattedOrders = orders.map(order => ({
            id: order.id.toString(),
            package: order.items.map(item => item.product.name).join('、'),
            price: order.total.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ','),
            status: order.status === 'paid' ? 'Completed' : order.status === 'cancelled' ? 'Refunded' : 'Pending',
            date: order.createdAt.toISOString().split('T')[0],
            items: order.items.map(item => ({
                productId: item.productId,
                productName: item.product.name,
                quantity: item.quantity,
                price: item.price.toString()
            }))
        }));

        res.json(formattedOrders);
    } catch (error) {
        console.error('Get orders error:', error);
        res.status(500).json({ error: '取得訂單失敗' });
    }
});

// 取得單筆訂單詳情
router.get('/:id', async (req: Request, res: Response) => {
    try {
        // @ts-ignore
        const userId = req.user?.id;
        const orderId = parseInt(req.params.id);

        if (!userId) {
            return res.status(401).json({ error: '請先登入' });
        }

        const order = await prisma.order.findFirst({
            where: {
                id: orderId,
                userId
            },
            include: {
                items: {
                    include: {
                        product: true
                    }
                }
            }
        });

        if (!order) {
            return res.status(404).json({ error: '找不到訂單' });
        }

        res.json({
            id: order.id,
            status: order.status,
            total: order.total.toString(),
            createdAt: order.createdAt.toISOString(),
            items: order.items.map(item => ({
                productId: item.productId,
                productName: item.product.name,
                quantity: item.quantity,
                price: item.price.toString()
            }))
        });
    } catch (error) {
        console.error('Get order detail error:', error);
        res.status(500).json({ error: '取得訂單詳情失敗' });
    }
});

export default router;
