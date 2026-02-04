
export interface Course {
    id: string | number;
    title: string;
    type: string;
    price: number;
    image: string;
    rating: number;
    reviewCount: number;
}

export interface Lecturer {
    id: string;
    name: string;
    title: string;
    slogan: string;
    avatar: string;
    cover: string;
    tags: string[];
    desc: string; // Short description for list view
    bio: string;  // Detailed intro for detail view
    detail: string; // Markdown content
    stats: {
        students: number;
        courses: number;
        rating: number;
        reviews: number;
    };
    social: {
        web?: string;
        fb?: string;
        ig?: string;
        yt?: string;
    };
    courses: Course[];
}

export const LECTURERS: Lecturer[] = [
    {
        id: 'L001',
        name: '映彤',
        title: '靈魂煉金師',
        slogan: '當靈魂被聽見，世界也開始回應',
        avatar: '/images/lecturers/yingtong.png',
        cover: '/images/lecturer-cover-01.jpg', // Placeholder
        tags: ['靈魂藍圖', '幸福覺醒', '落地陪跑'],
        desc: '以「靈魂藍圖 × 情緒覺察 × 現實行動」為核心，協助個案從內在混亂中重新看見自己，並把覺醒真正活進生活。',
        bio: '嗨！我是映彤～ 陪你在靈魂、事業與家庭間找到「愛與豐盛的平衡點」。從靈魂屬性測驗開始，讓你並看見靈魂的藍圖。再透過大地光語、孟婆豫能量飾品、聆心之聲牌卡桌遊，穩定身心頻率。最後在「原始靈・內在探索」中，找回幸福小女人，讓愛回到日常。',
        detail: `
### 關於我
當靈魂被聽見，世界也開始回應。

我致力於協助你聽見內在的聲音，解開靈魂的枷鎖。這不僅僅是一次諮詢，更是一場生命的重整與綻放。

### 核心服務與陪伴
我們如何陪你轉變？

**1. 靈魂屬性測驗：看見本質**
透過 20 種靈魂角色與九維度圖譜，幫助你看見靈魂現狀與能量阻塞，找到適合的行動方向。

**2. 大地光語 × 孟婆豫：校準頻率，落地豐盛**
以光語頻率與能量飾品共振，協助釋放壓力、轉化能量，讓靈魂願望能被承載與顯化。

**3. 聆心之聲桌遊：延伸愛的循環**
以桌遊、卡牌與故事，引導孩子與家人學會情緒表達與自我肯定，讓愛在家庭中持續流動。

**4. 原始靈探索：深入覺醒**
以一對一的深度引導，整合靈魂角色、核心天賦與生命任務，幫助你理解靈魂藍圖與行動節奏。
        `,
        stats: {
            students: 888,
            courses: 3,
            rating: 5.0,
            reviews: 120
        },
        social: {
            web: 'https://mirror-crown.com',
            fb: '#',
            ig: '#'
        },
        courses: [
            { id: 'c1', title: '靈魂屬性測驗', type: 'Assessment', price: 600, image: '/images/course-soul-test.jpg', rating: 4.9, reviewCount: 300 },
            { id: 'c2', title: '靈魂調整陪跑', type: 'Mentorship', price: 8888, image: '/images/course-mentorship.jpg', rating: 5.0, reviewCount: 50 },
            { id: 'c3', title: '聆心之聲套組', type: 'Product', price: 6800, image: '/images/course-game-set.jpg', rating: 4.8, reviewCount: 120 }
        ]
    },
    {
        id: 'L002',
        name: '崴哥',
        title: '語斷師',
        slogan: '精準直指核心，重塑生命結構',
        avatar: '/images/lecturers/waige.png',
        cover: '/images/lecturer-cover-02.jpg',
        tags: ['命理結構', '空間風水', '身體能量'],
        desc: '命理 × 風水 × 身體能量整合校準者。以「結構」為核心，重視三者同步校準，不只看問題，而是提供可執行的修正方向，幫你把人生調回正軌。',
        bio: '我看的不只是命盤，而是你生命結構的「骨架」。當結構正了，運勢自然暢通。結合命理、空間風水與身體能量，我提供的是整體的生命校準方案。',
        detail: `
### 服務理念
生命像是一棟房子，命理是藍圖，身體是地基，風水是裝潢。

大多數人只在意裝潢漂不漂亮（運氣好不好），卻忽略了地基穩不穩（身體能量）與藍圖適不適合（命理結構）。

我的工作，就是幫你把這三者重新對齊。
        `,
        stats: {
            students: 1500,
            courses: 2,
            rating: 4.9,
            reviews: 450
        },
        social: {},
        courses: [
            { id: 'w1', title: '生命結構校準諮詢', type: 'Consultation', price: 5000, image: '/images/course-structure.jpg', rating: 5.0, reviewCount: 200 }
        ]
    },
    {
        id: 'L003',
        name: '白高',
        title: '企業整合導師',
        slogan: '說得清楚，是一種慈悲',
        avatar: '/images/lecturers/baigao.png',
        cover: '/images/lecturer-cover-03.jpg',
        tags: ['幸福溝通', '影響力表達', '團隊整合'],
        desc: '相信「說得清楚，是一種慈悲」。透過演講結構與溝通心法，協助講師、主管與創作者重建自我價值、關係與影響力。',
        bio: '在企業與團隊中，最大的成本往往來自於「溝通耗損」。我協助個人與組織建立清晰的溝通架構，讓每一次表達都能創造價值，讓每一段關係都能建立在理解之上。',
        detail: `
### 核心價值
溝通不只是說話的技巧，而是思維的展現。

透過系統化的溝通心法，我協助你：
- 釐清思維邏輯
- 精準表達意圖
- 建立深度連結
        `,
        stats: {
            students: 3000,
            courses: 4,
            rating: 4.8,
            reviews: 600
        },
        social: {},
        courses: []
    },
    {
        id: 'L004',
        name: '語蓁',
        title: '照顧與家庭陪伴導師',
        slogan: '溫柔不是退讓，而是一種深層的力量',
        avatar: '/images/yuzhen.jpg',
        cover: '/images/lecturer-cover-04.jpg',
        tags: ['家庭照顧', '情緒陪談', '東方能量'],
        desc: '溫柔不是退讓，而是一種深層的力量。從真實生活出發，讓照顧與關係不再是耗竭，而是回到彼此支持的平衡狀態。',
        bio: '長期的家庭照顧往往讓人心力交瘁。我經歷過，所以我懂。我結合東方能量智慧與情緒陪談，協助你在照顧他人的同時，也懂得照顧自己。',
        detail: `
### 陪伴哲學
照顧是一條漫長的路，你不需要一個人走。

我的服務致力於：
- 家庭關係修復
- 照顧者身心支持
- 居家能量平衡
        `,
        stats: {
            students: 600,
            courses: 2,
            rating: 4.9,
            reviews: 150
        },
        social: {},
        courses: []
    },
    {
        id: 'L005',
        name: '炫聿',
        title: '專注力引導者',
        slogan: '即使不完美，也能活出力量',
        avatar: '/images/xuanyu.jpg',
        cover: '/images/lecturer-cover-05.jpg',
        tags: ['親子成長', '專注力重建', '行動力陪跑'],
        desc: '結合真實生命經驗，陪伴個案從挫折中長出行動力，讓改變不只停在理解，而能一步步前進。即使不完美，也能活出力量。',
        bio: '專注力不僅是學習的關鍵，更是生活的力量。我透過獨特的引導方式，協助孩子與成人找回內在的專注核心，將混亂轉化為前進的動力。',
        detail: `
### 引導特色
專注力不是逼出來的，而是引導出來的。

我們將一起練習：
- 覺察分心機制
- 建立微習慣
- 強化行動神經迴路
        `,
        stats: {
            students: 400,
            courses: 1,
            rating: 4.8,
            reviews: 80
        },
        social: {},
        courses: []
    },
    {
        id: 'L006',
        name: '韋暄',
        title: '頻率校準導師',
        slogan: '讓頻率回到對的位置',
        avatar: '/images/lecturers/weixuan.png',
        cover: '/images/lecturer-cover-06.jpg',
        tags: ['能量清理', '居家包套', '頻率穩定'],
        desc: '不是補能量，而是讓頻率回到對的位置。強調溫和、連續、可被生活吸收的能量方式，避免依賴，重視長期穩定。',
        bio: '能量不需要依賴外力強補，而是要學會自我校準。我提供溫和且落地的頻率調整方案，讓你在日常生活中也能保持清澈與穩定。',
        detail: `
### 校準心法
穩定的頻率，是創造豐盛的基礎。

透過居家包套與個人清理，我們協助你：
- 清理環境雜訊
- 穩定自身氣場
- 建立防護結界
        `,
        stats: {
            students: 550,
            courses: 3,
            rating: 4.9,
            reviews: 130
        },
        social: {},
        courses: []
    },
    {
        id: 'L007',
        name: '歐陽柔安',
        title: '光頻引導者',
        slogan: '用音樂，讓靈魂記起自己是誰',
        avatar: '/images/rouan.jpg',
        cover: '/images/lecturer-cover-01.jpg',
        tags: ['音樂療癒', '成就感重建', '光頻體驗', '靈魂藍圖'],
        desc: '用音樂，讓靈魂記起自己是誰。透過聲音與旋律，引導個案回到內在節奏，讓成就感不再來自比較，而來自真實共鳴。',
        bio: '透過聲音與旋律，引導個案回到內在節奏，讓成就感不再來自比較，而來自真實共鳴。擁有 10 年以上的靈性諮詢經驗，協助超過 1,200 位個案找回生命力量。',
        detail: `
### 我的靈魂旅程
從小我就對聲音特別敏感，而在經歷了一場瀕死體驗後，我開始聽見了來自宇宙的頻率。那一刻起，我明白不僅僅是為了聆聽，更是為了傳遞。

### 核心服務
我提供的服務不只是單純的諮詢，而是一場深度的靈魂對話。透過特有的光頻共振技術，我們將一起：
- 清理深層創傷印記
- 重建內在安全感
- 啟動天賦潛能

### 給學員的一句話
「你原本就是完整的，不需要向外尋求，只需要向內憶起。」
        `,
        stats: {
            students: 1248,
            courses: 5,
            rating: 4.9,
            reviews: 320
        },
        social: {
            web: 'https://soultrends.io',
            fb: 'https://facebook.com',
            ig: 'https://instagram.com',
            yt: 'https://youtube.com'
        },
        courses: [
            { id: 1, title: '靈魂藍圖解讀 Lv.1', type: 'Online Course', price: 3600, image: '/images/course-blueprint.jpg', rating: 4.9, reviewCount: 88 },
            { id: 2, title: '高維顯化法則', type: 'Workshop', price: 8800, image: '/images/course-manifest.jpg', rating: 5.0, reviewCount: 45 },
            { id: 3, title: '七脈輪淨化冥想', type: 'Audio', price: 500, image: '/images/course-chakra.jpg', rating: 4.8, reviewCount: 156 }
        ]
    }
];
