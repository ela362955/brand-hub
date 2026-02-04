export interface LecturerProfile {
    id: string;
    name: string;
    avatar: string;
    bio: string;
    title: string;
    totalStudents: number;
    rating: number;
    tags: string[];
    revenueShare: number; // e.g., 0.7 for 70%
}

export interface Transaction {
    id: string;
    date: string;
    courseId: string;
    courseName: string;
    amount: number; // Total amount paid by student
    earnings: number; // Amount earned by lecturer
    studentName: string;
    status: 'completed' | 'pending' | 'refunded';
}

export interface RevenueStats {
    totalEarnings: number;
    monthlyEarnings: number;
    pendingPayout: number;
    lastPayoutDate: string;
    transactions: Transaction[];
}

export interface StudentData {
    id: string;
    name: string;
    avatar: string;
    email: string;
    enrolledDate: string;
    progress: number; // 0-100
    lastActive: string;
    courseName: string;
}

// Mock Data for "Yingtong" (The User's Persona)
export const CURRENT_LECTURER: LecturerProfile = {
    id: 'lecturer-001',
    name: 'Yingtong Daphne',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200',
    title: '靈魂藍圖導師 & 創辦人',
    bio: '致力於將靈性智慧轉化為落地的生活策略，帶領更多靈魂活出真實的渴望。',
    totalStudents: 1240,
    rating: 4.9,
    tags: ['靈魂藍圖', '顯化法則', '商業靈性'],
    revenueShare: 0.8 // 80% for founder
};

export const MOCK_REVENUE: RevenueStats = {
    totalEarnings: 845000,
    monthlyEarnings: 126000,
    pendingPayout: 42000,
    lastPayoutDate: '2026-01-15',
    transactions: [
        {
            id: 'tx-001',
            date: '2026-02-01',
            courseId: 'reg-001',
            courseName: 'Soul Blueprint Workshop',
            amount: 3600,
            earnings: 2880,
            studentName: 'Alice Chen',
            status: 'completed'
        },
        {
            id: 'tx-002',
            date: '2026-01-31',
            courseId: 'reg-001',
            courseName: 'Soul Blueprint Workshop',
            amount: 3600,
            earnings: 2880,
            studentName: 'Bob Wang',
            status: 'completed'
        },
        {
            id: 'tx-003',
            date: '2026-01-30',
            courseId: 'reg-002',
            courseName: 'Abundance Manifestation',
            amount: 8800,
            earnings: 7040,
            studentName: 'Carol Lin',
            status: 'pending'
        },
        {
            id: 'tx-004',
            date: '2026-01-28',
            courseId: 'reg-001',
            courseName: 'Soul Blueprint Workshop',
            amount: 3600,
            earnings: 2880,
            studentName: 'David Wu',
            status: 'completed'
        },
        {
            id: 'tx-005',
            date: '2026-01-25',
            courseId: 'reg-003',
            courseName: 'Painless Growth Strategy',
            amount: 6800,
            earnings: 5440,
            studentName: 'Eva Chang',
            status: 'completed'
        }
    ]
};

export const MOCK_STUDENTS: StudentData[] = [
    { id: 's-001', name: 'Alice Chen', avatar: '', email: 'alice@example.com', enrolledDate: '2026-02-01', progress: 15, lastActive: '2 hours ago', courseName: 'Soul Blueprint Workshop' },
    { id: 's-002', name: 'Bob Wang', avatar: '', email: 'bob@example.com', enrolledDate: '2026-01-31', progress: 45, lastActive: '1 day ago', courseName: 'Soul Blueprint Workshop' },
    { id: 's-003', name: 'Carol Lin', avatar: '', email: 'carol@example.com', enrolledDate: '2026-01-30', progress: 0, lastActive: '3 days ago', courseName: 'Abundance Manifestation' },
    { id: 's-004', name: 'David Wu', avatar: '', email: 'david@example.com', enrolledDate: '2026-01-28', progress: 88, lastActive: '5 hours ago', courseName: 'Soul Blueprint Workshop' },
    { id: 's-005', name: 'Eva Chang', avatar: '', email: 'eva@example.com', enrolledDate: '2026-01-25', progress: 100, lastActive: '1 week ago', courseName: 'Painless Growth Strategy' },
];
