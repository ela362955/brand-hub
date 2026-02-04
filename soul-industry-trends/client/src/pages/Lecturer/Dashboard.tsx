
import React, { useEffect, useState } from 'react';
import { useLocation, useRoute, Link } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import Layout from '@/components/Layout';
import GlassCard from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useOrders } from '@/contexts/OrderContext';
import BookingModal from '@/components/BookingModal';

import {
    LayoutDashboard,
    BookOpen,
    Users,
    Settings,
    TrendingUp,
    Calendar,
    FileText,
    Award,
    Wallet,
    Link as LinkIcon,
    ShoppingBag,
    Plus,
    Clock,
    DollarSign,
    MoreVertical,
    CheckCircle2,
    XCircle,
    Video,
    ChevronLeft,
    ChevronRight,
    AlertCircle,
    Activity,
    Flag,
    User,
    Camera,
    Hash,
    AlignLeft,
    ImageIcon,
    Star,
    Quote,
    LogOut,
    Lock,
    Gift,
    Rocket,
    CheckSquare,
    PartyPopper,

    Send,
    Bell,
    Globe
} from 'lucide-react';

import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    PieChart,
    Pie,
    Cell,
    Legend
} from 'recharts';

import { api, UserProfile } from '@/services/api';

const LecturerDashboard = () => {
    const [, setLocation] = useLocation();
    const [match, params] = useRoute("/lecturer/:page");
    const [activeTab, setActiveTab] = useState('overview');
    const [isLoading, setIsLoading] = useState(true);

    // --- Starter Mission State ---
    const [partnerLevel, setPartnerLevel] = useState<'Starter' | 'Partner'>('Starter');
    const [missionProgress, setMissionProgress] = useState<number[]>([]);

    // Initialize Data from API
    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const profile = await api.getUserProfile();
                setPartnerLevel(profile.partnerLevel);
                setMissionProgress(profile.missionProgress || []);
            } catch (error) {
                console.error("Failed to load profile", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchProfile();
    }, []);
    const [showLevelUpModal, setShowLevelUpModal] = useState(false);
    const [bookingModalOpen, setBookingModalOpen] = useState(false);

    // Notifications
    const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
    const [notifications, setNotifications] = useState([
        { id: 1, type: 'sale', message: '新訂單：高維顯化課程 (US$399)', time: '10 分鐘前', target: 'sales', read: false },
        { id: 2, type: 'student', message: '新學員：林小美 加入了課程', time: '1 小時前', target: 'students', read: false },
        { id: 3, type: 'consultation', message: '新預約：陳大文 預約了 1/24 諮詢', time: '2 小時前', target: 'schedule', read: false },
    ]);

    // Mission Submission State
    const [activeMission, setActiveMission] = useState<any>(null);
    const [submissionContent, setSubmissionContent] = useState('');
    const [day2Inputs, setDay2Inputs] = useState({
        reasons: ['', '', ''],
        goals: ['', '', '']
    });

    const [day6Inputs, setDay6Inputs] = useState({
        serviceName: '',
        targetAudience: '',
        serviceDescription: ''
    });

    // Day 5 Story Prompts
    const [selectedPrompt, setSelectedPrompt] = useState('');
    const storyPrompts = [
        "1. 覺醒時刻：如果你能回到過去，你會對還沒踏上這條路的自己說什麼？",
        "2. 轉捩點：生命中哪一個瞬間，讓你決定「我不能再這樣下去了」？",
        "3. 意外的導師：曾經有誰說過一句話，徹底改變了你的價值觀？",
        "4. 恐懼與勇氣：你曾經最害怕失去什麼？後來發現那其實是禮物？",
        "5. 第一次接觸：你第一次感受到「能量」或「靈性」是在什麼情境下？",
        "6. 懷疑論者：你以前是否懷疑過這些？是什麼打破了你的懷疑？",
        "7. 隱藏的天賦：如果有朋友問你「你最擅長什麼」，你會怎麼用靈性的角度回答？",
        "8. 受傷的療癒者：你的哪一個傷口，現在變成了照亮別人的光？",
        "9. 拒絕平庸：你什麼時候發現自己不適合「朝九晚五」的傳統道路？",
        "10. 神奇的巧合：分享一個發生在你身上的共時性 (Synchronicity) 故事。",
        "11. 犧牲與獲得：為了這條路，你放棄了什麼？又獲得了什麼更珍貴的？",
        "12. 誤解：人們對你的職業/身分最大的誤解是什麼？你想如何澄清？",
        "13. 堅持的理由：在最想放棄的時候，是什麼信念支撐著你？",
        "14. 客戶的故事：分享一個讓你最感動的客戶/個案改變的故事（匿名）。",
        "15. 夢想版圖：閉上眼，你看到 3 年後的自己正在做什麼？",
        "16. 靈魂暗夜：描述你經歷過最低潮的一段時光，以及你是如何走出來的。",
        "17. 工具的力量：原本對某個工具（如牌卡、精油）無感，後來愛上它的契機？",
        "18. 與家人的和解：走上這條路後，你與家人的關係發生了什麼變化？",
        "19. 金錢觀的重塑：你以前對金錢的看法vs現在的看法。",
        "20. 每日儀式：你每天起床後必做的一件維持能量的小事。",
        "21. 閱讀的力量：推薦一本改變你人生的身心靈書籍。",
        "22. 面對質疑：當有人挑戰你的專業時，你心裡的真實聲音是什麼？",
        "23. 快樂的定義：現在的你，認為什麼才是真正的快樂？",
        "24. 遺產：如果這是你人生最後一篇貼文，你想留給世界什麼訊息？",
        "25. 給新手的建議：對剛踏入靈性領域的小白，你只有一句話的忠告，那會是？",
        "26. 我是誰：用「我是......」造三個句子，定義現在的你。"
    ];

    const starterMissions = [
        { id: 1, day: 1, title: '登船報到', desc: '加入夥伴群組獲取最新資源，並確認您的「專屬推廣連結」已開通，這是您建立被動收入的第一步。', reward: '啟航徽章' },
        { id: 2, day: 2, title: '定錨初衷', desc: '寫下加入共創局的 3 個理由與 3 個月目標。', reward: '能量幣 x10' },
        { id: 3, day: 3, title: '親身體驗', desc: '體驗一次「原始靈探索」或使用能量商品，並紀錄感受。', reward: '體驗券' },
        { id: 4, day: 4, title: '價值傳遞', desc: '不需推銷，只需分享。寫下一個您在身心靈學習中的體悟，或是分享一篇對您有啟發的文章。', reward: '銷售心法' },
        { id: 5, day: 5, title: '分享故事', desc: '從 26 個靈魂故事題庫中挑選一個主題，撰寫您的生命故事並發布貼文。', reward: '曝光資源' },
        { id: 6, day: 6, title: '服務雛形', desc: '思考您想提供的第一個收費服務，定錨您的靈魂事業方向。', reward: '產品架構' },
        { id: 7, day: 7, title: '晉升藍圖', desc: '預習下一階段「事業夥伴」的重點任務，準備開啟您的變現之旅。', reward: 'Level Up' },
    ];

    const handleMissionClick = (mission: any) => {
        if (missionProgress.includes(mission.id)) return; // Already completed
        setActiveMission(mission);
        setSubmissionContent('');
        setDay2Inputs({ reasons: ['', '', ''], goals: ['', '', ''] });
    };

    const handleMissionSubmit = async () => {
        if (!activeMission) return;
        const newProgress = [...missionProgress, activeMission.id];

        // Optimistic update
        setMissionProgress(newProgress);
        setActiveMission(null);

        // API Sync
        try {
            await api.updateMissionProgress(newProgress);
            alert(`✅ 任務提交成功！\n系統已自動通知您的直屬導師進行審核。`);

            // Check Level Up
            if (newProgress.length === starterMissions.length) {
                setTimeout(async () => {
                    setShowLevelUpModal(true);
                    // Update level in backend
                    await api.updatePartnerLevel('Partner');
                    setPartnerLevel('Partner');
                }, 1000);
            }
        } catch (error) {
            console.error("API Error", error);
            alert("提交失敗，請稍後再試。");
            setMissionProgress(missionProgress); // Revert
        }
    };



    // Sync URL with Tab
    useEffect(() => {
        if (match && params?.page) {
            setActiveTab(params.page);
        }
    }, [match, params]);

    // --- Mock Data: Lecturer Stats ---
    const [courses] = useState([
        { id: 1, title: '靈魂藍圖解讀 Lv.1', students: 128, revenue: 384000, status: '銷售中' },
        { id: 2, title: '高維顯化法則', students: 45, revenue: 135000, status: '銷售中' },
        { id: 3, title: '七脈輪淨化冥想', students: 330, revenue: 165000, status: '已暫停' },
    ]);

    const [services, setServices] = useState([
        { id: 1, title: '1-on-1 深度靈魂諮詢', price: 3600, duration: '60 分鐘', type: '一對一諮詢' },
        { id: 2, title: '企業能量風水規劃', price: 12000, duration: '專案', type: '專業服務' },
    ]);

    // --- Service Management State ---
    const [isAddingService, setIsAddingService] = useState(false);
    const [newService, setNewService] = useState({ title: '', price: '', duration: '', type: '一對一諮詢' });

    const handleAddService = (e: React.FormEvent) => {
        e.preventDefault();
        const service = {
            id: services.length + 1,
            title: newService.title,
            price: Number(newService.price),
            duration: newService.duration,
            type: newService.type
        };
        setServices([...services, service]);
        setIsAddingService(false);
        setNewService({ title: '', price: '', duration: '', type: '一對一諮諮詢' });
        alert('服務上架成功！');
    };

    // --- Schedule State ---
    const [currentMonth, setCurrentMonth] = useState(new Date(2026, 1)); // Feb 2026
    const [appointments] = useState([
        { id: 1, client: '陳小明', type: '1-on-1 深度靈魂諮詢', time: '2026-02-14 14:00', status: '已確認' },
        { id: 2, client: '林雅婷', type: '靈魂藍圖解讀', time: '2026-02-15 10:30', status: '待確認' },
        { id: 3, client: 'Tech Corp', type: '企業能量風水規劃', time: '2026-02-18 09:00', status: '已確認' },
    ]);
    const [isSettingAvailability, setIsSettingAvailability] = useState(false);

    // --- Student CRM State ---
    const [isStudentModalOpen, setIsStudentModalOpen] = useState(false);
    const [selectedStudent, setSelectedStudent] = useState<any>(null);
    const [studentsList] = useState([
        { id: 'S001', name: '劉映彤', nickname: 'Yingtong', role: 'Diamond VIP', email: 'ela362955@gmail.com', phone: '+886 975 923 850', avatar: 'bg-indigo-100 text-indigo-600', joinDate: '2022-05-12', totalSpent: 156000, lastActive: '2小時前', notes: '極具潛力的學員，對靈性課程非常有興趣。' },
        { id: 'S002', name: '王小美', nickname: 'May', role: 'Member', email: 'may@example.com', phone: '+886 912 345 678', avatar: 'bg-rose-100 text-rose-600', joinDate: '2023-11-20', totalSpent: 8800, lastActive: '1天前', notes: '剛接觸，建議推廣入門課程。' },
        { id: 'S003', name: '李大華', nickname: 'David', role: 'Gold VIP', email: 'david@example.com', phone: '+886 922 333 444', avatar: 'bg-emerald-100 text-emerald-600', joinDate: '2023-01-05', totalSpent: 45000, lastActive: '3天前', notes: '' },
    ]);



    // --- Financial & Promotion Data ---
    const { getOrdersByLecturer } = useOrders();

    // Get real orders for this lecturer
    // In a real app, this would be the logged-in lecturer's ID. 
    // Here we use 'yingtong' as an example for demonstration, but it could be 'co-creation' or any other.
    const lecturerId = 'yingtong';
    const realOrders = getOrdersByLecturer(lecturerId);

    const salesData = realOrders.map(order => ({
        id: order.id,
        course: order.items.map(i => i.name).join(', '),
        student: order.userName,
        date: new Date(order.createdAt).toLocaleDateString('zh-TW'),
        amount: order.totalPrice,
        status: order.status === 'paid' ? '已入帳' : '處理中'
    }));

    // If no real orders, keep some mock data for better UI showcase
    const displaySalesData = salesData.length > 0 ? salesData : [
        { id: 'ORD-20260210-01', course: '靈魂藍圖解讀 Lv.1', student: '王小美', date: '2026/02/10', amount: 3600, status: '已入帳' },
        { id: 'ORD-20260209-03', course: '1-on-1 深度靈魂諮詢', student: '陳小明', date: '2026/02/09', amount: 3600, status: '已入帳' },
    ];

    const [walletData] = useState({
        balance: 128400,
        pending: 3500, // 處理中/未結算
        bank: '中國信託 (822) **** 1234',
        withdrawals: [
            { id: 1, date: '2026/01/25', amount: 50000, status: '已匯款' },
            { id: 2, date: '2025/12/25', amount: 48000, status: '已匯款' },
            { id: 3, date: '2025/11/25', amount: 52000, status: '已匯款' },
        ]
    });

    const [affiliateStats] = useState({
        code: 'SOUL_MENTOR_01',
        url: 'https://soultrends.io/ref/teacher_wang',
        clicks: 1258,
        conversions: 85,
        earnings: 12750
    });

    // --- Mock Data: Charts ---
    const [revenueTrend] = useState([
        { date: '01/10', amount: 3200 },
        { date: '01/12', amount: 4500 },
        { date: '01/14', amount: 2800 },
        { date: '01/16', amount: 5600 },
        { date: '01/18', amount: 7200 },
        { date: '01/20', amount: 4100 },
        { date: '01/22', amount: 8900 },
        { date: '01/24', amount: 6500 },
        { date: '01/26', amount: 12000 },
        { date: '01/28', amount: 9800 },
        { date: '01/30', amount: 15000 },
        { date: '02/01', amount: 128400 }, // Peak
    ]);

    const [roleDistribution] = useState([
        { name: '赤鷹 (行動者)', value: 35, color: '#ef4444' },
        { name: '風語 (傳達者)', value: 25, color: '#3b82f6' },
        { name: '玄鹿 (療癒者)', value: 20, color: '#10b981' },
        { name: '星狐 (創新者)', value: 15, color: '#9333ea' },
        { name: '雷角 (領導者)', value: 5, color: '#f59e0b' },
    ]);

    // Day 1 Affiliate Activation State
    const [isAffiliateActivated, setIsAffiliateActivated] = useState(false);
    const [generatedAffiliateUrl, setGeneratedAffiliateUrl] = useState('');

    const handleActivateAffiliate = () => {
        // Simulate API call to activate affiliate status
        setTimeout(() => {
            const newCode = `SOUL_MENTOR_${Math.floor(Math.random() * 1000)} `;
            const newUrl = `https://soultrends.io/ref/${newCode}`;
            setGeneratedAffiliateUrl(newUrl);
            setIsAffiliateActivated(true);
            alert(`🎉 恭喜！您的專屬推廣連結已開通：\n${newUrl}`);
        }, 800);
    };

    // --- CRM State ---
    const [isAddingCrmItem, setIsAddingCrmItem] = useState(false);
    const [selectedCrmItem, setSelectedCrmItem] = useState<any>(null);
    const [newCrmItem, setNewCrmItem] = useState({ name: '', note: '', pipelineIdx: 0, time: 'Now' });
    const [crmPipeline, setCrmPipeline] = useState([
        {
            title: '新詢問 (Leads)', color: 'bg-slate-100',
            items: [
                { name: '林小雅', note: '詢問高維顯化課程細節', time: '2h ago', soulProfile: { sunSign: '天蠍座', humanDesign: '投射者 / 3/5', talent: '直覺敏銳' } },
                { name: 'Kevin Wu', note: '對一對一諮詢感興趣', time: '5h ago', soulProfile: { sunSign: '獅子座', humanDesign: '生產者 / 1/3', talent: '領導力、展現自我' } }
            ]
        },
        {
            title: '諮詢評估中', color: 'bg-blue-50',
            items: [
                { name: '張美玲', note: '已發送初步評估表，等待回覆', time: '1d ago', soulProfile: { sunSign: '雙魚座', humanDesign: '反映者 / 4/6', talent: '共感、環境感知' } }
            ]
        },
        {
            title: '課程進行中', color: 'bg-amber-50',
            items: [
                { name: '陳建宏', note: '靈魂藍圖 Lv.1 - 進度 50%', time: 'Active', soulProfile: { sunSign: '處女座', humanDesign: '顯示者 / 2/4', talent: '結構化、落地執行' } },
                { name: 'Sarah Liu', note: '每週冥想練習跟進', time: 'Active', soulProfile: { sunSign: '天秤座', humanDesign: '投射者 / 5/1', talent: '協調、人際連結' } },
                { name: '王大明', note: '需提醒繳交作業', time: 'Urgent', soulProfile: { sunSign: '牡羊座', humanDesign: '生產者 / 3/5', talent: '開創、行動力' } }
            ]
        },
        {
            title: '舊客維繫 (Loyal)', color: 'bg-green-50',
            items: [
                { name: '劉映彤', note: '生日快樂發送！推薦高階課程', time: 'VIP', soulProfile: { sunSign: '水瓶座', humanDesign: '顯示生產者 / 6/2', talent: '創新、未來視野' } }
            ]
        }
    ]);

    const handleUpdateCrmItem = () => {
        const updatedPipeline = crmPipeline.map(col => ({
            ...col,
            items: col.items.map(item => item === selectedCrmItem ? selectedCrmItem : item) // Note: This checks reference equality. If selectedCrmItem is a clone, we need a better ID. But for now, we'll rely on object reference or assuming we update state correctly. 
            // Wait, selectedCrmItem in state might be a copy if we use spread.
            // Better to find by indices or name if unique. For simplicity in this mockup, we'll iterate and match.
            // Actually, a better way for "Mock" is just to update the pipeline fully if I can find the item.
            // Since items don't have IDs, let's add IDs to initial data or just match by name/time/note (risky but okay for demo).
            // Let's improve: Modify selectedCrmItem to hold index info? Or just iterate.
        }));

        // Actually, let's keep it simple: We iterate through the pipeline, find the item that matches the *original* state of the item?
        // No, selectedCrmItem is evolving.
        // Let's just find the item by name for now, assuming unique names in demo.
        const newPipeline = crmPipeline.map(col => ({
            ...col,
            items: col.items.map(item => item.name === selectedCrmItem.name ? selectedCrmItem : item)
        }));

        setCrmPipeline(newPipeline);
        alert('學員資料已更新！');
        setSelectedCrmItem(null);
    };

    const handleAddCrmItem = (e: React.FormEvent) => {
        e.preventDefault();
        const updatedPipeline = [...crmPipeline];
        updatedPipeline[newCrmItem.pipelineIdx].items.push({
            name: newCrmItem.name,
            note: newCrmItem.note,
            time: newCrmItem.time,
            soulProfile: { sunSign: '', humanDesign: '', talent: '' }
        });
        setCrmPipeline(updatedPipeline);
        setIsAddingCrmItem(false);
        setNewCrmItem({ name: '', note: '', pipelineIdx: 0, time: 'Now' });
    };

    // --- Profile State ---
    const [profileData, setProfileData] = useState({
        name: '歐陽柔安',
        title: '光頻引導者',
        slogan: '用音樂，讓靈魂記起自己是誰',
        avatar: '/images/rouan.jpg',
        cover: '',
        tags: ['音樂療癒', '成就感重建', '光頻體驗'],
        bio: '透過聲音與旋律，引導個案回到內在節奏，讓成就感不再來自比較，而來自真實共鳴。',
        about: '',
        journey: '',
        services: '',
        quote: '',
        detail: '詳細個人介紹內容...',
        originalSpirit: '' // Empty means not purchased/connected
    });

    const handleUpdateProfile = () => {
        alert('個人主頁資料已更新！');
    };

    const renderContent = () => {
        switch (activeTab) {
            case 'overview':
                return (
                    <div className="space-y-8">
                        {/* Starter Banner */}
                        {partnerLevel === 'Starter' && (
                            <GlassCard className="p-6 bg-gradient-to-r from-indigo-600 to-purple-600 text-white relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-8 opacity-10">
                                    <Rocket className="w-48 h-48 text-white" />
                                </div>
                                <div className="relative z-10">
                                    <div className="flex items-center gap-3 mb-2">
                                        <span className="bg-amber-400 text-amber-900 text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
                                            <Star className="w-3 h-3" /> 新手任務進行中
                                        </span>
                                        <span className="text-indigo-200 text-sm">{missionProgress.length} / {starterMissions.length} 完成</span>
                                    </div>
                                    <h2 className="text-2xl font-bold mb-2">歡迎來到靈域共創局！</h2>
                                    <p className="text-indigo-100 max-w-xl mb-6">
                                        為了協助您順利啟航，我們準備了 7 天的新手任務。完成所有任務後，將解鎖完整的課程管理與銷售權限。
                                    </p>
                                    <Button className="bg-white text-indigo-600 hover:bg-indigo-50" onClick={() => setActiveTab('mission')}>
                                        前往任務中心 <ChevronRight className="w-4 h-4 ml-1" />
                                    </Button>
                                </div>
                            </GlassCard>
                        )}

                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <StatCard title="總學員數" value="1,248" trend="+12%" icon={<Users className="w-5 h-5" />} color="indigo" />
                            <StatCard title="本月收益" value="$128,400" trend="+8%" icon={<DollarSign className="w-5 h-5" />} color="emerald" />
                            <StatCard title="平均評分" value="4.9" trend="★" icon={<Star className="w-5 h-5" />} color="amber" />
                        </div>

                        {/* Charts Row */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            {/* Revenue Trend Chart */}
                            <GlassCard className="p-8 border-slate-100/50 bg-white/80 h-[450px] flex flex-col">
                                <div className="flex justify-between items-center mb-8">
                                    <div>
                                        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                                            <Wallet className="w-5 h-5 text-emerald-500" />
                                            營收成長趨勢
                                        </h2>
                                        <p className="text-sm text-slate-400 mt-1">過去 30 天的每日入帳動能</p>
                                    </div>
                                    <div className="flex bg-slate-100 p-1 rounded-lg text-xs font-bold text-slate-500">
                                        <span className="px-3 py-1 bg-white rounded-md shadow-sm text-slate-800">30D</span>
                                        <span className="px-3 py-1 cursor-pointer hover:text-slate-700">90D</span>
                                    </div>
                                </div>
                                <div className="flex-1 w-full -ml-8">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <AreaChart data={revenueTrend}>
                                            <defs>
                                                <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.15} />
                                                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                                </linearGradient>
                                            </defs>
                                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                            <XAxis
                                                dataKey="date"
                                                axisLine={false}
                                                tickLine={false}
                                                tick={{ fill: '#94a3b8', fontSize: 11 }}
                                                dy={10}
                                            />
                                            <YAxis
                                                hide={true}
                                            />
                                            <Tooltip
                                                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', fontSize: '12px' }}
                                                formatter={(value: any) => [`$${value.toLocaleString()}`, '營收']}
                                            />
                                            <Area
                                                type="monotone"
                                                dataKey="amount"
                                                stroke="#10b981"
                                                strokeWidth={3}
                                                fillOpacity={1}
                                                fill="url(#colorAmount)"
                                                animationDuration={1500}
                                            />
                                        </AreaChart>
                                    </ResponsiveContainer>
                                </div>
                            </GlassCard>

                            {/* Student Role Distribution */}
                            <GlassCard className="p-8 border-slate-100/50 bg-white/80 h-[450px] flex flex-col">
                                <div className="mb-8">
                                    <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                                        <Activity className="w-5 h-5 text-indigo-500" />
                                        學員靈魂原型分佈
                                    </h2>
                                    <p className="text-sm text-slate-400 mt-1">根據能量測驗分析學員組成</p>
                                </div>
                                <div className="flex-1 flex flex-col md:flex-row items-center justify-center">
                                    <div className="w-full md:w-1/2 h-[250px]">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <PieChart>
                                                <Pie
                                                    data={roleDistribution}
                                                    cx="50%"
                                                    cy="50%"
                                                    innerRadius={60}
                                                    outerRadius={80}
                                                    paddingAngle={8}
                                                    dataKey="value"
                                                    animationDuration={1000}
                                                >
                                                    {roleDistribution.map((entry, index) => (
                                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                                    ))}
                                                </Pie>
                                                <Tooltip />
                                            </PieChart>
                                        </ResponsiveContainer>
                                    </div>
                                    <div className="w-full md:w-1/2 space-y-3 mt-4 md:mt-0">
                                        {roleDistribution.map((entry, index) => (
                                            <div key={index} className="flex items-center justify-between">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }}></div>
                                                    <span className="text-sm font-medium text-slate-700">{entry.name}</span>
                                                </div>
                                                <span className="text-sm font-bold text-slate-400">{entry.value}%</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </GlassCard>
                        </div>

                        {/* Recent Activity */}
                        <GlassCard className="p-8 border-slate-100/50 bg-white/80">
                            <h2 className="text-xl font-bold mb-6 text-slate-800 flex items-center gap-2">
                                <TrendingUp className="w-5 h-5 text-amber-500" />
                                近期動態
                            </h2>
                            <div className="space-y-4">
                                <ActivityItem title="新學員加入" desc="王小美 購買了「靈魂藍圖解讀」課程" time="2 小時前" />
                                <ActivityItem title="課程評價" desc="李大華 給予您的諮詢 5 星好評" time="5 小時前" />
                                <ActivityItem title="預約確認" desc="陳小明 確認了 2/14 的諮詢預約" time="6 小時前" />
                            </div>
                        </GlassCard>
                    </div>
                );

            case 'profile':
                return (
                    <div className="space-y-8">
                        <div className="flex justify-between items-center">
                            <h2 className="text-2xl font-serif font-bold text-slate-800">個人主頁編輯</h2>
                            <Button className="bg-slate-900 text-white hover:bg-slate-800" onClick={handleUpdateProfile}>
                                <CheckCircle2 className="w-4 h-4 mr-2" />
                                儲存變更
                            </Button>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {/* Left Column: Images & Basic Info */}
                            <div className="space-y-6">
                                {/* Profile Image Card */}
                                <GlassCard className="p-6 text-center">
                                    <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4">個人頭像</h3>
                                    <div className="relative w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-white shadow-lg group cursor-pointer bg-slate-200">
                                        <div className={`w-full h-full flex items-center justify-center text-4xl font-serif text-slate-400 ${!profileData.avatar && 'bg-slate-100'}`}>
                                            {profileData.avatar ? (
                                                <img src={profileData.avatar} alt="Avatar" className="w-full h-full object-cover" />
                                            ) : (
                                                profileData.name[0]
                                            )}
                                        </div>
                                        <label htmlFor="avatar-upload" className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                                            <Camera className="w-8 h-8 text-white" />
                                        </label>
                                    </div>
                                    <p className="text-xs text-slate-400 mt-4">建議尺寸: 500x500px</p>
                                    <input
                                        type="file"
                                        id="avatar-upload"
                                        className="hidden"
                                        accept="image/*"
                                        onChange={(e) => {
                                            const file = e.target.files?.[0];
                                            if (file) {
                                                const url = URL.createObjectURL(file);
                                                setProfileData({ ...profileData, avatar: url });
                                            }
                                        }}
                                    />
                                    <Button variant="outline" size="sm" className="mt-2 w-full" onClick={() => document.getElementById('avatar-upload')?.click()}>
                                        更換圖片
                                    </Button>
                                </GlassCard>

                                {/* Cover Image Card */}
                                <GlassCard className="p-6">
                                    <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4">主頁封面圖</h3>
                                    <div className="aspect-video bg-slate-100 rounded-lg overflow-hidden relative group cursor-pointer">
                                        {profileData.cover ? (
                                            <img src={profileData.cover} alt="Cover" className="w-full h-full object-cover" />
                                        ) : (
                                            <div className="flex items-center justify-center w-full h-full text-slate-300">
                                                <ImageIcon className="w-12 h-12" />
                                            </div>
                                        )}
                                        <label htmlFor="cover-upload" className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                                            <ImageIcon className="w-8 h-8 text-white" />
                                        </label>
                                    </div>
                                    <input
                                        type="file"
                                        id="cover-upload"
                                        className="hidden"
                                        accept="image/*"
                                        onChange={(e) => {
                                            const file = e.target.files?.[0];
                                            if (file) {
                                                const url = URL.createObjectURL(file);
                                                setProfileData({ ...profileData, cover: url });
                                            }
                                        }}
                                    />
                                    <Button variant="outline" size="sm" className="mt-4 w-full" onClick={() => document.getElementById('cover-upload')?.click()}>
                                        更換封面
                                    </Button>
                                </GlassCard>
                            </div>

                            {/* Right Column: Editing Form */}
                            <div className="lg:col-span-2 space-y-6 relative z-10">
                                <GlassCard className="p-8 bg-white/90">
                                    <div className="space-y-6">
                                        <div className="grid grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <Label>顯示名稱</Label>
                                                <input
                                                    className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 disabled:cursor-not-allowed disabled:opacity-50"
                                                    value={profileData.name}
                                                    onChange={e => setProfileData({ ...profileData, name: e.target.value })}
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <Label>專業職稱</Label>
                                                <input
                                                    className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 disabled:cursor-not-allowed disabled:opacity-50"
                                                    value={profileData.title}
                                                    onChange={e => setProfileData({ ...profileData, title: e.target.value })}
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <Label>一句話標語 (Slogan)</Label>
                                            <input
                                                className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 disabled:cursor-not-allowed disabled:opacity-50"
                                                value={profileData.slogan}
                                                onChange={e => setProfileData({ ...profileData, slogan: e.target.value })}
                                                placeholder="例如：用音樂，讓靈魂記起自己是誰"
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <Label className="flex items-center gap-2"><Hash className="w-4 h-4" /> 專業標籤 (Tags)</Label>
                                            <div className="flex flex-wrap gap-2 mb-2">
                                                {profileData.tags.map((tag, idx) => (
                                                    <span key={idx} className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                                                        #{tag}
                                                        <button className="hover:text-amber-900" onClick={() => {
                                                            const newTags = profileData.tags.filter((_, i) => i !== idx);
                                                            setProfileData({ ...profileData, tags: newTags });
                                                        }}><XCircle className="w-3 h-3" /></button>
                                                    </span>
                                                ))}
                                                <button className="bg-slate-100 text-slate-500 px-3 py-1 rounded-full text-xs font-bold hover:bg-slate-200 transition-colors flex items-center gap-1">
                                                    <Plus className="w-3 h-3" /> 新增
                                                </button>
                                            </div>
                                            <p className="text-xs text-slate-400">這些標籤將幫助學員更容易搜尋到您。</p>
                                        </div>

                                        {/* New Fields Requested by User */}
                                        <div className="space-y-2">
                                            <Label className="flex items-center gap-2 font-bold text-amber-800"><User className="w-4 h-4" /> 關於導師 (About)</Label>
                                            <textarea
                                                className="w-full min-h-[120px] p-4 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-200 font-sans text-sm text-slate-700 leading-relaxed bg-white"
                                                value={profileData.about}
                                                onChange={e => setProfileData({ ...profileData, about: e.target.value })}
                                                placeholder="請簡述您的背景與理念..."
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <Label className="flex items-center gap-2 font-bold text-amber-800"><TrendingUp className="w-4 h-4" /> 我的靈魂旅程 (Journey)</Label>
                                            <textarea
                                                className="w-full min-h-[120px] p-4 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-200 font-sans text-sm text-slate-700 leading-relaxed bg-white"
                                                value={profileData.journey}
                                                onChange={e => setProfileData({ ...profileData, journey: e.target.value })}
                                                placeholder="分享您的靈魂覺醒歷程..."
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <Label className="flex items-center gap-2 font-bold text-amber-800"><Star className="w-4 h-4" /> 核心服務 (Core Services)</Label>
                                            <textarea
                                                className="w-full min-h-[100px] p-4 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-200 font-sans text-sm text-slate-700 leading-relaxed bg-white"
                                                value={profileData.services}
                                                onChange={e => setProfileData({ ...profileData, services: e.target.value })}
                                                placeholder="請列出您的核心服務項目..."
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <Label className="flex items-center gap-2 font-bold text-amber-800"><Quote className="w-4 h-4" /> 給學員的一句話 (Quote)</Label>
                                            <textarea
                                                className="w-full min-h-[80px] p-4 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-200 font-serif italic text-sm text-slate-700 leading-relaxed bg-white"
                                                value={profileData.quote}
                                                onChange={e => setProfileData({ ...profileData, quote: e.target.value })}
                                                placeholder="一句送給學員的祝福或指引..."
                                            />
                                        </div>

                                    </div>
                                </GlassCard>

                                <GlassCard className="p-8 bg-white/90">
                                    <div className="flex justify-between items-center mb-4">
                                        <Label className="text-lg font-bold text-slate-800">詳細介紹 (Rich Text / Markdown)</Label>
                                        <span className="text-xs text-slate-400 bg-slate-100 px-2 py-1 rounded">Markdown Supported</span>
                                    </div>
                                    <textarea
                                        className="w-full min-h-[300px] p-4 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-200 font-mono text-sm text-slate-700 leading-relaxed bg-white"
                                        value={profileData.detail}
                                        onChange={e => setProfileData({ ...profileData, detail: e.target.value })}
                                        placeholder="# 詳細個人介紹..."
                                    />
                                </GlassCard>
                            </div>
                        </div>
                    </div>
                );

            case 'courses':
                if (partnerLevel === 'Starter') {
                    return (
                        <div className="h-[60vh] flex flex-col items-center justify-center text-center max-w-lg mx-auto">
                            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-6">
                                <Lock className="w-10 h-10 text-slate-400" />
                            </div>
                            <h2 className="text-2xl font-bold text-slate-800 mb-2">功能尚未解鎖</h2>
                            <p className="text-slate-500 mb-8">
                                船長！您需要先完成「啟航 7 天任務」，熟悉共創局的文化與心法，才能開始上架課程與服務喔。
                            </p>
                            <Button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8" onClick={() => setActiveTab('mission')}>
                                前往任務中心
                            </Button>
                        </div>
                    );
                }
                return (
                    <div className="space-y-8">
                        <div className="flex justify-between items-center">
                            <h2 className="text-2xl font-serif font-bold text-slate-800">課程與服務管理</h2>
                            <Button className="bg-amber-600 hover:bg-amber-700 text-white rounded-full px-6" onClick={() => setIsAddingService(true)}>
                                <Plus className="w-4 h-4 mr-2" />
                                新增服務/課程
                            </Button>
                        </div>

                        <AnimatePresence>
                            {isAddingService && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="overflow-hidden"
                                >
                                    <GlassCard className="p-8 border-amber-200 bg-amber-50/50 mb-8">
                                        <div className="flex justify-between items-center mb-6">
                                            <h3 className="font-bold text-lg text-slate-800">上架新服務商品</h3>
                                            <Button variant="ghost" size="sm" onClick={() => setIsAddingService(false)}><XCircle className="w-5 h-5 text-slate-400" /></Button>
                                        </div>
                                        <form onSubmit={handleAddService} className="space-y-4">
                                            <div className="grid grid-cols-2 gap-4">
                                                <div className="space-y-2">
                                                    <Label>服務名稱</Label>
                                                    <Input required placeholder="例如：靈魂本質解讀" value={newService.title} onChange={e => setNewService({ ...newService, title: e.target.value })} className="bg-white" />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label>服務類型</Label>
                                                    <select
                                                        className="w-full h-10 px-3 rounded-md border border-input bg-white text-sm"
                                                        value={newService.type}
                                                        onChange={e => setNewService({ ...newService, type: e.target.value })}
                                                    >
                                                        <option value="一對一諮詢">一對一諮詢</option>
                                                        <option value="線上課程">線上課程</option>
                                                        <option value="專業服務">專業服務</option>
                                                        <option value="直播課程">直播課程 (Live)</option>
                                                    </select>
                                                </div>
                                                <div className="space-y-2">
                                                    <Label>價格</Label>
                                                    <Input required type="number" placeholder="3600" value={newService.price} onChange={e => setNewService({ ...newService, price: e.target.value })} className="bg-white" />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label>時長/規格</Label>
                                                    <Input required placeholder="例如：60 mins" value={newService.duration} onChange={e => setNewService({ ...newService, duration: e.target.value })} className="bg-white" />
                                                </div>
                                            </div>
                                            <div className="flex justify-end pt-4">
                                                <Button type="submit" className="bg-slate-900 text-white hover:bg-slate-800">確認上架</Button>
                                            </div>
                                        </form>
                                    </GlassCard>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div className="grid gap-6">
                            <h3 className="font-bold text-slate-500 uppercase tracking-widest text-sm">已上架服務</h3>
                            {services.map((service) => (
                                <GlassCard key={service.id} className="p-6 flex items-center justify-between border-amber-100 bg-white/60 hover:shadow-md transition-all">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-lg bg-amber-100 flex items-center justify-center text-amber-600">
                                            {service.type === 'Course' ? <BookOpen className="w-6 h-6" /> : service.type === 'Live' ? <Video className="w-6 h-6" /> : <Users className="w-6 h-6" />}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-800 text-lg">{service.title}</h4>
                                            <div className="flex items-center gap-4 text-sm text-slate-500 mt-1">
                                                <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {service.duration}</span>
                                                <span className="flex items-center gap-1">
                                                    <DollarSign className="w-3 h-3" />
                                                    {service.price.toLocaleString()}
                                                </span>
                                                <span className="bg-slate-100 px-2 py-0.5 rounded text-xs">{service.type}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex gap-2">
                                        <Button variant="outline" size="sm" className="text-slate-600">編輯</Button>
                                        <Button variant="ghost" size="sm" className="text-slate-400 hover:text-red-500"><MoreVertical className="w-4 h-4" /></Button>
                                    </div>
                                </GlassCard>
                            ))}
                        </div>

                        <div className="grid gap-6 mt-8">
                            <h3 className="font-bold text-slate-500 uppercase tracking-widest text-sm">線上課程銷售狀況</h3>
                            {courses.map((course) => (
                                <GlassCard key={course.id} className="p-6 flex items-center justify-between border-amber-100 bg-white/60 hover:shadow-md transition-all">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
                                            <BookOpen className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-800 text-lg">{course.title}</h4>
                                            <div className="flex items-center gap-4 text-sm text-slate-500 mt-1">
                                                <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {course.students} 學員</span>
                                                <span className="flex items-center gap-1 text-green-600 font-medium"><TrendingUp className="w-3 h-3" /> ${course.revenue.toLocaleString()}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${course.status === '銷售中' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600'}`}>
                                            {course.status}
                                        </span>
                                        <Button variant="ghost" size="sm"><MoreVertical className="w-4 h-4 text-slate-400" /></Button>
                                    </div>
                                </GlassCard>
                            ))}
                        </div>
                    </div>
                );

            case 'students':
                return (
                    <div className="space-y-8">
                        {/* Header & Filter */}
                        <div className="flex justify-between items-center">
                            <h2 className="text-2xl font-serif font-bold text-slate-800">學員數據管理</h2>
                            <div className="flex gap-2">
                                <Input placeholder="搜尋學員姓名/Email..." className="bg-white min-w-[250px]" />
                                <Button variant="outline"><Activity className="w-4 h-4 mr-2" /> 篩選</Button>
                            </div>
                        </div>

                        {/* Student Table */}
                        <GlassCard className="p-0 overflow-hidden bg-white/90">
                            <table className="w-full text-left border-collapse">
                                <thead className="bg-slate-50 border-b border-slate-200">
                                    <tr>
                                        <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase">學員</th>
                                        <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase">等級</th>
                                        <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase">加入時間</th>
                                        <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase">累積消費</th>
                                        <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase">最後活躍</th>
                                        <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase">操作</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {studentsList.map(student => (
                                        <tr key={student.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                                            <td className="py-4 px-6 flex items-center gap-3">
                                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${student.avatar}`}>
                                                    {student.name[0]}
                                                </div>
                                                <div>
                                                    <div className="font-bold text-slate-800">{student.name}</div>
                                                    <div className="text-xs text-slate-400">{student.email}</div>
                                                </div>
                                            </td>
                                            <td className="py-4 px-6">
                                                <span className={`px-2 py-1 rounded text-[10px] font-bold ${student.role.includes('VIP') ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-600'}`}>
                                                    {student.role}
                                                </span>
                                            </td>
                                            <td className="py-4 px-6 text-sm text-slate-500">{student.joinDate}</td>
                                            <td className="py-4 px-6 font-mono text-slate-700 font-bold">${student.totalSpent.toLocaleString()}</td>
                                            <td className="py-4 px-6 text-sm text-slate-400">{student.lastActive}</td>
                                            <td className="py-4 px-6">
                                                <Button size="sm" variant="ghost" className="text-amber-600 hover:bg-amber-50" onClick={() => { setSelectedStudent(student); setIsStudentModalOpen(true); }}>
                                                    查看詳情
                                                </Button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </GlassCard>

                        {/* Detail Modal */}
                        <AnimatePresence>
                            {isStudentModalOpen && selectedStudent && (
                                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" style={{ backdropFilter: 'blur(4px)' }}>
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                                        animate={{ opacity: 1, scale: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                                        className="w-full max-w-2xl"
                                    >
                                        <GlassCard className="w-full bg-white p-0 overflow-hidden shadow-2xl border-0">
                                            <div className="p-6 bg-slate-900 text-white flex justify-between items-start">
                                                <div className="flex gap-4">
                                                    <div className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold border-4 border-white/20 ${selectedStudent.avatar}`}>
                                                        {selectedStudent.name[0]}
                                                    </div>
                                                    <div>
                                                        <h3 className="text-xl font-bold text-white mb-1">{selectedStudent.name} <span className="text-sm font-normal opacity-70">({selectedStudent.nickname})</span></h3>
                                                        <p className="text-amber-400 text-sm font-bold flex items-center gap-1"><Award className="w-3 h-3" /> {selectedStudent.role}</p>
                                                    </div>
                                                </div>
                                                <Button variant="ghost" className="text-slate-400 hover:text-white" onClick={() => setIsStudentModalOpen(false)}><XCircle className="w-6 h-6" /></Button>
                                            </div>
                                            <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                                                <div className="space-y-4">
                                                    <h4 className="font-bold text-slate-700 border-b border-slate-100 pb-2">聯絡資訊</h4>
                                                    <InfoRow label="Email" value={selectedStudent.email} />
                                                    <InfoRow label="電話" value={selectedStudent.phone} />
                                                    <InfoRow label="加入日期" value={selectedStudent.joinDate} />
                                                </div>
                                                <div className="space-y-4">
                                                    <h4 className="font-bold text-slate-700 border-b border-slate-100 pb-2">互動紀錄</h4>
                                                    <InfoRow label="累積消費" value={`$${selectedStudent.totalSpent.toLocaleString()}`} />
                                                    <InfoRow label="最後活躍" value={selectedStudent.lastActive} />
                                                    <div className="mt-4">
                                                        <label className="text-xs font-bold text-slate-400 uppercase block mb-1">備註</label>
                                                        <p className="text-sm text-slate-600 bg-amber-50 p-3 rounded border border-amber-100 leading-relaxed">{selectedStudent.notes}</p>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="p-6 border-t border-slate-100 flex justify-end gap-3 bg-slate-50">
                                                <Button variant="outline" onClick={() => setIsStudentModalOpen(false)}>關閉</Button>
                                                <Button className="bg-amber-600 text-white hover:bg-amber-700">發送訊息</Button>
                                            </div>
                                        </GlassCard>
                                    </motion.div>
                                </div>
                            )}
                        </AnimatePresence>
                    </div>
                );

            case 'schedule':
                return (
                    <div className="space-y-8">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-serif font-bold text-slate-800">諮詢排程管理</h2>
                            <Button
                                className={`${isSettingAvailability ? 'bg-green-600 hover:bg-green-700' : 'bg-amber-600 hover:bg-amber-700'} text-white transition-colors`}
                                onClick={() => setIsSettingAvailability(!isSettingAvailability)}
                            >
                                {isSettingAvailability ? <CheckCircle2 className="w-4 h-4 mr-2" /> : <Settings className="w-4 h-4 mr-2" />}
                                {isSettingAvailability ? '完成設定' : '設定可預約時段'}
                            </Button>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2">
                                <GlassCard className="p-8 border-amber-100 bg-white/90">
                                    <div className="flex justify-between items-center mb-6">
                                        <h3 className="text-xl font-bold text-slate-700">
                                            {currentMonth.toLocaleString('en-US', { month: 'long', year: 'numeric' })}
                                        </h3>
                                        <div className="flex gap-2">
                                            <Button variant="outline" size="sm" onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))}>
                                                <ChevronLeft className="w-4 h-4" />
                                            </Button>
                                            <Button variant="outline" size="sm" onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))}>
                                                <ChevronRight className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-7 gap-px bg-slate-200 border border-slate-200 rounded-lg overflow-hidden">
                                        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                                            <div key={d} className="bg-slate-50 p-3 text-center text-xs font-bold text-slate-500 uppercase">{d}</div>
                                        ))}
                                        {Array.from({ length: 42 }).map((_, i) => {
                                            const startDay = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();
                                            const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();

                                            const day = i - startDay + 1;
                                            const isCurrentMonth = day > 0 && day <= daysInMonth;

                                            const hasAppt = isCurrentMonth ? appointments.find(a => {
                                                const d = new Date(a.time);
                                                return d.getDate() === day && d.getMonth() === currentMonth.getMonth();
                                            }) : null;

                                            return (
                                                <div
                                                    key={i}
                                                    className={`min-h-[80px] bg-white p-2 relative text-sm border-t border-l border-slate-50 
                                                        ${!isCurrentMonth ? 'bg-slate-50/50 text-slate-300' : 'text-slate-700 hover:bg-slate-50'}
                                                        ${hasAppt ? 'bg-amber-50 cursor-pointer' : ''}
                                                    `}
                                                    onClick={() => {
                                                        if (isCurrentMonth && isSettingAvailability) {
                                                            alert(`[模擬] 您已設定 ${currentMonth.getMonth() + 1}/${day} 為可預約時段`);
                                                        }
                                                    }}
                                                >
                                                    {isCurrentMonth && (
                                                        <>
                                                            <div className="flex justify-between">
                                                                <span className={`font-bold ${day === new Date().getDate() && currentMonth.getMonth() === new Date().getMonth() ? 'text-white bg-amber-500 w-6 h-6 flex items-center justify-center rounded-full' : ''}`}>{day}</span>
                                                                {isSettingAvailability && <Plus className="w-3 h-3 text-green-500 opacity-50" />}
                                                            </div>
                                                            {hasAppt && (
                                                                <div className="mt-1 p-1 rounded bg-amber-100 text-amber-800 text-xs truncate">
                                                                    {hasAppt.client}
                                                                </div>
                                                            )}
                                                        </>
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </div>
                                </GlassCard>
                            </div>

                            <div className="space-y-4">
                                <h3 className="font-bold text-slate-500 uppercase tracking-widest text-sm">近期預約</h3>
                                {appointments.map(apt => (
                                    <GlassCard key={apt.id} className="p-4 border-l-4 border-l-amber-500 flex flex-col gap-2">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h4 className="font-bold text-slate-800">{apt.client}</h4>
                                                <p className="text-xs text-slate-500">{apt.type}</p>
                                            </div>
                                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${apt.status === '已確認' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                                {apt.status}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-2 text-xs text-slate-400 mt-2">
                                            <Clock className="w-3 h-3" /> {apt.time}
                                        </div>
                                    </GlassCard>
                                ))}
                            </div>
                        </div>
                    </div>
                );

            case 'sales':
                if (partnerLevel === 'Starter') {
                    return (
                        <div className="h-[60vh] flex flex-col items-center justify-center text-center max-w-lg mx-auto">
                            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-6">
                                <Lock className="w-10 h-10 text-slate-400" />
                            </div>
                            <h2 className="text-2xl font-bold text-slate-800 mb-2">功能尚未解鎖</h2>
                            <p className="text-slate-500 mb-8">
                                銷售數據功能將在您成為正式夥伴後開啟。請先完成新手任務，建立您的核心價值。
                            </p>
                            <Button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8" onClick={() => setActiveTab('mission')}>
                                前往任務中心
                            </Button>
                        </div>
                    );
                }
                return (
                    <div className="space-y-8">
                        <div className="flex justify-between items-center">
                            <h2 className="text-2xl font-serif font-bold text-slate-800">銷售與訂單記錄</h2>
                            <div className="flex gap-2">
                                <Button variant="outline"><Calendar className="w-4 h-4 mr-2" /> 本月</Button>
                                <Button variant="outline"><Activity className="w-4 h-4 mr-2" /> 匯出報告</Button>
                            </div>
                        </div>

                        <GlassCard className="p-0 overflow-hidden bg-white/90">
                            <table className="w-full text-left border-collapse">
                                <thead className="bg-slate-50 border-b border-slate-200">
                                    <tr>
                                        <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase">訂單編號</th>
                                        <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase">購買項目</th>
                                        <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase">學員</th>
                                        <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase">金額</th>
                                        <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase">日期</th>
                                        <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase">狀態</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {displaySalesData.map(order => (
                                        <tr key={order.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                                            <td className="py-4 px-6 font-mono text-sm text-slate-500">{order.id}</td>
                                            <td className="py-4 px-6 font-bold text-slate-800">{order.course}</td>
                                            <td className="py-4 px-6 text-sm text-slate-600">{order.student}</td>
                                            <td className="py-4 px-6 font-mono text-slate-800 font-bold">${order.amount.toLocaleString()}</td>
                                            <td className="py-4 px-6 text-sm text-slate-500">{order.date}</td>
                                            <td className="py-4 px-6">
                                                <span className={`px-2 py-1 rounded text-[10px] font-bold ${order.status === '已入帳' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                                                    {order.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </GlassCard>
                    </div>
                );

            case 'wallet':
                return (
                    <div className="space-y-8">
                        <h2 className="text-2xl font-serif font-bold text-slate-800">我的錢包與帳戶</h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {/* Balance Card */}
                            <GlassCard className="p-8 border-amber-200 bg-gradient-to-br from-amber-50 to-white">
                                <div className="flex justify-between items-start mb-6">
                                    <div>
                                        <h3 className="text-slate-500 font-bold text-sm uppercase tracking-wider mb-2">可提領餘額</h3>
                                        <div className="text-4xl font-serif font-bold text-slate-800">${walletData.balance.toLocaleString()}</div>
                                        <p className="text-sm text-slate-400 mt-1">處理中款項: ${walletData.pending.toLocaleString()}</p>
                                    </div>
                                    <div className="p-3 bg-amber-100 rounded-full text-amber-600">
                                        <Wallet className="w-8 h-8" />
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div className="p-4 bg-white/60 rounded-lg border border-amber-100 flex justify-between items-center">
                                        <div className="flex items-center gap-2 text-sm text-slate-600">
                                            <CheckCircle2 className="w-4 h-4 text-green-500" />
                                            綁定帳戶: {walletData.bank}
                                        </div>
                                        <Button size="sm" variant="ghost" className="text-slate-400 text-xs">變更</Button>
                                    </div>
                                    <Button className="w-full bg-slate-900 text-white hover:bg-slate-800">申請提領</Button>
                                </div>
                            </GlassCard>

                            {/* Withdrawal History */}
                            <GlassCard className="p-8 bg-white/90">
                                <h3 className="font-bold text-slate-700 mb-6 flex items-center gap-2">
                                    <Activity className="w-5 h-5 text-amber-500" /> 提領紀錄
                                </h3>
                                <div className="space-y-4">
                                    {walletData.withdrawals.map(record => (
                                        <div key={record.id} className="flex justify-between items-center p-3 hover:bg-slate-50 rounded-lg transition-colors border-b border-slate-50 last:border-0">
                                            <div>
                                                <div className="font-bold text-slate-800">收益提領</div>
                                                <div className="text-xs text-slate-400">{record.date}</div>
                                            </div>
                                            <div className="text-right">
                                                <div className="font-mono font-bold text-slate-800">-${record.amount.toLocaleString()}</div>
                                                <span className="text-[10px] text-green-600 font-bold bg-green-50 px-2 py-0.5 rounded-full">{record.status}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </GlassCard>
                        </div>
                    </div>
                );

            case 'affiliate':
                return (
                    <div className="space-y-8">
                        <h2 className="text-2xl font-serif font-bold text-slate-800">推廣分潤計畫</h2>

                        {/* Stats */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <StatCard title="推廣點擊" value={affiliateStats.clicks} trend="次" />
                            <StatCard title="成功轉換" value={affiliateStats.conversions} trend="人" />
                            <StatCard title="推廣獎金" value={`$${affiliateStats.earnings.toLocaleString()}`} trend="累積" />
                        </div>

                        {/* Link Card */}
                        <GlassCard className="p-8 border-amber-200 bg-gradient-to-r from-amber-50/50 to-white relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-8 opacity-5">
                                <LinkIcon className="w-48 h-48 text-amber-500" />
                            </div>
                            <div className="relative z-10 max-w-2xl">
                                <h3 className="text-xl font-bold text-slate-800 mb-2">您的專屬推廣連結</h3>
                                <p className="text-slate-500 mb-6">分享此連結給潛在學員，當他們透過連結註冊並購買課程時，您將獲得額外 5% 的推廣獎金。</p>

                                <div className="flex gap-2">
                                    <div className="flex-grow bg-white border border-slate-200 rounded-lg p-3 font-mono text-sm text-slate-600 flex items-center">
                                        {affiliateStats.url}
                                    </div>
                                    <Button className="bg-amber-600 hover:bg-amber-700 text-white">複製連結</Button>
                                </div>
                                <div className="mt-4 flex gap-4 text-sm text-slate-400">
                                    <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-green-500" /> 連結有效</span>
                                    <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-green-500" /> 自動追蹤</span>
                                </div>
                            </div>
                        </GlassCard>

                        {/* Promotion Material Mock */}
                        <div>
                            <h3 className="font-bold text-slate-600 mb-4 mt-8 uppercase tracking-widest text-sm">推廣素材下載</h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {[1, 2, 3, 4].map(i => (
                                    <GlassCard key={i} className="p-4 hover:shadow-md transition-all cursor-pointer group">
                                        <div className="aspect-[4/3] bg-slate-200 mb-3 rounded overflow-hidden relative">
                                            <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/10 transition-colors">
                                            </div>
                                        </div>
                                        <div className="text-sm font-bold text-slate-700 text-center">Story 素材包 {i}</div>
                                        <div className="text-xs text-slate-400 text-center mt-1">1080x1920px (PNG)</div>
                                    </GlassCard>
                                ))}
                            </div>
                        </div>
                    </div>
                );

            case 'crm':
                return (
                    <div className="space-y-8 relative">
                        {isAddingCrmItem && (
                            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                                <GlassCard className="w-full max-w-md p-8 bg-white shadow-2xl animate-in fade-in zoom-in duration-200">
                                    <h3 className="text-xl font-bold font-serif text-slate-800 mb-6">新增跟進事項</h3>
                                    <form onSubmit={handleAddCrmItem} className="space-y-4">
                                        <div className="space-y-2">
                                            <Label>學員姓名</Label>
                                            <Input
                                                required
                                                placeholder="例如：王小明"
                                                value={newCrmItem.name}
                                                onChange={e => setNewCrmItem({ ...newCrmItem, name: e.target.value })}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>跟進備註</Label>
                                            <Input
                                                required
                                                placeholder="例如：詢問課程體驗..."
                                                value={newCrmItem.note}
                                                onChange={e => setNewCrmItem({ ...newCrmItem, note: e.target.value })}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>目前階段</Label>
                                            <select
                                                className="w-full h-10 rounded-md border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                                                value={newCrmItem.pipelineIdx}
                                                onChange={e => setNewCrmItem({ ...newCrmItem, pipelineIdx: Number(e.target.value) })}
                                            >
                                                {crmPipeline.map((col, idx) => (
                                                    <option key={idx} value={idx}>{col.title}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="flex justify-end gap-3 mt-6">
                                            <Button type="button" variant="ghost" onClick={() => setIsAddingCrmItem(false)}>取消</Button>
                                            <Button type="submit" className="bg-amber-600 hover:bg-amber-700 text-white">確認新增</Button>
                                        </div>
                                    </form>
                                </GlassCard>
                            </div>
                        )}

                        {/* Student Detail Modal */}
                        {selectedCrmItem && (
                            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                                <GlassCard className="w-full max-w-2xl p-0 bg-white shadow-2xl animate-in fade-in zoom-in duration-200 overflow-hidden flex flex-col max-h-[90vh]">
                                    {/* Header */}
                                    <div className="p-6 bg-gradient-to-r from-slate-900 to-slate-800 text-white flex justify-between items-start">
                                        <div className="flex gap-4 items-center">
                                            <div className="w-16 h-16 rounded-full bg-amber-200 text-amber-800 flex items-center justify-center text-2xl font-bold border-4 border-white/20">
                                                {selectedCrmItem.name[0]}
                                            </div>
                                            <div>
                                                <h3 className="text-xl font-bold font-serif">{selectedCrmItem.name} <span className="text-sm font-normal opacity-70">({selectedCrmItem.nickname})</span></h3>
                                                <div className="flex items-center gap-2 text-slate-300 text-sm mt-1">
                                                    <span className="bg-white/20 px-2 py-0.5 rounded text-xs text-white">VIP 學員</span>
                                                    <span>•</span>
                                                    <span>加入時間：2025/11/20</span>
                                                </div>
                                            </div>
                                        </div>
                                        <button onClick={() => setSelectedCrmItem(null)} className="text-slate-400 hover:text-white transition-colors">
                                            <XCircle className="w-6 h-6" />
                                        </button>
                                    </div>

                                    <div className="p-0 overflow-y-auto flex-grow flex flex-col md:flex-row h-full">
                                        {/* Left: Info & Soul Profile */}
                                        <div className="w-full md:w-1/3 bg-slate-50 p-6 border-r border-slate-100 space-y-6">
                                            <div>
                                                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">聯絡資訊</h4>
                                                <div className="space-y-2 text-sm text-slate-600">
                                                    <div className="flex items-center gap-2"><User className="w-3 h-3" /> {selectedCrmItem.name}</div>
                                                    <div className="flex items-center gap-2"><div className="w-3 h-3 bg-green-500 rounded-full" /> LINE 已綁定</div>
                                                </div>
                                            </div>

                                            <div>
                                                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">靈魂特質筆記 (可編輯)</h4>
                                                <div className="bg-white p-3 rounded-lg border border-slate-200 text-sm space-y-3">
                                                    <div>
                                                        <label className="text-slate-400 text-xs block mb-1">星盤太陽</label>
                                                        <Input
                                                            className="h-8 text-sm bg-slate-50"
                                                            value={selectedCrmItem.soulProfile?.sunSign || ''}
                                                            onChange={e => setSelectedCrmItem({
                                                                ...selectedCrmItem,
                                                                soulProfile: { ...selectedCrmItem.soulProfile, sunSign: e.target.value }
                                                            })}
                                                            placeholder="例如: 天蠍座"
                                                        />
                                                    </div>
                                                    <div>
                                                        <label className="text-slate-400 text-xs block mb-1">人類圖類型 / 策略</label>
                                                        <Input
                                                            className="h-8 text-sm bg-slate-50"
                                                            value={selectedCrmItem.soulProfile?.humanDesign || ''}
                                                            onChange={e => setSelectedCrmItem({
                                                                ...selectedCrmItem,
                                                                soulProfile: { ...selectedCrmItem.soulProfile, humanDesign: e.target.value }
                                                            })}
                                                            placeholder="例如: 投射者 / 3/5"
                                                        />
                                                    </div>
                                                    <div>
                                                        <label className="text-slate-400 text-xs block mb-1">核心天賦</label>
                                                        <Input
                                                            className="h-8 text-sm bg-slate-50"
                                                            value={selectedCrmItem.soulProfile?.talent || ''}
                                                            onChange={e => setSelectedCrmItem({
                                                                ...selectedCrmItem,
                                                                soulProfile: { ...selectedCrmItem.soulProfile, talent: e.target.value }
                                                            })}
                                                            placeholder="例如: 直覺敏銳"
                                                        />
                                                    </div>
                                                </div>
                                            </div>

                                            <div>
                                                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">已購課程</h4>
                                                <div className="space-y-2">
                                                    <div className="text-xs bg-amber-50 text-amber-800 px-2 py-1 rounded border border-amber-100">靈魂藍圖解讀 Lv.1</div>
                                                    <div className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded border border-slate-200">七脈輪淨化冥想</div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Right: Interaction History */}
                                        <div className="w-full md:w-2/3 p-6 bg-white">
                                            <h4 className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2">
                                                <Activity className="w-4 h-4 text-amber-500" /> 互動紀錄與備註
                                            </h4>

                                            <div className="space-y-4 mb-6">
                                                {/* Current Note Item */}
                                                <div className="flex gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center shrink-0 mt-1">
                                                        <FileText className="w-4 h-4" />
                                                    </div>
                                                    <div className="flex-grow">
                                                        <div className="bg-amber-50 rounded-lg rounded-tl-none p-3 text-sm text-slate-700 border border-amber-100">
                                                            <p className="font-bold text-amber-800 text-xs mb-1">跟進重點 (Current)</p>
                                                            <Input
                                                                className="h-8 text-sm bg-white/50 border-amber-200"
                                                                value={selectedCrmItem.note}
                                                                onChange={e => setSelectedCrmItem({ ...selectedCrmItem, note: e.target.value })}
                                                            />
                                                        </div>
                                                        <div className="text-xs text-slate-400 mt-1">{selectedCrmItem.time}</div>
                                                    </div>
                                                </div>

                                                {/* Mock History Items */}
                                                <div className="flex gap-3 opcity-75">
                                                    <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center shrink-0 mt-1">
                                                        <CheckCircle2 className="w-4 h-4" />
                                                    </div>
                                                    <div className="flex-grow">
                                                        <div className="bg-slate-50 rounded-lg p-3 text-sm text-slate-600">
                                                            完成「靈魂藍圖 Lv.1」第三章作業，回饋表示對「業力釋放」很有感。
                                                        </div>
                                                        <div className="text-xs text-slate-400 mt-1">3 天前</div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="border-t border-slate-100 pt-4 mt-auto">
                                                <div className="flex gap-2">
                                                    <input
                                                        className="flex-grow h-10 rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                                                        placeholder="新增筆記..."
                                                    />
                                                    <Button size="icon" className="bg-amber-600 hover:bg-amber-700 text-white"><Plus className="w-4 h-4" /></Button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="p-4 border-t border-slate-100 flex justify-end gap-2 bg-slate-50">
                                        <Button variant="outline" className="text-slate-600" onClick={() => setSelectedCrmItem(null)}>取消</Button>
                                        <Button className="bg-indigo-600 hover:bg-indigo-700 text-white" onClick={handleUpdateCrmItem}>儲存變更</Button>
                                    </div>
                                </GlassCard>
                            </div>
                        )}

                        <div className="flex justify-between items-center">
                            <div>
                                <h2 className="text-2xl font-serif font-bold text-slate-800">活動管理 (CRM)</h2>
                                <p className="text-slate-500 text-sm mt-1">管理學員關係與跟進進度的核心樞紐</p>
                            </div>
                            <Button
                                className="bg-amber-600 hover:bg-amber-700 text-white rounded-full"
                                onClick={() => setIsAddingCrmItem(true)}
                            >
                                <Plus className="w-4 h-4 mr-2" /> 新增跟進事項
                            </Button>
                        </div>

                        {/* CRM Stats */}
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                            <GlassCard className="p-6 border-l-4 border-l-amber-500">
                                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">今日待辦</h3>
                                <div className="text-2xl font-bold text-slate-800">8 項</div>
                                <p className="text-xs text-amber-600 mt-2 font-medium">其中 3 項為緊急跟進</p>
                            </GlassCard>
                            <GlassCard className="p-6 border-l-4 border-l-blue-500">
                                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">新接觸學員</h3>
                                <div className="text-2xl font-bold text-slate-800">12 人</div>
                                <p className="text-xs text-blue-600 mt-2 font-medium">來自「靈魂藍圖」課程</p>
                            </GlassCard>
                            <GlassCard className="p-6 border-l-4 border-l-purple-500">
                                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">近期諮詢</h3>
                                <div className="text-2xl font-bold text-slate-800">5 場</div>
                                <p className="text-xs text-purple-600 mt-2 font-medium">未來 7 天內</p>
                            </GlassCard>
                            <GlassCard className="p-6 border-l-4 border-l-green-500">
                                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">課後滿意度</h3>
                                <div className="text-2xl font-bold text-slate-800">4.9</div>
                                <p className="text-xs text-green-600 mt-2 font-medium">上升 0.2 分</p>
                            </GlassCard>
                        </div>

                        {/* Pipeline Kanban */}
                        <div className="overflow-x-auto pb-4">
                            <h3 className="font-bold text-slate-600 mb-4 uppercase tracking-widest text-sm flex items-center gap-2">
                                <TrendingUp className="w-4 h-4" /> 學員跟進進度 (Pipeline)
                            </h3>
                            <div className="flex gap-6 min-w-[800px]">
                                {crmPipeline.map((col, idx) => (
                                    <div key={idx} className={`flex-1 min-w-[200px] rounded-xl p-4 ${col.color}`}>
                                        <div className="flex justify-between items-center mb-4">
                                            <h4 className="font-bold text-slate-700">{col.title}</h4>
                                            <span className="bg-white px-2 py-0.5 rounded text-xs font-bold text-slate-400 shadow-sm">{col.items.length}</span>
                                        </div>
                                        <div className="space-y-3">
                                            {col.items.map((item, i) => (
                                                <div
                                                    key={i}
                                                    className="bg-white p-3 rounded-lg shadow-sm border border-slate-100 hover:shadow-md transition-all cursor-pointer group"
                                                    onClick={() => setSelectedCrmItem(item)}
                                                >
                                                    <div className="flex justify-between items-start mb-2">
                                                        <span className="font-bold text-slate-800 text-sm">{item.name}</span>
                                                        <MoreVertical className="w-4 h-4 text-slate-300 group-hover:text-slate-500" />
                                                    </div>
                                                    <p className="text-xs text-slate-500 leading-relaxed mb-2">{item.note}</p>
                                                    <div className="flex items-center gap-1 text-[10px] text-slate-400 bg-slate-50 inline-block px-1.5 py-0.5 rounded">
                                                        <Clock className="w-3 h-3" /> {item.time}
                                                    </div>
                                                </div>
                                            ))}
                                            <button
                                                className="w-full py-2 text-xs font-bold text-slate-400 hover:text-slate-600 hover:bg-black/5 rounded-lg border-2 border-dashed border-slate-200 transition-colors"
                                                onClick={() => {
                                                    setNewCrmItem({ ...newCrmItem, pipelineIdx: idx });
                                                    setIsAddingCrmItem(true);
                                                }}
                                            >
                                                + 新增
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Recent Tasks List */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            <GlassCard className="p-8 bg-white/90">
                                <h3 className="font-bold text-slate-700 mb-6 flex items-center gap-2">
                                    <CheckCircle2 className="w-5 h-5 text-amber-500" /> 近期待辦事項
                                </h3>
                                <div className="space-y-4">
                                    {[
                                        { task: '回覆 林小雅 關於課程費用的問題', due: '今天 18:00', urgent: true },
                                        { task: '準備 2/14 陳小明 的諮詢前導資料', due: '明天 12:00', urgent: false },
                                        { task: '錄製本週「高維顯化」課程補充音檔', due: '週五', urgent: false },
                                    ].map((t, i) => (
                                        <div key={i} className="flex items-center gap-3 p-3 hover:bg-slate-50 rounded-lg transition-colors group">
                                            <div className="w-5 h-5 rounded border-2 border-slate-300 group-hover:border-amber-500 cursor-pointer" />
                                            <div className="flex-grow">
                                                <div className={`text-sm font-medium ${t.urgent ? 'text-slate-800' : 'text-slate-600'}`}>{t.task}</div>
                                                <div className={`text-xs mt-0.5 ${t.urgent ? 'text-red-500 font-bold' : 'text-slate-400'}`}>{t.urgent && '🔥 '}Due: {t.due}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </GlassCard>

                            <GlassCard className="p-8 bg-gradient-to-br from-indigo-50 to-white">
                                <h3 className="font-bold text-slate-700 mb-4">學員洞察 (Insights)</h3>
                                <p className="text-sm text-slate-500 mb-6 leading-relaxed">
                                    根據系統分析，您有 <span className="font-bold text-amber-600">3 位學員</span> 已經完成初階課程，且在社群中互動活躍。建議您可以主動發送「進階靈魂藍圖」的優惠資訊，預估轉換率可達 40%。
                                </p>
                                <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-200">
                                    一鍵生成推廣訊息
                                </Button>
                            </GlassCard>
                        </div>
                    </div>
                );

            case 'mission':
                return (
                    <div className="space-y-8">
                        <div className="flex justify-between items-center">
                            <div>
                                <h2 className="text-2xl font-serif font-bold text-slate-800">🚀 啟航任務中心</h2>
                                <p className="text-slate-500 mt-1">完成 7 天任務，從「消費者」轉職為「靈魂創業家」！</p>
                            </div>
                            <div className="text-right">
                                <div className="text-3xl font-bold text-indigo-600 font-serif">
                                    {Math.round((missionProgress.length / starterMissions.length) * 100)}%
                                </div>
                                <div className="text-xs text-slate-400">目前進度</div>
                            </div>
                        </div>

                        {/* Progress Bar */}
                        <div className="w-full bg-slate-100 rounded-full h-2.5 mb-8">
                            <div
                                className="bg-indigo-600 h-2.5 rounded-full transition-all duration-500"
                                style={{ width: `${(missionProgress.length / starterMissions.length) * 100}%` }}
                            ></div>
                        </div>

                        <div className="grid gap-4">
                            {starterMissions.map((mission) => {
                                const isCompleted = missionProgress.includes(mission.id);
                                return (
                                    <GlassCard
                                        key={mission.id}
                                        className={`p-6 flex items-start gap-4 transition-all duration-300 ${isCompleted ? 'bg-indigo-50/50 border-indigo-100' : 'bg-white hover:shadow-md cursor-pointer group'}`}
                                        onClick={() => handleMissionClick(mission)}
                                    >
                                        <div
                                            className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${isCompleted ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-300 group-hover:bg-amber-100 group-hover:text-amber-600'}`}
                                        >
                                            {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : <div className="w-4 h-4 rounded-full border-2 border-current" />}
                                        </div>
                                        <div className="flex-grow">
                                            <div className="flex justify-between items-start mb-1">
                                                <h3 className={`font-bold text-lg ${isCompleted ? 'text-indigo-900 line-through opacity-70' : 'text-slate-800'}`}>
                                                    Day {mission.day}：{mission.title}
                                                </h3>
                                                {isCompleted ? (
                                                    <span className="text-xs font-bold text-indigo-600 bg-indigo-100 px-2 py-0.5 rounded-full flex items-center gap-1">
                                                        <CheckCircle2 className="w-3 h-3" /> 已提交 (審核中)
                                                    </span>
                                                ) : (
                                                    <span className="text-xs font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                                                        點擊開始任務
                                                    </span>
                                                )}
                                            </div>
                                            <p className={`text-sm mb-3 ${isCompleted ? 'text-slate-400' : 'text-slate-600'}`}>{mission.desc}</p>
                                            <div className="flex items-center gap-2 text-xs text-amber-600 font-medium bg-amber-50 inline-block px-2 py-1 rounded border border-amber-100">
                                                <Gift className="w-3 h-3" /> 獎勵：{mission.reward}
                                            </div>
                                        </div>
                                    </GlassCard>
                                );
                            })}
                        </div>
                    </div>
                );

            case 'settings':
                return (
                    <div className="space-y-8">
                        <div className="flex justify-between items-center">
                            <h2 className="text-2xl font-serif font-bold text-slate-800">帳號設定</h2>
                            <Button className="bg-slate-900 text-white hover:bg-slate-800">
                                儲存變更
                            </Button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="space-y-6">
                                <GlassCard className="p-6 bg-white/90">
                                    <h3 className="font-bold text-slate-700 mb-4 border-b border-slate-100 pb-2">基本資料</h3>
                                    <div className="space-y-4">
                                        <div className="space-y-2">
                                            <Label>顯示名稱 (Display Name)</Label>
                                            <Input value={profileData.name} disabled className="bg-slate-50 text-slate-500" />
                                            <p className="text-xs text-slate-400">如需修改名稱，請聯繫客服申請。</p>
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Email</Label>
                                            <Input value="lecturer@example.com" disabled className="bg-slate-50 text-slate-500" />
                                        </div>
                                    </div>
                                </GlassCard>

                                <GlassCard className="p-6 bg-white/90">
                                    <h3 className="font-bold text-slate-700 mb-4 border-b border-slate-100 pb-2 flex items-center gap-2">
                                        <Lock className="w-4 h-4" /> 安全性
                                    </h3>
                                    <div className="space-y-4">
                                        <Button variant="outline" className="w-full justify-between">
                                            變更密碼
                                            <ChevronRight className="w-4 h-4 text-slate-400" />
                                        </Button>
                                        <Button variant="outline" className="w-full justify-between">
                                            啟用二階段驗證 (2FA)
                                            <span className="text-xs text-green-600 bg-green-50 px-2 py-0.5 rounded-full font-bold">已啟用</span>
                                        </Button>
                                    </div>
                                </GlassCard>
                            </div>

                            <div className="md:col-span-2 space-y-6">
                                <GlassCard className="p-6 bg-white/90">
                                    <h3 className="font-bold text-slate-700 mb-4 border-b border-slate-100 pb-2 flex items-center gap-2">
                                        <Bell className="w-4 h-4" /> 通知設定
                                    </h3>
                                    <div className="space-y-4">
                                        {[
                                            { label: '新學員加入通知', desc: '當有新學生購買您的課程時', email: true, app: true },
                                            { label: '課程評價通知', desc: '當收到新的評價或留言時', email: true, app: true },
                                            { label: '每週成效報告', desc: '每週一寄送上週銷售數據摘要', email: true, app: false },
                                            { label: '系統公告與更新', desc: '平台重要通知與功能更新', email: true, app: true },
                                        ].map((setting, idx) => (
                                            <div key={idx} className="flex items-center justify-between py-3 border-b border-slate-50 last:border-0 hover:bg-slate-50 px-2 rounded transition-colors">
                                                <div>
                                                    <div className="font-bold text-slate-700 text-sm">{setting.label}</div>
                                                    <div className="text-xs text-slate-400">{setting.desc}</div>
                                                </div>
                                                <div className="flex gap-4">
                                                    <label className="flex items-center gap-2 cursor-pointer">
                                                        <input type="checkbox" defaultChecked={setting.email} className="rounded text-amber-600 focus:ring-amber-500" />
                                                        <span className="text-xs text-slate-600">Email</span>
                                                    </label>
                                                    <label className="flex items-center gap-2 cursor-pointer">
                                                        <input type="checkbox" defaultChecked={setting.app} className="rounded text-amber-600 focus:ring-amber-500" />
                                                        <span className="text-xs text-slate-600">App</span>
                                                    </label>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </GlassCard>

                                <GlassCard className="p-6 bg-white/90">
                                    <h3 className="font-bold text-slate-700 mb-4 border-b border-slate-100 pb-2 flex items-center gap-2">
                                        <Globe className="w-4 h-4" /> 介面偏好
                                    </h3>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label>語言 (Language)</Label>
                                            <select className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500">
                                                <option>繁體中文 (Traditional Chinese)</option>
                                                <option>English (US)</option>
                                            </select>
                                        </div>
                                        <div className="space-y-2">
                                            <Label>時區 (Timezone)</Label>
                                            <select className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500">
                                                <option>Checking (GMT+8)</option>
                                                <option>Taipei (GMT+8)</option>
                                                <option>Tokyo (GMT+9)</option>
                                            </select>
                                        </div>
                                    </div>
                                </GlassCard>


                            </div>
                        </div>
                    </div>
                );

            default:
                return (
                    <div className="h-[60vh] flex flex-col items-center justify-center text-slate-400">
                        <Flag className="w-16 h-16 mb-4 text-slate-300" />
                        <h3 className="text-xl font-bold text-slate-500">功能開發中 (Developing)</h3>
                        <p className="mt-2 text-sm">此功能區域 (Lecturer/{activeTab}) 尚未開放，敬請期待。</p>
                    </div>
                );
        }
    };

    return (
        <Layout>
            <div className="max-w-7xl mx-auto px-4 pt-28 pb-8">
                {/* Header */}
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-serif font-bold text-slate-900 mb-2">
                            講師管理後台
                        </h1>
                        <p className="text-slate-500">
                            歡迎回來，王老師。這是您的教學與事業中心。
                        </p>
                    </div>
                    <div className="flex gap-4">
                        {/* Notification Bell */}
                        <div className="relative">
                            <Button
                                variant="outline"
                                size="icon"
                                className="relative"
                                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                            >
                                {notifications.some(n => !n.read) && (
                                    <div className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                                )}
                                <Bell className="w-4 h-4 text-slate-600" />
                            </Button>

                            <AnimatePresence>
                                {isNotificationsOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                        className="absolute right-0 top-12 w-80 bg-white rounded-xl shadow-2xl border border-slate-100 z-50 overflow-hidden"
                                    >
                                        <div className="p-4 border-b border-slate-50 flex justify-between items-center">
                                            <h3 className="font-bold text-slate-800 text-sm">通知中心</h3>
                                            <button className="text-xs text-amber-600 hover:text-amber-700 font-medium">全部已讀</button>
                                        </div>
                                        <div className="max-h-[300px] overflow-y-auto">
                                            {notifications.map(n => (
                                                <div
                                                    key={n.id}
                                                    className="p-4 hover:bg-slate-50 transition-colors cursor-pointer border-b border-slate-50 last:border-0 relative"
                                                    onClick={() => {
                                                        setActiveTab(n.target);
                                                        setIsNotificationsOpen(false);
                                                    }}
                                                >
                                                    {!n.read && <div className="absolute left-2 top-6 w-1.5 h-1.5 bg-amber-500 rounded-full" />}
                                                    <div className="ml-2">
                                                        <p className="text-sm text-slate-800 font-medium mb-1">{n.message}</p>
                                                        <div className="flex justify-between items-center">
                                                            <span className="text-xs text-slate-400">{n.time}</span>
                                                            <span className="text-[10px] bg-slate-100 px-1.5 py-0.5 rounded text-slate-500 uppercase">{n.type}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="p-3 bg-slate-50 text-center border-t border-slate-100">
                                            <button className="text-xs text-slate-500 hover:text-slate-800 font-medium">查看所有通知</button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Sidebar */}
                    <div className="lg:col-span-1">
                        <GlassCard className="p-6 sticky top-24 border-amber-100/50 bg-white/60">
                            <nav className="space-y-2">
                                <NavItem icon={LayoutDashboard} active={activeTab === 'overview'} onClick={() => setActiveTab('overview')}>總覽儀表板</NavItem>
                                <NavItem icon={User} active={activeTab === 'profile'} onClick={() => setActiveTab('profile')}>個人主頁編輯</NavItem>
                                <NavItem icon={Settings} active={activeTab === 'settings'} onClick={() => setActiveTab('settings')}>帳號設定</NavItem>

                                <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-6 mb-2 px-4">啟航計畫</div>
                                <NavItem icon={Rocket} active={activeTab === 'mission'} onClick={() => setActiveTab('mission')}>
                                    啟航任務
                                    {partnerLevel === 'Starter' && missionProgress.length < starterMissions.length && (
                                        <span className="ml-auto bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">
                                            {starterMissions.length - missionProgress.length}
                                        </span>
                                    )}
                                </NavItem>

                                {partnerLevel === 'Partner' && (
                                    <>
                                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-6 mb-2 px-4">教學管理</div>
                                        <NavItem icon={BookOpen} active={activeTab === 'courses'} onClick={() => setActiveTab('courses')}>課程管理</NavItem>
                                        <NavItem icon={Users} active={activeTab === 'students'} onClick={() => setActiveTab('students')}>學員數據</NavItem>
                                        <NavItem icon={Calendar} active={activeTab === 'schedule'} onClick={() => setActiveTab('schedule')}>諮詢排程</NavItem>
                                        <NavItem icon={Award} active={activeTab === 'crm'} onClick={() => setActiveTab('crm')}>活動管理 (CRM)</NavItem>

                                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-6 mb-2 px-4">財務與推廣</div>
                                        <NavItem icon={ShoppingBag} active={activeTab === 'sales'} onClick={() => setActiveTab('sales')}>銷售記錄</NavItem>
                                        <NavItem icon={Wallet} active={activeTab === 'wallet'} onClick={() => setActiveTab('wallet')}>我的錢包</NavItem>

                                    </>
                                )}

                                <div className="border-t border-amber-200/50 mt-4 pt-4 mb-2">
                                    <button
                                        onClick={handleLogout}
                                        className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-slate-500 hover:bg-red-50 hover:text-red-600 transition-all duration-200 group"
                                    >
                                        <LogOut className="w-4 h-4 text-slate-400 group-hover:text-red-500" />
                                        登出系統
                                    </button>
                                </div>
                            </nav>
                        </GlassCard>
                    </div>

                    {/* Main Content */}
                    <div className="lg:col-span-3">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.2 }}
                            >
                                {renderContent()}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            {/* Level Up Celebration Modal */}
            <AnimatePresence>
                {showLevelUpModal && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
                            animate={{ opacity: 1, scale: 1, rotate: 0 }}
                            exit={{ opacity: 0, scale: 0.5 }}
                            className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-8 text-center relative overflow-hidden"
                        >
                            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-amber-100/50 to-transparent pointer-events-none" />

                            <div className="relative z-10">
                                <div className="w-24 h-24 bg-gradient-to-tr from-amber-400 to-yellow-300 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-amber-200 animate-bounce">
                                    <PartyPopper className="w-12 h-12 text-white" />
                                </div>
                                <h2 className="text-3xl font-serif font-bold text-slate-800 mb-2">恭喜升級！</h2>
                                <h3 className="text-xl font-bold text-amber-600 mb-4">Level 2 事業夥伴</h3>
                                <p className="text-slate-500 mb-8 leading-relaxed">
                                    您已完成所有啟航任務，正式解鎖「課程上架」與「銷售數據」功能。準備好開始您的靈魂事業了嗎？
                                </p>
                                <Button
                                    className="w-full bg-slate-900 text-white hover:bg-slate-800 shadow-lg py-6 text-lg"
                                    onClick={() => {
                                        setShowLevelUpModal(false);
                                        setPartnerLevel('Partner');
                                        setActiveTab('overview');
                                    }}
                                >
                                    太棒了，立刻開始！
                                </Button>
                            </div>
                        </motion.div>
                    </div >
                )}
            </AnimatePresence >

            {/* Mission Submission Modal */}
            <AnimatePresence>
                {
                    activeMission && (
                        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                                className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden"
                            >
                                <div className="bg-indigo-600 p-6 text-white flex justify-between items-start">
                                    <div>
                                        <div className="text-indigo-200 text-xs font-bold uppercase tracking-widest mb-1">Day {activeMission.day} Mission</div>
                                        <h3 className="text-xl font-bold font-serif">{activeMission.title}</h3>
                                    </div>
                                    <Button variant="ghost" className="text-indigo-200 hover:text-white" onClick={() => setActiveMission(null)}>
                                        <XCircle className="w-6 h-6" />
                                    </Button>
                                </div>

                                <div className="p-6">
                                    <p className="text-slate-600 mb-6 bg-slate-50 p-4 rounded-lg border border-slate-100 text-sm leading-relaxed">
                                        {activeMission.desc}
                                    </p>

                                    <div className="space-y-4">
                                        <Label className="font-bold text-slate-700">提交任務證明</Label>

                                        {/* Dynamic Fields based on Mission ID */}
                                        {activeMission.day === 1 ? (
                                            <div className="space-y-4">
                                                {!isAffiliateActivated ? (
                                                    <div className="text-center py-6 bg-slate-50 rounded-xl border border-dashed border-slate-300">
                                                        <div className="w-16 h-16 bg-slate-200 rounded-full flex items-center justify-center mx-auto mb-4">
                                                            <LinkIcon className="w-8 h-8 text-slate-400" />
                                                        </div>
                                                        <h4 className="text-lg font-bold text-slate-700 mb-2">尚未開通專屬推廣連結</h4>
                                                        <p className="text-slate-500 text-sm mb-6 max-w-xs mx-auto">
                                                            開通後您將獲得專屬代碼，開始累積被動收入。
                                                        </p>
                                                        <Button
                                                            className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-200 mb-4"
                                                            onClick={handleActivateAffiliate}
                                                        >
                                                            一鍵開通推廣權限
                                                        </Button>
                                                    </div>
                                                ) : (
                                                    <div className="bg-indigo-50 border border-indigo-100 rounded-lg p-4 mb-4">
                                                        <div className="flex justify-between items-center mb-2">
                                                            <Label className="text-indigo-800 font-bold">您的專屬連結</Label>
                                                            <span className="text-xs text-indigo-500 font-bold bg-white px-2 py-1 rounded border border-indigo-100">已開通</span>
                                                        </div>
                                                        <div className="flex gap-2 mb-2">
                                                            <div className="flex-grow bg-white border border-indigo-200 rounded p-2 font-mono text-sm text-indigo-700 overflow-hidden text-ellipsis whitespace-nowrap">
                                                                {generatedAffiliateUrl}
                                                            </div>
                                                            <Button
                                                                variant="outline"
                                                                size="sm"
                                                                className="text-indigo-600 border-indigo-200 hover:bg-indigo-50"
                                                                onClick={() => {
                                                                    navigator.clipboard.writeText(generatedAffiliateUrl);
                                                                    alert('已複製連結！');
                                                                }}
                                                            >
                                                                複製
                                                            </Button>
                                                        </div>
                                                        <p className="text-xs text-indigo-400 mb-4">
                                                            * 請將此連結貼到下方欄位以完成任務驗證。
                                                        </p>

                                                        <Input
                                                            placeholder="請貼上您的專屬推薦連結..."
                                                            value={submissionContent}
                                                            onChange={e => setSubmissionContent(e.target.value)}
                                                            className="bg-white border-indigo-200 focus:border-indigo-500"
                                                        />
                                                    </div>
                                                )}
                                            </div>
                                        ) : activeMission.day === 5 ? (
                                            <div className="space-y-4">
                                                <div className="bg-amber-50 p-4 rounded-xl border border-amber-100">
                                                    <Label className="text-amber-800 font-bold mb-2 block">💡 靈感題庫：挑選一個題目撰寫故事</Label>
                                                    <select
                                                        className="w-full p-2 rounded-lg border border-amber-200 bg-white text-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-amber-300"
                                                        value={selectedPrompt}
                                                        onChange={(e) => {
                                                            setSelectedPrompt(e.target.value);
                                                            // Optional: Pre-fill content
                                                            // setSubmissionContent(`【${e.target.value.split('：')[0]}】\n\n`);
                                                        }}
                                                    >
                                                        <option value="">-- 請選擇一個寫作主題 --</option>
                                                        {storyPrompts.map((prompt, idx) => (
                                                            <option key={idx} value={prompt}>{prompt}</option>
                                                        ))}
                                                    </select>
                                                </div>

                                                {selectedPrompt && (
                                                    <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                                                        <p className="text-sm text-slate-500 mb-2">
                                                            題目：<span className="font-bold text-slate-700">{selectedPrompt}</span>
                                                        </p>
                                                        <div className="relative">
                                                            <Input
                                                                placeholder="請貼上您的貼文連結..."
                                                                value={submissionContent}
                                                                onChange={e => setSubmissionContent(e.target.value)}
                                                                className="bg-white pl-4"
                                                            />
                                                            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 pointer-events-none">
                                                                貼文連結
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        ) : activeMission.day === 2 ? (
                                            <div className="space-y-6">
                                                <div className="space-y-3">
                                                    <Label className="text-amber-700">💫 加入共創局的 3 個理由</Label>
                                                    {day2Inputs.reasons.map((reason, idx) => (
                                                        <Input
                                                            key={`r-${idx}`}
                                                            placeholder={`理由 ${idx + 1}`}
                                                            value={reason}
                                                            onChange={e => {
                                                                const newReasons = [...day2Inputs.reasons];
                                                                newReasons[idx] = e.target.value;
                                                                setDay2Inputs({ ...day2Inputs, reasons: newReasons });
                                                            }}
                                                            className="bg-white"
                                                        />
                                                    ))}
                                                </div>
                                                <div className="space-y-3">
                                                    <Label className="text-indigo-700">🎯 改寫未來的 3 個月目標</Label>
                                                    {day2Inputs.goals.map((goal, idx) => (
                                                        <Input
                                                            key={`g-${idx}`}
                                                            placeholder={`目標 ${idx + 1}`}
                                                            value={goal}
                                                            onChange={e => {
                                                                const newGoals = [...day2Inputs.goals];
                                                                newGoals[idx] = e.target.value;
                                                                setDay2Inputs({ ...day2Inputs, goals: newGoals });
                                                            }}
                                                            className="bg-white"
                                                        />
                                                    ))}
                                                </div>
                                            </div>
                                        ) : activeMission.day === 3 ? (
                                            <div className="space-y-4">
                                                {!profileData.originalSpirit ? (
                                                    <div className="text-center py-6 bg-slate-50 rounded-xl border border-dashed border-slate-300">
                                                        <div className="w-16 h-16 bg-slate-200 rounded-full flex items-center justify-center mx-auto mb-4">
                                                            <User className="w-8 h-8 text-slate-400" />
                                                        </div>
                                                        <h4 className="text-lg font-bold text-slate-700 mb-2">尚未連結您的原始靈</h4>
                                                        <p className="text-slate-500 text-sm mb-6 max-w-xs mx-auto">
                                                            原始靈是您靈魂的根本型態。連結原始靈將能協助您更精準地顯化事業與豐盛。
                                                        </p>
                                                        <Button
                                                            className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-200 mb-4"
                                                            onClick={() => setBookingModalOpen(true)}
                                                        >
                                                            立即預約「原始靈探索」
                                                        </Button>
                                                    </div>
                                                ) : (
                                                    <>
                                                        <div className="flex items-center gap-3 p-4 bg-indigo-50 border border-indigo-100 rounded-lg mb-4">
                                                            <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center shrink-0">
                                                                <Star className="w-6 h-6 text-indigo-600" />
                                                            </div>
                                                            <div>
                                                                <div className="text-xs text-indigo-400 font-bold uppercase">Your Original Spirit</div>
                                                                <div className="text-lg font-bold text-indigo-900">{profileData.originalSpirit}</div>
                                                            </div>
                                                        </div>
                                                        <Label className="font-bold text-slate-700">紀錄您的連結感受</Label>
                                                        <textarea
                                                            className="w-full min-h-[120px] p-4 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-200 font-sans text-sm text-slate-700 leading-relaxed bg-white"
                                                            placeholder="請描述您在探索過程中的感受，或是與原始靈連結後的變化..."
                                                            value={submissionContent}
                                                            onChange={e => setSubmissionContent(e.target.value)}
                                                        />
                                                    </>
                                                )}
                                            </div>
                                        ) : activeMission.day === 6 ? (
                                            <div className="space-y-4">
                                                <div className="space-y-2">
                                                    <Label>您想提供的服務名稱 (暫定)</Label>
                                                    <Input
                                                        placeholder="例如：直覺式塔羅諮詢、靈氣療癒體驗..."
                                                        value={day6Inputs.serviceName}
                                                        onChange={e => setDay6Inputs({ ...day6Inputs, serviceName: e.target.value })}
                                                        className="bg-white"
                                                    />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label>您想服務的對象是誰？ (受眾)</Label>
                                                    <Input
                                                        placeholder="例如：剛失戀的女性、對未來迷惘的上班族..."
                                                        value={day6Inputs.targetAudience}
                                                        onChange={e => setDay6Inputs({ ...day6Inputs, targetAudience: e.target.value })}
                                                        className="bg-white"
                                                    />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label>簡單描述這項服務能解決什麼問題？</Label>
                                                    <textarea
                                                        className="w-full min-h-[100px] p-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-200 font-sans text-sm text-slate-700 leading-relaxed bg-white"
                                                        placeholder="例如：協助個案釐清潛意識阻礙，找回內在力量..."
                                                        value={day6Inputs.serviceDescription}
                                                        onChange={e => setDay6Inputs({ ...day6Inputs, serviceDescription: e.target.value })}
                                                    />
                                                </div>
                                            </div>
                                        ) : activeMission.day === 7 ? (
                                            <div className="space-y-6">
                                                <div className="bg-amber-50 p-6 rounded-xl border border-amber-100">
                                                    <h4 className="font-bold text-amber-900 mb-4 flex items-center gap-2">
                                                        <Rocket className="w-5 h-5" /> In Level 2 (事業夥伴)，您將解鎖：
                                                    </h4>
                                                    <ul className="space-y-3">
                                                        <li className="flex items-start gap-3">
                                                            <div className="w-6 h-6 rounded-full bg-white text-amber-600 flex items-center justify-center shrink-0 font-bold text-xs border border-amber-200">1</div>
                                                            <div>
                                                                <span className="font-bold text-slate-800 block">課程與服務上架</span>
                                                                <span className="text-xs text-slate-600">正式發布您的收費項目，建立自動化銷售漏斗。</span>
                                                            </div>
                                                        </li>
                                                        <li className="flex items-start gap-3">
                                                            <div className="w-6 h-6 rounded-full bg-white text-amber-600 flex items-center justify-center shrink-0 font-bold text-xs border border-amber-200">2</div>
                                                            <div>
                                                                <span className="font-bold text-slate-800 block">銷售數據分析</span>
                                                                <span className="text-xs text-slate-600">掌握流量來源與轉換率，優化您的事業體質。</span>
                                                            </div>
                                                        </li>
                                                        <li className="flex items-start gap-3">
                                                            <div className="w-6 h-6 rounded-full bg-white text-amber-600 flex items-center justify-center shrink-0 font-bold text-xs border border-amber-200">3</div>
                                                            <div>
                                                                <span className="font-bold text-slate-800 block">進階 CRM 管理</span>
                                                                <span className="text-xs text-slate-600">深度管理學員名單，進行精準再行銷。</span>
                                                            </div>
                                                        </li>
                                                    </ul>
                                                </div>
                                                <div className="text-center">
                                                    <p className="text-sm text-slate-500 mb-4">
                                                        請確認您已準備好進入下一階段，這將開啟您真正的事業之旅。
                                                    </p>
                                                    <Label className="flex items-center justify-center gap-2 cursor-pointer p-4 bg-slate-50 rounded-lg border border-slate-200 hover:bg-slate-100 transition-colors">
                                                        <input
                                                            type="checkbox"
                                                            className="w-5 h-5 rounded text-indigo-600 focus:ring-indigo-500"
                                                            onChange={(e) => setSubmissionContent(e.target.checked ? 'I am ready' : '')}
                                                        />
                                                        <span className="font-bold text-slate-700">我已準備好成為事業夥伴！</span>
                                                    </Label>
                                                </div>
                                            </div>
                                        ) : (
                                            <textarea
                                                className="w-full min-h-[120px] p-4 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-200 font-sans text-sm text-slate-700 leading-relaxed bg-white"
                                                placeholder="請在此填寫您的心得或目標..."
                                                value={submissionContent}
                                                onChange={e => setSubmissionContent(e.target.value)}
                                            />
                                        )}

                                        <p className="text-xs text-slate-400">
                                            * 提交後，系統將自動通知您的導師進行審核。
                                        </p>
                                    </div>
                                </div>

                                <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
                                    <Button variant="outline" onClick={() => setActiveMission(null)}>取消</Button>
                                    <Button
                                        className="bg-indigo-600 hover:bg-indigo-700 text-white gap-2"
                                        onClick={handleMissionSubmit}
                                        disabled={
                                            activeMission.day === 2
                                                ? [...day2Inputs.reasons, ...day2Inputs.goals].some(s => !s.trim())
                                                : activeMission.day === 3
                                                    ? !profileData.originalSpirit || !submissionContent.trim()
                                                    : activeMission.day === 6
                                                        ? !day6Inputs.serviceName.trim() || !day6Inputs.targetAudience.trim() || !day6Inputs.serviceDescription.trim()
                                                        : activeMission.day === 7
                                                            ? submissionContent !== 'I am ready'
                                                            : !submissionContent.trim()
                                        }
                                    >
                                        <Send className="w-4 h-4" /> 提交任務
                                    </Button>
                                </div>
                            </motion.div>
                        </div>
                    )
                }
            </AnimatePresence>

            {/* Booking Modal for Day 3 */}
            <BookingModal
                isOpen={bookingModalOpen}
                onClose={() => setBookingModalOpen(false)}
                voucher={{
                    id: 'original-spirit-explore',
                    title: '原始靈探索 - 深度諮詢',
                    code: 'OSE-001'
                }}
                onSuccess={(booking) => {
                    alert(`✅ 預約申請已發送至映彤導師後台！\n預約編號: ${booking.id}\n\n(Demo: 模擬諮詢完成，將自動更新您的原始靈狀態)`);
                    setTimeout(() => {
                        setProfileData((prev) => ({ ...prev, originalSpirit: '光之鷹' }));
                        setBookingModalOpen(false);
                        // Also auto-fil Day 3 textarea if active
                        if (activeMission?.day === 3) {
                            setSubmissionContent('透過原始靈探索，我感覺到內在的力量被喚醒，並且對於未來的方向更加清晰。感謝映彤導師的引導！');
                        }
                    }, 1500);
                }}
            />
        </Layout>
    );
};

// Helper Components
const NavItem = ({ children, icon: Icon, active = false, onClick }: any) => (
    <button
        onClick={onClick}
        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${active ? 'bg-amber-100 text-amber-800 shadow-sm translate-x-1' : 'text-slate-600 hover:bg-amber-50 hover:text-amber-700 hover:translate-x-1'}`}
    >
        <Icon className={`w-4 h-4 ${active ? 'text-amber-600' : 'text-slate-400'}`} />
        {children}
    </button>
);

const StatCard = ({ title, value, trend }: any) => (
    <GlassCard className="p-6 border-amber-100/50">
        <h3 className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">{title}</h3>
        <div className="flex items-end justify-between">
            <div className="text-3xl font-serif font-bold text-slate-900">{value}</div>
            <div className="text-sm font-medium text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">{trend}</div>
        </div>
    </GlassCard>
);

const ActivityItem = ({ title, desc, time }: any) => (
    <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100 cursor-pointer">
        <div className="w-2 h-2 rounded-full bg-amber-400 mt-2 shrink-0" />
        <div className="flex-grow">
            <h4 className="text-sm font-bold text-slate-800">{title}</h4>
            <p className="text-sm text-slate-500">{desc}</p>
        </div>
        <span className="text-xs text-slate-400 whitespace-nowrap">{time}</span>
    </div>
);

const InfoRow = ({ label, value }: any) => (
    <div>
        <label className="text-xs font-bold text-slate-400 uppercase">{label}</label>
        <div className="text-sm font-medium text-slate-800">{value}</div>
    </div>
);

export default LecturerDashboard;
