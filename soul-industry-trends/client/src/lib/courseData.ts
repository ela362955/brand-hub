export interface Course {
    id: string;
    imageColor: string;
    image?: string; // For thumbnail
    title: string;
    tags: string[];
    date?: string;
    duration?: string; // e.g. "8 weeks" or "10 hours"
    startDate?: string;
    endDate?: string;
    instructor: string;
    time?: string;
    price: number;
    originalPrice?: number;
    shareLink: string;
    detailUrl: string;
    instructorId?: string;
    description?: string;
    category?: string;
    type?: 'package' | 'recurring' | 'membership' | 'voucher' | 'course';
    packageInfo?: {
        totalSessions: number;
        discount: string;
        description: string;
    };
    recurringInfo?: {
        frequency: string;
        dayOfWeek: string;
        time: string;
        pricePerSession: number;
        description: string;
    };
    membershipInfo?: {
        planType: string;
        duration: string;
        benefits: string[];
        description: string;
    };
    validFrom?: string;
    validUntil?: string;
    voucherInfo?: {
        sessions: number;
        pricePerSession: number;
        validityPeriod: string;
        applicableCourses: string[];
        description: string;
    };
    quest?: Quest;
}

export interface Quest {
    title: string;
    description: string;
    totalDays: number;
    days: QuestDay[];
}

export interface QuestDay {
    day: number;
    title: string;
    description: string;
    state: 'locked' | 'available' | 'completed';
    tasks: QuestTask[];
}

export interface QuestTask {
    id: string;
    type: 'video' | 'reflection' | 'action';
    title: string;
    duration?: string; // e.g., "15 min"
    completed: boolean;
    content?: string; // Video URL or Reflection Prompt
}

