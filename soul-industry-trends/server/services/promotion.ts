
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Level Definitions (Internal: Spiritual / Business Map)
// SEEKER   = Special (特約)       - Threshold: 18 Energy Points
// AWAKENER = First Level (一級)   - Threshold: 208 Energy Points
// GUIDE    = Gold (金牌)          - Threshold: 386 Energy Points
// MENTOR   = Official (官方)      - Threshold: Interview + Team Config

export const LEVEL_THRESHOLDS = {
    SEEKER: 18,
    AWAKENER: 208,
    GUIDE: 386,
};

export async function checkAndPromoteUser(userId: number) {
    const user = await prisma.user.findUnique({
        where: { id: userId },
        include: { bonuses: true }
    });

    if (!user) return;

    let newLevel = user.level;

    // Simple Promotion Logic based on Energy Points
    // In a real system, this would be more complex (e.g. checking team structure)

    if (user.energyPoints >= LEVEL_THRESHOLDS.GUIDE) {
        // Gold / Guide
        if (user.level !== 'MENTOR' && user.level !== 'GUIDE') {
            newLevel = 'GUIDE';
        }
    } else if (user.energyPoints >= LEVEL_THRESHOLDS.AWAKENER) {
        // First / Awakener
        if (user.level !== 'MENTOR' && user.level !== 'GUIDE' && user.level !== 'AWAKENER') {
            newLevel = 'AWAKENER';
        }
    } else if (user.energyPoints >= LEVEL_THRESHOLDS.SEEKER) {
        // Special / Seeker
        if (user.level === 'USER' || !user.level) { // Assuming initial level is null or USER
            newLevel = 'SEEKER';
        }
    }

    if (newLevel !== user.level) {
        await prisma.user.update({
            where: { id: userId },
            data: {
                level: newLevel,
                lastLevelUp: new Date()
            }
        });

        // Create a notification or log
        console.log(`User ${userId} promoted to ${newLevel}`);
    }

    return newLevel;
}
