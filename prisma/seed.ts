import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 開始播種測試資料...');

    // 1. 建立用戶
    const hashedPassword = await bcrypt.hash('password123', 10);

    const adminUser = await prisma.user.upsert({
        where: { email: 'admin@soulrealm.co' },
        update: {},
        create: {
            email: 'admin@soulrealm.co',
            password: hashedPassword,
            name: '系統管理員',
            role: 'admin',
        },
    });
    console.log('✅ 建立管理員:', adminUser.email);

    const lecturer1 = await prisma.user.upsert({
        where: { email: 'ela362955@gmail.com' },
        update: {},
        create: {
            email: 'ela362955@gmail.com',
            password: hashedPassword,
            name: '劉映彤',
            role: 'franchisee',
            franchiseeId: 'Tw516',
        },
    });
    console.log('✅ 建立講師:', lecturer1.name);

    const lecturer2 = await prisma.user.upsert({
        where: { email: 'kathy@soulrealm.co' },
        update: {},
        create: {
            email: 'kathy@soulrealm.co',
            password: hashedPassword,
            name: 'Kathy',
            role: 'franchisee',
            franchiseeId: 'Kathy',
            uplineId: lecturer1.id,
        },
    });
    console.log('✅ 建立講師:', lecturer2.name);

    const student1 = await prisma.user.upsert({
        where: { email: 'student1@test.com' },
        update: {},
        create: {
            email: 'student1@test.com',
            password: hashedPassword,
            name: '測試學員一號',
            role: 'user',
        },
    });
    console.log('✅ 建立學員:', student1.name);

    // 2. 建立講師個人檔案
    await prisma.lecturerProfile.upsert({
        where: { userId: lecturer1.id },
        update: {},
        create: {
            userId: lecturer1.id,
            displayName: '劉映彤 Ela',
            title: 'NLP 高階執行師 | 靈魂引導師',
            bio: '專注於潛意識溝通與內在轉化，幫助學員找回生命的方向與力量。',
            themeColor: 'violet',
            isPublished: true,
            sections: JSON.stringify([
                { type: 'hero', title: '找回靈魂的方向', subtitle: '與內在智慧對話' },
                { type: 'story', content: '從迷失到覺醒的旅程...' },
            ]),
        },
    });
    console.log('✅ 建立講師檔案:', lecturer1.name);

    // 3. 建立產品/課程
    const product1 = await prisma.product.upsert({
        where: { sku: 'NLP-BASIC' },
        update: {},
        create: {
            sku: 'NLP-BASIC',
            name: 'NLP 基礎課程',
            description: '神經語言程式學入門，掌握溝通與影響力的基礎技巧。',
            price: 15000,
            category: 'course',
            published: true,
        },
    });
    console.log('✅ 建立產品:', product1.name);

    const product2 = await prisma.product.upsert({
        where: { sku: 'TC-MASTER' },
        update: {},
        create: {
            sku: 'TC-MASTER',
            name: '完全改變 大師班',
            description: '三天深度沈浸式課程，徹底轉化你的人生。',
            price: 68000,
            category: 'masterclass',
            published: true,
        },
    });
    console.log('✅ 建立產品:', product2.name);

    // 4. 建立活動
    const event1 = await prisma.event.upsert({
        where: { id: 1 },
        update: {},
        create: {
            title: '靈魂不迷路講座',
            description: '在這場講座中，劉映彤老師將帶領你探索內在的指引系統，找回靈魂的方向感。',
            location: 'Zoom 線上會議室',
            startTime: new Date('2026-01-22T09:00:00+08:00'),
            endTime: new Date('2026-01-22T10:30:00+08:00'),
            eventType: 'Paid',
            status: 'Open',
            requiredProductId: product1.id,
            locationNote: '上課連結將於講座前一天寄送至您的信箱。',
            userId: lecturer1.id,
        },
    });
    console.log('✅ 建立活動:', event1.title);

    const event2 = await prisma.event.upsert({
        where: { id: 2 },
        update: {},
        create: {
            title: 'AI 業務力 - 台北場',
            description: '學習如何運用 AI 工具提升業務效率與成交率。',
            location: '台北市信義區某會議中心',
            startTime: new Date('2026-01-25T14:00:00+08:00'),
            endTime: new Date('2026-01-25T17:00:00+08:00'),
            eventType: 'Free',
            status: 'Open',
            userId: lecturer2.id,
        },
    });
    console.log('✅ 建立活動:', event2.title);

    // 5. 建立訂單 (模擬學員已購買課程)
    const order1 = await prisma.order.create({
        data: {
            status: 'paid',
            total: 15000,
            userId: student1.id,
            franchiseeId: lecturer1.id,
            items: {
                create: {
                    productId: product1.id,
                    quantity: 1,
                    price: 15000,
                },
            },
        },
    });
    console.log('✅ 建立訂單:', order1.id, '(學員已購買 NLP 基礎課程)');

    // 6. 建立報名紀錄
    await prisma.enrollment.create({
        data: {
            eventId: event1.id,
            studentId: student1.id,
            referrerId: 'Tw516',
            status: 'Registered',
        },
    });
    console.log('✅ 建立報名紀錄: 學員一號 -> 靈魂不迷路講座');

    console.log('\n🎉 測試資料播種完成！');
}

main()
    .catch((e) => {
        console.error('❌ 播種失敗:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
