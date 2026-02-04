
import { PrismaClient, Order, User } from '@prisma/client';

const prisma = new PrismaClient();

// Bonus Rates (Energy Return Flow)
// 這些費率對應原 Champion 制度的「價差」或「招商獎金」
const REFERRAL_RATES = {
    SEEKER: 0.10,    // 特約: 10%
    AWAKENER: 0.20,  // 一級: 20%
    GUIDE: 0.30,     // 金牌: 30%
    MENTOR: 0.40     // 官方: 40% (最高)
};

export async function calculateOrderBonuses(orderId: number) {
    const order = await prisma.order.findUnique({
        where: { id: orderId },
        include: { user: { include: { upline: true } }, items: { include: { product: true } } }
    });

    if (!order || !order.user || !order.user.upline) return;

    const buyer = order.user;
    const upline = order.user.upline; // Direct Upline

    // Calculate Total Bonus Value (PV) of the order
    let totalBonusValue = 0;
    for (const item of order.items) {
        // Assuming product.bonusValue is a Decimal, cast to number for simplicity here
        // In production, use Decimal.js
        const bv = Number(item.product.bonusValue) * item.quantity;
        totalBonusValue += bv;
    }

    if (totalBonusValue <= 0) return;

    // 1. Referral Bonus (Direct Upline) - "Energy Return"
    // Logic: Upline gets a percentage based on their level
    // Simplified: Just giving direct upline a cut for now. 
    // Full MLM logic would check pass-up (difference).

    const rate = REFERRAL_RATES[upline.level as keyof typeof REFERRAL_RATES] || 0.05;
    const bonusAmount = totalBonusValue * rate;

    if (bonusAmount > 0) {
        await prisma.bonusRecord.create({
            data: {
                userId: upline.id,
                amount: bonusAmount,
                type: 'REFERRAL',
                sourceOrderId: order.id,
                status: 'PENDING',
                description: `Energy Return from ${buyer.name || 'Student'}`
            }
        });

        // Update Wallet
        await prisma.user.update({
            where: { id: upline.id },
            data: {
                walletBalance: { increment: bonusAmount }
            }
        });
    }

    // 2. Promotion Check for Buyer
    // Grant Energy Points to Buyer
    let totalEnergyPoints = 0;
    for (const item of order.items) {
        totalEnergyPoints += (item.product.energyValue * item.quantity);
    }

    if (totalEnergyPoints > 0) {
        await prisma.user.update({
            where: { id: buyer.id },
            data: {
                energyPoints: { increment: totalEnergyPoints }
            }
        });
        // Trigger promotion check usually happens here or async
    }
}
