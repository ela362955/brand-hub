import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

// 取得可預約的諮詢服務 (講師列表)
router.get('/', async (req: Request, res: Response) => {
    try {
        // 取得所有有 profile 的講師
        const lecturers = await prisma.lecturerProfile.findMany({
            where: { isPublished: true },
            include: {
                user: {
                    select: { id: true, name: true, email: true }
                }
            }
        });

        // 暫時使用固定的諮詢服務資料 (之後可從資料庫取得)
        const consultationServices = lecturers.map(lecturer => ({
            id: lecturer.id,
            lecturerId: lecturer.userId,
            lecturer: lecturer.displayName || lecturer.user.name || '講師',
            lecturerAvatar: (lecturer.displayName || lecturer.user.name || 'L').charAt(0),
            type: '一對一諮詢',
            duration: 60,
            price: 3000,
            description: lecturer.bio || '預約與講師進行一對一深度諮詢',
            format: 'online',
            avatarUrl: lecturer.avatarUrl
        }));

        res.json(consultationServices);
    } catch (error) {
        console.error('Get consultations error:', error);
        res.status(500).json({ error: '取得諮詢服務失敗' });
    }
});

// 取得我的諮詢預約記錄
router.get('/my', async (req: Request, res: Response) => {
    try {
        // @ts-ignore
        const userId = req.user?.id;

        if (!userId) {
            return res.status(401).json({ error: '請先登入' });
        }

        const consultations = await prisma.consultation.findMany({
            where: { studentId: userId },
            include: {
                lecturer: {
                    select: { name: true },
                    include: {
                        profile: {
                            select: { displayName: true }
                        }
                    }
                }
            },
            orderBy: { datetime: 'desc' }
        });

        const formattedConsultations = consultations.map(c => ({
            id: c.id,
            lecturer: c.lecturer.profile?.displayName || c.lecturer.name || '講師',
            type: c.type,
            datetime: c.datetime.toISOString(),
            status: c.status,
            format: c.format,
            duration: c.duration
        }));

        res.json(formattedConsultations);
    } catch (error) {
        console.error('Get my consultations error:', error);
        res.status(500).json({ error: '取得預約紀錄失敗' });
    }
});

// 預約諮詢
router.post('/book', async (req: Request, res: Response) => {
    try {
        // @ts-ignore
        const userId = req.user?.id;

        if (!userId) {
            return res.status(401).json({ error: '請先登入' });
        }

        const { lecturerId, type, datetime, duration, format, price, notes, slotId } = req.body;

        if (!lecturerId || !datetime) {
            return res.status(400).json({ error: '請提供必要資訊' });
        }

        // 檢查時段是否有效
        if (slotId) {
            const slot = await prisma.availableSlot.findUnique({
                where: { id: slotId }
            });

            if (!slot) {
                return res.status(404).json({ error: '找不到指定時段' });
            }

            if (slot.isBooked) {
                return res.status(400).json({ error: '該時段已被預約' });
            }
        }

        // 建立諮詢預約 (使用 Transaction 確保資料一致性)
        const result = await prisma.$transaction(async (prisma) => {
            // 1. 建立預約
            const consultation = await prisma.consultation.create({
                data: {
                    lecturerId: parseInt(lecturerId),
                    studentId: userId,
                    type: type || '一對一諮詢',
                    datetime: new Date(datetime),
                    duration: duration || 60,
                    format: format || 'online',
                    price: price || 0,
                    notes: notes || null,
                    status: 'pending',
                    slotId: slotId ? parseInt(slotId) : null
                },
                include: {
                    student: { select: { name: true, email: true } },
                    lecturer: { select: { name: true } }
                }
            });

            // 2. 如果有指定時段，標記為已預約
            if (slotId) {
                await prisma.availableSlot.update({
                    where: { id: slotId },
                    data: { isBooked: true }
                });
            }

            // 3. 建立通知給講師
            await prisma.notification.create({
                data: {
                    userId: parseInt(lecturerId),
                    type: 'consultation',
                    title: '新的諮詢預約',
                    message: `${consultation.student.name || consultation.student.email} 預約了 ${consultation.type}，時間：${new Date(datetime).toLocaleString('zh-TW')}`,
                    metadata: JSON.stringify({
                        consultationId: consultation.id,
                        studentId: userId,
                        datetime: datetime
                    })
                }
            });

            return consultation;
        });

        res.json({
            success: true,
            consultation: {
                id: result.id,
                type: result.type,
                datetime: result.datetime.toISOString(),
                status: result.status
            }
        });
    } catch (error) {
        console.error('Book consultation error:', error);
        res.status(500).json({ error: '預約失敗' });
    }
});

// 更新諮詢狀態 (講師用)
router.patch('/:id', async (req: Request, res: Response) => {
    try {
        // @ts-ignore
        const userId = req.user?.id;
        const consultationId = parseInt(req.params.id);
        const { status } = req.body;

        if (!userId) {
            return res.status(401).json({ error: '請先登入' });
        }

        // 確認是該諮詢的講師
        const consultation = await prisma.consultation.findFirst({
            where: {
                id: consultationId,
                lecturerId: userId
            }
        });

        if (!consultation) {
            return res.status(404).json({ error: '找不到諮詢紀錄' });
        }

        const updated = await prisma.consultation.update({
            where: { id: consultationId },
            data: { status }
        });

        res.json({ success: true, consultation: updated });
    } catch (error) {
        console.error('Update consultation error:', error);
        res.status(500).json({ error: '更新失敗' });
    }
});

export default router;
