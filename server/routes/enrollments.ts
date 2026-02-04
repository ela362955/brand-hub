import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

// 取得當前用戶報名的課程/活動
router.get('/', async (req: Request, res: Response) => {
    try {
        // @ts-ignore
        const userId = req.user?.id;

        if (!userId) {
            return res.status(401).json({ error: '請先登入' });
        }

        const enrollments = await prisma.enrollment.findMany({
            where: {
                studentId: userId,
                status: { not: 'Cancelled' }
            },
            include: {
                event: {
                    include: {
                        user: {
                            select: { name: true }
                        }
                    }
                }
            },
            orderBy: { createdAt: 'desc' }
        });

        // 格式化課程資料
        const formattedCourses = enrollments.map(enrollment => ({
            id: enrollment.id,
            eventId: enrollment.eventId,
            title: enrollment.event.title,
            description: enrollment.event.description || '',
            image: enrollment.event.imageUrl || 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800&q=80',
            type: enrollment.event.eventType === 'Paid' ? '限時工作坊' : '錄播線上課',
            status: enrollment.status,
            lecturer: enrollment.event.user.name || '講師',
            startTime: enrollment.event.startTime.toISOString(),
            endTime: enrollment.event.endTime.toISOString()
        }));

        res.json(formattedCourses);
    } catch (error) {
        console.error('Get enrollments error:', error);
        res.status(500).json({ error: '取得課程失敗' });
    }
});

// 取得用戶購買但還未使用的項目 (透過訂單中的產品)
router.get('/unused', async (req: Request, res: Response) => {
    try {
        // @ts-ignore
        const userId = req.user?.id;

        if (!userId) {
            return res.status(401).json({ error: '請先登入' });
        }

        // 取得用戶已付款的訂單項目
        const orders = await prisma.order.findMany({
            where: {
                userId,
                status: 'paid'
            },
            include: {
                items: {
                    include: {
                        product: true
                    }
                }
            }
        });

        // 取得用戶已報名的活動所需的產品 ID
        const enrollments = await prisma.enrollment.findMany({
            where: { studentId: userId },
            include: {
                event: {
                    select: { requiredProductId: true }
                }
            }
        });

        const usedProductIds = new Set(
            enrollments
                .filter(e => e.event.requiredProductId)
                .map(e => e.event.requiredProductId!)
        );

        // 過濾出未使用的項目
        const unusedItems: Array<{
            id: number;
            name: string;
            purchaseDate: string;
            expiryDate: string;
            type: string;
            status: string;
        }> = [];

        orders.forEach(order => {
            order.items.forEach(item => {
                if (!usedProductIds.has(item.productId)) {
                    unusedItems.push({
                        id: item.id,
                        name: item.product.name,
                        purchaseDate: order.createdAt.toISOString().split('T')[0],
                        expiryDate: '無期限',
                        type: item.product.category || '課程',
                        status: '可使用'
                    });
                }
            });
        });

        res.json(unusedItems);
    } catch (error) {
        console.error('Get unused items error:', error);
        res.status(500).json({ error: '取得未使用項目失敗' });
    }
});

export default router;
