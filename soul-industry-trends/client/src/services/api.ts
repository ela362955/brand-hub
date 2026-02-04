
// Mock API Service for Soul Industry Platform
// This mocks backend behavior using localStorage

export interface UserProfile {
    id: string;
    name: string;
    role: string; // 'lecturer' | 'member'
    partnerLevel: 'Starter' | 'Partner';
    missionProgress: number[];
}

const STORAGE_KEY_PROFILE = 'soul_user_profile';
const STORAGE_KEY_ROLE = 'soul_user_role'; // Existing key used by Dashboard.tsx

// Initial dummy data
const DEFAULT_PROFILE: UserProfile = {
    id: 'L001',
    name: '王老師',
    role: 'lecturer',
    partnerLevel: 'Starter',
    missionProgress: []
};

// Simulate Network Delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
    // Get User Profile
    getUserProfile: async (): Promise<UserProfile> => {
        await delay(500); // Simulate network latency

        // Check if profile exists in storage
        const storedProfile = localStorage.getItem(STORAGE_KEY_PROFILE);
        let profile: UserProfile;

        if (storedProfile) {
            profile = JSON.parse(storedProfile);
        } else {
            // Initialize new profile
            const currentRole = localStorage.getItem(STORAGE_KEY_ROLE) || 'lecturer';
            profile = { ...DEFAULT_PROFILE, role: currentRole };
            localStorage.setItem(STORAGE_KEY_PROFILE, JSON.stringify(profile));
        }

        // Ensure partnerLevel is correct based on role
        // For demo purposes, we trust the stored partnerLevel unless it's missing
        if (!profile.partnerLevel) {
            profile.partnerLevel = 'Starter';
        }

        return profile;
    },

    // Update Mission Progress
    updateMissionProgress: async (missionIds: number[]): Promise<UserProfile> => {
        await delay(300);

        const storedProfile = localStorage.getItem(STORAGE_KEY_PROFILE);
        if (!storedProfile) throw new Error('User not found');

        const profile: UserProfile = JSON.parse(storedProfile);
        profile.missionProgress = missionIds;

        localStorage.setItem(STORAGE_KEY_PROFILE, JSON.stringify(profile));
        return profile;
    },

    // Update Partner Level
    updatePartnerLevel: async (level: 'Starter' | 'Partner'): Promise<UserProfile> => {
        await delay(800);

        const storedProfile = localStorage.getItem(STORAGE_KEY_PROFILE);
        if (!storedProfile) throw new Error('User not found');

        const profile: UserProfile = JSON.parse(storedProfile);
        profile.partnerLevel = level;

        localStorage.setItem(STORAGE_KEY_PROFILE, JSON.stringify(profile));
        return profile;
    }
};