export const REGISTRATION_COURSES: Course[] = [
    {
        id: 'reg-ai-001',
        imageColor: 'bg-slate-900 text-amber-500',
        title: 'AI時代 業務競爭力:創造百萬收入的系統',
        tags: ['熱門', '實體工作坊'],
        date: '2026/02/07 (六)',
        instructor: '佳興成長營',
        time: '10:00 - 18:00',
        price: 0,
        shareLink: 'https://soultrends.com/events/ai-sales-workshop',
        detailUrl: '/events/ai-sales-workshop',
        instructorId: 'co-creation',
    },
    {
        id: 'reg-001',
        imageColor: 'bg-blue-100 text-blue-800',
        title: '靈魂藍圖解讀工作坊:探索你的生命目的',
        tags: ['工作坊', '線上'],
        date: '2026/03/15 (六)',
        instructor: '王老師',
        time: '10:00 - 17:00',
        price: 3600,
        shareLink: 'https://soultrends.com/events/soul-blueprint-workshop',
        detailUrl: '/events/soul-blueprint-workshop',
        instructorId: 'yingtong',
        description: `這是一場解鎖人生導航地圖的深度工作坊，融合古老智慧與現代心理學的「四大籃子」理論。課程包含四大模組：

1. 靈魂的原始設定 (The First Basket)：回溯受孕意圖，解碼出生前計畫與原型。
2. 解開家族與業力枷鎖 (The 2nd & 3rd Baskets)：釋放子宮期與產程的印記，清理原生家庭契約。
3. 內在導航系統開通 (The Fourth Basket)：修復分離創傷，分辨高我聲音，建立直覺導航。
4. 重寫劇本與顯化 (Rebirth)：在清理後的淨土上，重新連結未來頻率，顯化新版本自己。

完課後，您將更能深入參與為期 28 天的靈魂喚醒旅程。`,
        quest: {
            title: '28天靈魂喚醒旅程',
            description: '每天15分鐘，透過沈浸式任務，重新連結你的靈魂藍圖。',
            totalDays: 28,
            days: [


                {
                    day: 1,
                    title: '啟程：認識你的靈魂原型',
                    description: '探索你靈魂深處的設定，了解為什麼你會是現在的你。',
                    state: 'available',
                    tasks: [
                        { id: 't1-1', type: 'video', title: '導論：靈魂藍圖的運作機制', completed: false, content: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
                        { id: 't1-2', type: 'reflection', title: '靈魂提問：你相信命運嗎？', completed: false, content: '回想過去發生的一件大事，你認為它是偶然還是必然？' },
                        { id: 't1-3', type: 'action', title: '覺察練習：鏡子冥想', completed: false, content: '看著鏡子裡的自己 30 秒，說出三句感謝身體的話。' }
                    ]
                },
                {
                    day: 2,
                    title: '清理：釋放原生家庭的印記',
                    description: '原生家庭是我們靈魂的第一所學校，但也可能是枷鎖。',
                    state: 'locked',
                    tasks: [
                        { id: 't2-1', type: 'video', title: '深入潛意識：看見家族業力', completed: false, content: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
                        { id: 't2-2', type: 'reflection', title: '靈魂提問：你最像父親/母親的哪一點？', completed: false, content: '寫下三個你繼承自父母的觀念或習慣（無論好壞）。' },
                        { id: 't2-3', type: 'action', title: '釋放儀式：寫信與燒毀', completed: false, content: '寫下一個你不想再背負的家族信念，然後撕碎或安全地燒毀它。' }
                    ]
                },
                {
                    day: 3,
                    title: '校準：連結你的高我',
                    description: '學習如何分辨小我的恐懼與高我的指引。',
                    state: 'locked',
                    tasks: [
                        { id: 't3-1', type: 'video', title: '高我連結冥想引導', completed: false, content: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
                        { id: 't3-2', type: 'reflection', title: '直覺紀錄', completed: false, content: '記錄下任何閃現的畫面或文字' },
                        { id: 't3-3', type: 'action', title: '靜心 10 分鐘', completed: false, content: '專注呼吸，讓思緒如雲般飄過' }
                    ]
                },
                {
                    day: 4,
                    title: '情緒命名',
                    description: '透過命名情緒，將其從潛意識帶入意識層面，轉化能量頻率。',
                    state: 'locked',
                    tasks: [
                        { id: 't4-1', type: 'video', title: '情緒的能量頻率', completed: false, content: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
                        { id: 't4-2', type: 'reflection', title: '今日情緒氣象台', completed: false, content: '閉上眼，感受當下的情緒顏色與形狀，給它一個名字。' },
                        { id: 't4-3', type: 'action', title: '自由書寫', completed: false, content: '設定鬧鐘 5 分鐘，不間斷地寫下當下所有感受，不回頭修改。' }
                    ]
                },
                {
                    day: 5,
                    title: '清理空間',
                    description: '外在環境是內在心境的投射，清理物理空間能釋放滯留的能量。',
                    state: 'locked',
                    tasks: [
                        { id: 't5-1', type: 'video', title: '外在環境與內在心境的鏡像關係', completed: false, content: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
                        { id: 't5-2', type: 'reflection', title: '你的能量漏洞在哪裡？', completed: false, content: '觀察家中最亂的一個角落，它對應到你生活的哪個層面？' },
                        { id: 't5-3', type: 'action', title: '斷捨離練習', completed: false, content: '找出 3 件不再需要的物品，感謝並丟棄/捐贈它們。' }
                    ]
                },
                {
                    day: 6,
                    title: '身體對話',
                    description: '身體儲存著所有未被消化的情緒與記憶，傾聽它的聲音。',
                    state: 'locked',
                    tasks: [
                        { id: 't6-1', type: 'video', title: '身體是潛意識的顯示器', completed: false, content: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
                        { id: 't6-2', type: 'reflection', title: '身體掃描', completed: false, content: '從頭到腳掃描身體，哪個部位感到緊繃？問它：「你想告訴我什麼？」' },
                        { id: 't6-3', type: 'action', title: '接地氣行走', completed: false, content: '赤腳踩在草地或地板上，感受大地能量的支持。' }
                    ]
                },
                {
                    day: 7,
                    title: '第一週回顧：覺醒',
                    description: '整合本週的覺察與清理，慶祝每一個微小的轉變。',
                    state: 'locked',
                    tasks: [
                        { id: 't7-1', type: 'video', title: '慶祝微小的勝利', completed: false, content: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
                        { id: 't7-2', type: 'reflection', title: '本週洞察', completed: false, content: '回顧這七天，你對自己有什麼新的發現？' },
                        { id: 't7-3', type: 'action', title: '自我獎勵', completed: false, content: '做一件讓自己純粹開心的事情（泡澡、吃美食、發呆）。' }
                    ]
                },
                {
                    day: 8,
                    title: '發現天賦',
                    description: '天賦不是你學會的技能，而是讓你感到熱情與時間消失的事物。',
                    state: 'locked',
                    tasks: [
                        { id: 't8-1', type: 'video', title: '什麼是天賦？（不是技能，是熱情）', completed: false, content: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
                        { id: 't8-2', type: 'reflection', title: '時光機', completed: false, content: '回想童年時期，做什麼事情讓你廢寢忘食？' },
                        { id: 't8-3', type: 'action', title: '詢問朋友', completed: false, content: '傳訊息給 3 位朋友，問他們：「你覺得我最大的優點是什麼？」' }
                    ]
                },
                {
                    day: 9,
                    title: '價值觀探索',
                    description: '價值觀是靈魂的指南針，指引我们在岔路口做出符合靈魂藍圖的選擇。',
                    state: 'locked',
                    tasks: [
                        { id: 't9-1', type: 'video', title: '價值觀是靈魂的指南針', completed: false, content: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
                        { id: 't9-2', type: 'reflection', title: '價值觀拍賣會', completed: false, content: '如果只有 100 元，你會買下最後一張「自由」、「安全」還是「愛」的票？' },
                        { id: 't9-3', type: 'action', title: '定義核心價值', completed: false, content: '選出 3 個你最重要的核心價值觀。' }
                    ]
                },
                {
                    day: 10,
                    title: '陰影工作',
                    description: '陰影不是黑暗，而是未被光照亮的自我，擁抱它才能獲得完整。',
                    state: 'locked',
                    tasks: [
                        { id: 't10-1', type: 'video', title: '擁抱你的陰影自我', completed: false, content: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
                        { id: 't10-2', type: 'reflection', title: '投射效應', completed: false, content: '最近誰讓你感到最生氣？他身上有什麼特質是你壓抑的？' },
                        { id: 't10-3', type: 'action', title: '與陰影對話', completed: false, content: '寫一封信給那個讓你生氣的人（不用寄出），表達完情緒後，感謝他如鏡子般的映照。' }
                    ]
                },
                {
                    day: 11,
                    title: '內在小孩',
                    description: '連結並療癒那個曾經受傷的小孩，釋放被凍結的創造力與生命力。',
                    state: 'locked',
                    tasks: [
                        { id: 't11-1', type: 'video', title: '療癒受傷的內在小孩', completed: false, content: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
                        { id: 't11-2', type: 'reflection', title: '連結兒時', completed: false, content: '找出一張小時候的照片，看著那時的自己，你有什麼感覺？' },
                        { id: 't11-3', type: 'action', title: '寵愛內在小孩', completed: false, content: '買一個小時候很想吃但沒吃到的零食，或做一件小時候被禁止的事。' }
                    ]
                },
                {
                    day: 12,
                    title: '夢境訊息',
                    description: '夢是潛意識的信件，透過解讀夢境獲取靈魂的指引與訊息。',
                    state: 'locked',
                    tasks: [
                        { id: 't12-1', type: 'video', title: '夢是潛意識的信件', completed: false, content: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
                        { id: 't12-2', type: 'reflection', title: '夢境紀錄', completed: false, content: '醒來第一件事，記錄下還記得的夢境片段或感覺。' },
                        { id: 't12-3', type: 'action', title: '孵夢練習', completed: false, content: '睡前在枕邊放紙筆，設定意圖：「今晚請給我關於ＯＯ的指引。」' }
                    ]
                },
                {
                    day: 13,
                    title: '能量防護',
                    description: '學習建立健康的能量邊界，保護自己的光，不被外界消耗。',
                    state: 'locked',
                    tasks: [
                        { id: 't13-1', type: 'video', title: '建立健康的能量邊界', completed: false, content: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
                        { id: 't13-2', type: 'reflection', title: '能量吸血鬼', completed: false, content: '誰在消耗你的能量？你是如何允許這件事發生的？' },
                        { id: 't13-3', type: 'action', title: '建立光罩', completed: false, content: '出門前觀想自己被金色的光球包圍，只允許愛與正向能量進出。' }
                    ]
                },
                {
                    day: 14,
                    title: '第二週回顧：探索',
                    description: '回顧本週的探索之旅，接納所有被挖掘出的自我面向。',
                    state: 'locked',
                    tasks: [
                        { id: 't14-1', type: 'video', title: '接納完整的自己', completed: false, content: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
                        { id: 't14-2', type: 'reflection', title: '本週洞察', completed: false, content: '這週你挖掘到了哪些被遺忘的面向？' },
                        { id: 't14-3', type: 'action', title: '宣言', completed: false, content: '寫下一句屬於你的力量宣言，貼在看得到的地方。' }
                    ]
                },
                {
                    day: 15,
                    title: '設定界線',
                    description: '真實的「不」是為了對自己說「是」，學習在關係中設立健康的界線。',
                    state: 'locked',
                    tasks: [
                        { id: 't15-1', type: 'video', title: '說「不」的藝術', completed: false, content: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
                        { id: 't15-2', type: 'reflection', title: '討好模式', completed: false, content: '你有沒有為了討好別人而委屈自己的經歷？' },
                        { id: 't15-3', type: 'action', title: '練習拒絕', completed: false, content: '今天對一個你不想參加的邀約或請求，溫和但堅定地說「不」。' }
                    ]
                },
                {
                    day: 16,
                    title: '直覺決策',
                    description: '繞過大腦的邏輯分析，學習信任並跟隨身體與靈魂的直覺導航。',
                    state: 'locked',
                    tasks: [
                        { id: 't16-1', type: 'video', title: '區分恐懼與直覺', completed: false, content: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
                        { id: 't16-2', type: 'reflection', title: '身體指南針', completed: false, content: '想到選項 A 時身體是緊縮還是擴張？選項 B 呢？' },
                        { id: 't16-3', type: 'action', title: '直覺行事', completed: false, content: '今天的一個小決定（吃什麼、走哪條路），完全聽從直覺。' }
                    ]
                },
                {
                    day: 17,
                    title: '採取微行動',
                    description: '行動是打破焦慮的良藥，透過微小的行動累積動能，克服慣性。',
                    state: 'locked',
                    tasks: [
                        { id: 't17-1', type: 'video', title: '透過行動打破慣性', completed: false, content: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
                        { id: 't17-2', type: 'reflection', title: '拖延背後的恐懼', completed: false, content: '那件你一直拖著沒做的事，你到底在怕什麼？' },
                        { id: 't17-3', type: 'action', title: '5 分鐘行動', completed: false, content: '對那件拖延的事，只做 5 分鐘就好。' }
                    ]
                },
                {
                    day: 18,
                    title: '克服恐懼',
                    description: '恐懼是指向成長的箭頭，穿越它，你將發現舒適圈外的無限可能。',
                    state: 'locked',
                    tasks: [
                        { id: 't18-1', type: 'video', title: '恐懼是成長的邊界', completed: false, content: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
                        { id: 't18-2', type: 'reflection', title: '最壞情況', completed: false, content: '如果失敗了，最壞會發生什麼？你能承受嗎？' },
                        { id: 't18-3', type: 'action', title: '舒適圈挑戰', completed: false, content: '做一件平常不敢做的小事（如：搭訕陌生人、穿風格不同的衣服）。' }
                    ]
                },
                {
                    day: 19,
                    title: '豐盛心態',
                    description: '從匱乏轉向豐盛，重塑對金錢與資源的信念，允許宇宙的愛流向你。',
                    state: 'locked',
                    tasks: [
                        { id: 't19-1', type: 'video', title: '從匱乏到豐盛', completed: false, content: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
                        { id: 't19-2', type: 'reflection', title: '金錢觀念', completed: false, content: '你是喜歡金錢的嗎？還是覺得談錢很俗氣？' },
                        { id: 't19-3', type: 'action', title: '慷慨練習', completed: false, content: '給出一點金錢（捐款、請客）或給予真心讚美，感受流動。' }
                    ]
                },
                {
                    day: 20,
                    title: '服務他人',
                    description: '服務是最高形式的自我實現，當我們貢獻天賦時，也在接收宇宙的祝福。',
                    state: 'locked',
                    tasks: [
                        { id: 't20-1', type: 'video', title: '服務是最高形式的接收', completed: false, content: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
                        { id: 't20-2', type: 'reflection', title: '我能給什麼？', completed: false, content: '我有什麼天賦是能幫助別人的？' },
                        { id: 't20-3', type: 'action', title: '隨機善行', completed: false, content: '做一件不求回報的好事。' }
                    ]
                },
                {
                    day: 21,
                    title: '第三週回顧：校準',
                    description: '整合行動中的學習與反饋，校準你的方向，確信自己走在正確的道路上。',
                    state: 'locked',
                    tasks: [
                        { id: 't21-1', type: 'video', title: '與宇宙流動同步', completed: false, content: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
                        { id: 't21-2', type: 'reflection', title: '本週洞察', completed: false, content: '當你開始行動時，宇宙給了什麼回應？' },
                        { id: 't21-3', type: 'action', title: '願景修正', completed: false, content: '根據行動的反饋，微調你的目標。' }
                    ]
                },
                {
                    day: 22,
                    title: '顯化法則',
                    description: '你所關注的會擴大。學習有意識地運用吸引力法則，顯化你渴望的實相。',
                    state: 'locked',
                    tasks: [
                        { id: 't22-1', type: 'video', title: '吸引力法則的核心', completed: false, content: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
                        { id: 't22-2', type: 'reflection', title: '顯化阻礙', completed: false, content: '你有什麼信念在阻礙你的顯化？（如：我不配得）' },
                        { id: 't22-3', type: 'action', title: '下訂單', completed: false, content: '向宇宙清晰列出你的願望清單。' }
                    ]
                },
                {
                    day: 23,
                    title: '感恩的力量',
                    description: '感恩是宇宙中最高頻的能量，它能瞬間轉換心境，吸引更多美好進入生命。',
                    state: 'locked',
                    tasks: [
                        { id: 't23-1', type: 'video', title: '感恩是高頻能量', completed: false, content: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
                        { id: 't23-2', type: 'reflection', title: '感恩清單', completed: false, content: '列出 10 件你現在已經擁有的美好事物。' },
                        { id: 't23-3', type: 'action', title: '感恩冥想', completed: false, content: '感受心輪擴展，發送感謝給生命中的人事物。' }
                    ]
                },
                {
                    day: 24,
                    title: '靈性夥伴',
                    description: '你不是獨自一人。辨識並連結你的靈魂家族，在彼此的鏡像中共同成長。',
                    state: 'locked',
                    tasks: [
                        { id: 't24-1', type: 'video', title: '共時性與靈魂家族', completed: false, content: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
                        { id: 't24-2', type: 'reflection', title: '靈魂連結', completed: false, content: '誰是支持你成長的靈魂夥伴？' },
                        { id: 't24-3', type: 'action', title: '表達感謝', completed: false, content: '告訴一位朋友他對你的重要性。' }
                    ]
                },
                {
                    day: 25,
                    title: '創造願景板',
                    description: '將夢想視覺化。透過製作願景板，向潛意識植入清晰的目標圖像。',
                    state: 'locked',
                    tasks: [
                        { id: 't25-1', type: 'video', title: '視覺化的力量', completed: false, content: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
                        { id: 't25-2', type: 'reflection', title: '理想生活', completed: false, content: '閉上眼，看見 3 年後理想的自己。' },
                        { id: 't25-3', type: 'action', title: '製作願景板', completed: false, content: '蒐集圖片，拼貼出你的夢想生活（可用手機或實體）。' }
                    ]
                },
                {
                    day: 26,
                    title: '活在當下',
                    description: '力量就在當下。從過去的悔恨與未來的焦慮中收回能量，專注於此時此刻。',
                    state: 'locked',
                    tasks: [
                        { id: 't26-1', type: 'video', title: 'Power of Now', completed: false, content: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
                        { id: 't26-2', type: 'reflection', title: '念頭觀察', completed: false, content: '你今天有多少時間活在過去或未來？' },
                        { id: 't26-3', type: 'action', title: '正念飲食', completed: false, content: '專注地吃一頓飯，感受食物的味道、口感。' }
                    ]
                },
                {
                    day: 27,
                    title: '慶祝勝利',
                    description: '慶祝是對自己的肯定，也是對宇宙豐盛的接收。看見自己的成長與蛻變。',
                    state: 'locked',
                    tasks: [
                        { id: 't27-1', type: 'video', title: '慶祝是接收的頻率', completed: false, content: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
                        { id: 't27-2', type: 'reflection', title: '成長回顧', completed: false, content: '比較 Day 1 與現在的自己，你最大的改變是什麼？' },
                        { id: 't27-3', type: 'action', title: '寫信給自己', completed: false, content: '寫一封信給 28 天後的自己，為他打氣。' }
                    ]
                },
                {
                    day: 28,
                    title: '下一階段旅程',
                    description: '這不是結束，而是新的開始。帶著這 28 天的禮物，踏上下一階段的靈魂旅程。',
                    state: 'locked',
                    tasks: [
                        { id: 't28-1', type: 'video', title: '旅程的終點是新的起點', completed: false, content: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
                        { id: 't28-2', type: 'reflection', title: '未來展望', completed: false, content: '這 28 天的習慣，哪些你想繼續保持？' },
                        { id: 't28-3', type: 'action', title: '畢業儀式', completed: false, content: '給自己一個儀式感（點蠟燭、承諾），宣布第一階段旅程完成。' }
                    ]
                }
            ]
        }
    },
    {
        id: 'reg-002',
        imageColor: 'bg-purple-100 text-purple-800',
        title: '脈輪能量平衡與冥想實踐',
        tags: ['課程', '線上'],
        date: '2026/03/22 (六)',
        instructor: '李老師',
        time: '14:00 - 16:00',
        price: 1800,
        shareLink: 'https://soultrends.com/courses/chakra-meditation',
        detailUrl: '/courses/chakra-meditation',
        instructorId: 'rouan',
    },
    {
        id: 'reg-003',
        imageColor: 'bg-green-100 text-green-800',
        title: '塔羅牌初階:開啟你的直覺之眼',
        tags: ['課程', '實體'],
        date: '2026/04/05 (日)',
        instructor: '陳老師',
        time: '09:00 - 12:00',
        price: 2400,
        shareLink: 'https://soultrends.com/courses/tarot-beginner',
        detailUrl: '/courses/tarot-beginner',
        instructorId: 'lecturer-chen',
    },
    {
        id: 'reg-004',
        imageColor: 'bg-amber-100 text-amber-800',
        title: '星盤解讀進階:個人天賦與挑戰',
        tags: ['課程', '線上'],
        date: '2026/04/12 (日)',
        instructor: '林老師',
        time: '13:00 - 17:00',
        price: 0,
        shareLink: 'https://soultrends.com/courses/astrology-advanced',
        detailUrl: '/courses/astrology-advanced',
    },
    {
        id: 'reg-005',
        imageColor: 'bg-rose-100 text-rose-800',
        title: '水晶療癒入門:能量場的淨化與提升',
        tags: ['工作坊', '實體'],
        date: '2026/04/19 (日)',
        instructor: '張老師',
        time: '10:00 - 16:00',
        price: 2800,
        shareLink: 'https://soultrends.com/workshops/crystal-healing',
        detailUrl: '/workshops/crystal-healing',
    },
    {
        id: 'reg-006',
        imageColor: 'bg-indigo-100 text-indigo-800',
        title: '阿卡西紀錄解讀:連結宇宙智慧',
        tags: ['課程', '線上'],
        date: '2026/04/26 (日)',
        instructor: '吳老師',
        time: '19:00 - 21:00',
        price: 3200,
        shareLink: 'https://soultrends.com/courses/akashic-records',
        detailUrl: '/courses/akashic-records',
    },
    // 新增:套課販售
    {
        id: 'pkg-001',
        type: 'package',
        imageColor: 'bg-gradient-to-br from-purple-500 to-pink-500 text-white',
        title: '靈魂探索系列課程 (12堂)',
        tags: ['系列課', '9折優惠'],
        startDate: '2026/05/01',
        endDate: '2026/08/31',
        instructor: '王老師團隊',
        price: 32400,
        originalPrice: 36000,
        packageInfo: {
            totalSessions: 12,
            discount: '9折優惠',
            description: '包含靈魂藍圖、脈輪平衡、塔羅解讀等12堂完整課程'
        },
        shareLink: 'https://soultrends.com/packages/soul-exploration',
        detailUrl: '/packages/soul-exploration',
    },
    // 新增:循環預約
    {
        id: 'rec-001',
        type: 'recurring',
        imageColor: 'bg-gradient-to-br from-teal-400 to-cyan-500 text-white',
        title: '週三冥想練習',
        tags: ['定期課', '週例課'],
        instructor: '李老師',
        price: 800,
        recurringInfo: {
            frequency: 'weekly',
            dayOfWeek: '週三',
            time: '13:00 - 14:00',
            pricePerSession: 800,
            description: '每週三下午固定時間,帶領冥想練習'
        },
        shareLink: 'https://soultrends.com/recurring/wednesday-meditation',
        detailUrl: '/recurring/wednesday-meditation',
    },
    // 新增:購買學籍
    {
        id: 'mem-001',
        type: 'membership',
        imageColor: 'bg-gradient-to-br from-yellow-400 to-orange-500 text-white',
        title: 'VIP 全課程通行證 (季繳)',
        tags: ['VIP方案', '季繳半價'],
        membershipInfo: {
            planType: 'quarterly',
            duration: '3個月',
            benefits: ['所有線上課程無限觀看', 'VIP專屬課程', '優先報名權', '專屬社群'],
            description: '季繳享半價優惠,暢學所有課程'
        },
        validFrom: '2026/05/01',
        validUntil: '2026/07/31',
        instructor: '平台',
        price: 15000,
        originalPrice: 30000,
        shareLink: 'https://soultrends.com/membership/vip-quarterly',
        detailUrl: '/membership/vip-quarterly',
    },
    // 新增:課程抵用券
    {
        id: 'vou-001',
        type: 'voucher',
        imageColor: 'bg-gradient-to-br from-red-400 to-pink-500 text-white',
        title: '課程抵用券 10堂',
        tags: ['課程券', '3個月有效'],
        voucherInfo: {
            sessions: 10,
            pricePerSession: 1500,
            validityPeriod: '3個月',
            applicableCourses: ['所有單堂課程', '工作坊'],
            description: '預購10堂課,平均每堂只要1500元'
        },
        instructor: '平台',
        price: 15000,
        shareLink: 'https://soultrends.com/vouchers/10-sessions',
        detailUrl: '/vouchers/10-sessions',
    },
];

export const FREE_COURSES: Course[] = [
    // [STRATEGY PIVOT] 3-Day Mini Course (Lead Magnet)
    {
        id: 'mini-001',
        imageColor: 'bg-emerald-100 text-emerald-800',
        title: '印記溯源：3天迷你體驗旅程',
        tags: ['免費體驗', '入門必修', '四大籃子'],
        date: '隨時開始',
        duration: '3 天',
        instructor: '王老師',
        price: 0,
        category: '靈性成長',
        shareLink: 'https://soultrends.com/courses/soul-force-mini',
        detailUrl: '/courses/soul-force-mini',
        instructorId: 'yingtong',
        description: `感覺人生總是在重複同樣的模式嗎？這可能不是你的錯，而是「印記」在作用。

這堂 3 天的免費迷你音頻課，將帶你：
Day 1: 認識「四大籃子」理論，看見命運重複的根源。
Day 2: 繪製「疼痛履歷表」，找出導致身體不適的印記起源與演變。
Day 3: 找回改寫劇本的力量，準備好迎接真正的蛻變。

這是進入深層靈魂工作的最佳起點。`,
        quest: {
            title: '3天迷你體驗旅程',
            description: '每天10分鐘，開始你的印記溯源之旅。',
            totalDays: 3,
            days: [
                {
                    day: 1,
                    title: '為什麼你總是重複同樣的命運？',
                    description: '認識「四大籃子」，看見印記。',
                    state: 'available',
                    tasks: [
                        { id: 'f1-1', type: 'video', title: '導論：命運的原始程式碼', completed: false, content: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
                        { id: 'f1-2', type: 'reflection', title: '印記檢測', completed: false, content: '你的哪一個籃子受傷了？\n1. 受孕期\n2. 懷孕期\n3. 分娩期\n4. 出生後六小時' }
                    ]
                },
                {
                    day: 2,
                    title: '身體記得一切',
                    description: '追溯印記的生理地圖。',
                    state: 'locked',
                    tasks: [
                        { id: 'f2-1', type: 'video', title: '細胞記憶溯源導引', completed: false, content: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
                        { id: 'f2-2', type: 'action', title: '建立疼痛履歷表', completed: false, content: '1. 定位：指出不舒服的部位。\n2. 回溯：第一次出現是幾歲？發生什麼事？\n3. 演變：它如何隨時間變化？' }
                    ]
                },
                {
                    day: 3,
                    title: '下載你的新版本',
                    description: '啟動改寫劇本的力量。',
                    state: 'locked',
                    tasks: [
                        { id: 'f3-1', type: 'video', title: '未來的邀請', completed: false, content: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
                        { id: 'f3-2', type: 'action', title: '領取完整旅程', completed: false, content: '點擊下方連結，報名「28天靈魂喚醒旅程」付費工作坊。' }
                    ]
                }
            ]
        }
    },
];
