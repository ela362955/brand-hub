/**
 * 靈魂根源多維度測驗 - 完整數據庫
 * 包含45題問題、五大元素、三大子維度、20種靈魂角色與祝福語
 * 
 * 元素名稱：赤鷹(Fire)、風語(Wind)、玄鹿(Wood)、雷角(Thunder)、星狐(Star)
 * 子維度：自我覺醒、社會影響、創新能力
 */

export type Element = 'red_eagle' | 'wind_voice' | 'mystic_deer' | 'thunder_horn' | 'star_fox';
export type SubMetric = 'self_awakening' | 'social_impact' | 'innovation';
export type RoleId = 
  | 'king_of_action' | 'inventor' | 'challenger' | 'family_mission'
  | 'resonator' | 'creative_expressor' | 'soul_navigator' | 'soul_traveler'
  | 'explorer' | 'spiritual_mentor' | 'protector' | 'innovator'
  | 'change_maker' | 'transformer' | 'emotional_soother' | 'spiritual_anchor'
  | 'empathic_guide' | 'sensory_traveler' | 'connector' | 'stabilizer';

export interface Question {
  id: number;
  text: string;
  element: Element;
  subMetric: SubMetric;
  primaryRole: RoleId; // 新增：主要對應角色
}

export interface Role {
  id: RoleId;
  name: string;
  full_name: string;
  element: Element;
  primary_subdimension: SubMetric;
  blessing: string;
  description: string;
  icon: string;
}

export interface QuizResult {
  answers: number[];
  elements: Record<Element, number>;
  subMetrics: Record<SubMetric, number>;
  dominantElement: Element;
  dominantSubMetric: SubMetric;
  roleId: RoleId;
  roleName: string;
  blessing: string;
  timestamp: number;
  roleScores?: Record<RoleId, number>; // 新增：角色得分詳情
}

// 元素名稱映射
export const ELEMENT_NAMES: Record<Element, { chinese: string; english: string; emoji: string }> = {
  red_eagle: { chinese: '赤鷹', english: 'Red Eagle', emoji: '🔥' },
  wind_voice: { chinese: '風語', english: 'Wind Voice', emoji: '🌬' },
  mystic_deer: { chinese: '玄鹿', english: 'Mystic Deer', emoji: '🌿' },
  thunder_horn: { chinese: '雷角', english: 'Thunder Horn', emoji: '⚡' },
  star_fox: { chinese: '星狐', english: 'Star Fox', emoji: '🌏' }
};

// 子維度名稱映射
export const SUBDIMENSION_NAMES: Record<SubMetric, { chinese: string; english: string }> = {
  self_awakening: { chinese: '自我覺醒', english: 'Self-Awakening' },
  social_impact: { chinese: '社會影響', english: 'Social Impact' },
  innovation: { chinese: '創新能力', english: 'Innovation' }
};

// 10組靈魂對立關係表 (Role A vs Role B)
// 當用戶對 Role A 的問題選 1分 (完全不符) 時，Role B 獲得加分
export const OPPOSITE_PAIRS: Record<RoleId, RoleId> = {
  // Group 1: 變動 vs 穩定
  king_of_action: 'stabilizer',
  stabilizer: 'king_of_action',
  
  // Group 2: 冒險 vs 安全
  challenger: 'protector',
  protector: 'challenger',
  
  // Group 3: 革新 vs 傳承
  innovator: 'family_mission',
  family_mission: 'innovator',
  
  // Group 4: 邏輯 vs 情感
  inventor: 'emotional_soother',
  emotional_soother: 'inventor',
  
  // Group 5: 表達 vs 傾聽
  creative_expressor: 'resonator',
  resonator: 'creative_expressor',
  
  // Group 6: 外在革命 vs 內在支柱
  change_maker: 'spiritual_anchor',
  spiritual_anchor: 'change_maker',
  
  // Group 7: 未來 vs 當下
  soul_navigator: 'sensory_traveler',
  sensory_traveler: 'soul_navigator',
  
  // Group 8: 全知 vs 未知
  spiritual_mentor: 'explorer',
  explorer: 'spiritual_mentor',
  
  // Group 9: 破壞重生 vs 和諧連結
  transformer: 'connector',
  connector: 'transformer',
  
  // Group 10: 自由流浪 vs 深度指引
  soul_traveler: 'empathic_guide',
  empathic_guide: 'soul_traveler'
};

// 45題問題 - 更新元素名稱與主要角色映射
export const QUESTIONS: Question[] = [
  // Red Eagle (赤鷹) - 1-9
  { id: 1, text: '我喜歡主動開啟新的冒險與挑戰', element: 'red_eagle', subMetric: 'self_awakening', primaryRole: 'challenger' },
  { id: 2, text: '我能夠激勵他人採取行動', element: 'red_eagle', subMetric: 'social_impact', primaryRole: 'king_of_action' },
  { id: 3, text: '我經常想到創新的解決方案', element: 'red_eagle', subMetric: 'innovation', primaryRole: 'inventor' },
  { id: 4, text: '我充滿熱情與活力', element: 'red_eagle', subMetric: 'self_awakening', primaryRole: 'challenger' },
  { id: 5, text: '我喜歡帶領團隊完成目標', element: 'red_eagle', subMetric: 'social_impact', primaryRole: 'king_of_action' },
  { id: 6, text: '我敢於打破常規', element: 'red_eagle', subMetric: 'innovation', primaryRole: 'inventor' },
  { id: 7, text: '我對生活充滿熱忱', element: 'red_eagle', subMetric: 'self_awakening', primaryRole: 'soul_navigator' },
  { id: 8, text: '我能激發他人的潛能', element: 'red_eagle', subMetric: 'social_impact', primaryRole: 'soul_navigator' },
  { id: 9, text: '我喜歡嘗試新的方法', element: 'red_eagle', subMetric: 'innovation', primaryRole: 'creative_expressor' },

  // Wind Voice (風語) - 10-18
  { id: 10, text: '我善於傾聽與理解他人的感受', element: 'wind_voice', subMetric: 'self_awakening', primaryRole: 'resonator' },
  { id: 11, text: '我能與他人建立深層的情感連結', element: 'wind_voice', subMetric: 'social_impact', primaryRole: 'connector' },
  { id: 12, text: '我能創意地表達自己的想法', element: 'wind_voice', subMetric: 'innovation', primaryRole: 'creative_expressor' }, // Cross-element mapping
  { id: 13, text: '我對藝術與美有深刻的感受', element: 'wind_voice', subMetric: 'self_awakening', primaryRole: 'sensory_traveler' }, // Cross-element mapping
  { id: 14, text: '我喜歡與他人分享情感', element: 'wind_voice', subMetric: 'social_impact', primaryRole: 'connector' },
  { id: 15, text: '我能用不同的方式表達創意', element: 'wind_voice', subMetric: 'innovation', primaryRole: 'transformer' },
  { id: 16, text: '我能感受到他人的情緒變化', element: 'wind_voice', subMetric: 'self_awakening', primaryRole: 'emotional_soother' }, // Cross-element mapping
  { id: 17, text: '我能療癒他人的心靈', element: 'wind_voice', subMetric: 'social_impact', primaryRole: 'emotional_soother' }, // Cross-element mapping
  { id: 18, text: '我經常有創意的想法', element: 'wind_voice', subMetric: 'innovation', primaryRole: 'transformer' },

  // Mystic Deer (玄鹿) - 19-27
  { id: 19, text: '我對自己的信念堅定不移', element: 'mystic_deer', subMetric: 'self_awakening', primaryRole: 'spiritual_anchor' },
  { id: 20, text: '我能為他人提供穩定的支持', element: 'mystic_deer', subMetric: 'social_impact', primaryRole: 'protector' },
  { id: 21, text: '我能看到長期的可能性', element: 'mystic_deer', subMetric: 'innovation', primaryRole: 'empathic_guide' },
  { id: 22, text: '我有強大的內在力量', element: 'mystic_deer', subMetric: 'self_awakening', primaryRole: 'spiritual_anchor' },
  { id: 23, text: '我喜歡照顧與保護他人', element: 'mystic_deer', subMetric: 'social_impact', primaryRole: 'protector' },
  { id: 24, text: '我能規劃未來的方向', element: 'mystic_deer', subMetric: 'innovation', primaryRole: 'family_mission' },
  { id: 25, text: '我對自己的目標很清楚', element: 'mystic_deer', subMetric: 'self_awakening', primaryRole: 'family_mission' },
  { id: 26, text: '我能成為他人的依靠', element: 'mystic_deer', subMetric: 'social_impact', primaryRole: 'spiritual_anchor' },
  { id: 27, text: '我能提出具有遠見的想法', element: 'mystic_deer', subMetric: 'innovation', primaryRole: 'empathic_guide' },

  // Thunder Horn (雷角) - 28-36
  { id: 28, text: '我喜歡探索新的地方與經驗', element: 'thunder_horn', subMetric: 'self_awakening', primaryRole: 'soul_traveler' }, // Cross-element mapping
  { id: 29, text: '我能帶給他人新的視角', element: 'thunder_horn', subMetric: 'social_impact', primaryRole: 'spiritual_mentor' }, // Cross-element mapping
  { id: 30, text: '我對世界充滿好奇心', element: 'thunder_horn', subMetric: 'innovation', primaryRole: 'innovator' },
  { id: 31, text: '我能感受到生活的美好', element: 'thunder_horn', subMetric: 'self_awakening', primaryRole: 'sensory_traveler' }, // Cross-element mapping
  { id: 32, text: '我能幫助他人發現新的可能', element: 'thunder_horn', subMetric: 'social_impact', primaryRole: 'change_maker' },
  { id: 33, text: '我喜歡嘗試新的體驗', element: 'thunder_horn', subMetric: 'innovation', primaryRole: 'innovator' },
  { id: 34, text: '我對生活充滿感謝', element: 'thunder_horn', subMetric: 'self_awakening', primaryRole: 'soul_traveler' }, // Cross-element mapping
  { id: 35, text: '我能為他人帶來新的機會', element: 'thunder_horn', subMetric: 'social_impact', primaryRole: 'change_maker' },
  { id: 36, text: '我能創造新的可能性', element: 'thunder_horn', subMetric: 'innovation', primaryRole: 'innovator' },

  // Star Fox (星狐) - 37-45
  { id: 37, text: '我能快速適應變化', element: 'star_fox', subMetric: 'self_awakening', primaryRole: 'explorer' },
  { id: 38, text: '我能推動他人進行改變', element: 'star_fox', subMetric: 'social_impact', primaryRole: 'spiritual_mentor' },
  { id: 39, text: '我能想到革命性的想法', element: 'star_fox', subMetric: 'innovation', primaryRole: 'spiritual_mentor' },
  { id: 40, text: '我能從困難中學習與成長', element: 'star_fox', subMetric: 'self_awakening', primaryRole: 'stabilizer' },
  { id: 41, text: '我能激勵他人接受改變', element: 'star_fox', subMetric: 'social_impact', primaryRole: 'change_maker' }, // Cross-element mapping
  { id: 42, text: '我能創造突破性的解決方案', element: 'star_fox', subMetric: 'innovation', primaryRole: 'spiritual_mentor' },
  { id: 43, text: '我能快速轉變自己的想法', element: 'star_fox', subMetric: 'self_awakening', primaryRole: 'explorer' },
  { id: 44, text: '我能帶領他人進行轉變', element: 'star_fox', subMetric: 'social_impact', primaryRole: 'stabilizer' },
  { id: 45, text: '我能想到全新的可能性', element: 'star_fox', subMetric: 'innovation', primaryRole: 'sensory_traveler' },
];

// 20種靈魂角色 - 完整定義
export const ROLES: Record<RoleId, Role> = {
  king_of_action: {
    id: 'king_of_action',
    name: '王者行動',
    full_name: '王者行動（強大領袖型）',
    element: 'red_eagle',
    primary_subdimension: 'social_impact',
    blessing: '你是天生的引領者，靈魂自帶榮耀與行動的光芒。當你懷疑自己時，請記得：你不是為了證明，而是為了創造。',
    description: '行動力超群的領袖，能夠激發團隊的潛能，帶領眾人邁向成功。',
    icon: '/images/archetypes/12_王者行動.png',
  },
  challenger: {
    id: 'challenger',
    name: '挑戰者',
    full_name: '挑戰者（突破極限型）',
    element: 'red_eagle',
    primary_subdimension: 'social_impact',
    blessing: '你，是為了突破極限而來的靈魂。請記得，真正的力量，不是燃燒殆盡的那一刻，而是你知道什麼時候該收、什麼時候該衝。',
    description: '不懼困難的勇士，透過不斷的挑戰來超越自我，激勵他人勇敢前行。',
    icon: '/images/archetypes/13_挑戰者.png',
  },
  soul_traveler: {
    id: 'soul_traveler',
    name: '靈魂旅人',
    full_name: '靈魂旅人（自由探索型）',
    element: 'thunder_horn',
    primary_subdimension: 'self_awakening',
    blessing: '流浪不是為了逃避，而是為了尋找回家的路。你的靈魂，屬於星辰大海。',
    description: '自由的靈魂，喜歡探索世界，體驗不同的文化與生活方式。',
    icon: '/images/archetypes/03_靈魂旅人.png',
  },
  creative_expressor: {
    id: 'creative_expressor',
    name: '創意表達者',
    full_name: '創意表達者（靈感流動型）',
    element: 'thunder_horn',
    primary_subdimension: 'innovation',
    blessing: '靈魂的創作不需要證明。你的表達，就是最美的藝術。',
    description: '藝術家氣質，能用創意與美來表達內心世界，感動他人。',
    icon: '/images/archetypes/05_創意表達者.png',
  },
  resonator: {
    id: 'resonator',
    name: '共鳴者',
    full_name: '共鳴者（深具影響力的表達者）',
    element: 'wind_voice',
    primary_subdimension: 'social_impact',
    blessing: '你的存在，像一面溫柔的鏡子。你總是默默地，讓人與人之間不再有距離。',
    description: '深度的傾聽者，能與他人產生深層的情感共鳴與連結。',
    icon: '/images/archetypes/07_共鳴者.png',
  },
  connector: {
    id: 'connector',
    name: '連結協調者',
    full_name: '連結協調者（橋樑搭建型）',
    element: 'wind_voice',
    primary_subdimension: 'social_impact',
    blessing: '你是人與人之間的橋樑。你的存在，讓分離的世界重新連結在一起。',
    description: '善於溝通協調，能連結不同的人群與資源，創造合作機會。',
    icon: '/images/archetypes/18_連結協調者.png',
  },
  emotional_soother: {
    id: 'emotional_soother',
    name: '情感安撫者',
    full_name: '情感安撫者（溫柔療癒型）',
    element: 'mystic_deer',
    primary_subdimension: 'self_awakening',
    blessing: '你的溫柔不是軟弱，而是最強大的力量。你的擁抱，能融化世間最冰冷的牆。',
    description: '具有強大的同理心，能安撫他人的情緒，帶來平靜。',
    icon: '/images/archetypes/16_情感安撫者.png',
  },
  spiritual_anchor: {
    id: 'spiritual_anchor',
    name: '心靈依靠者',
    full_name: '心靈依靠者（穩定支持型）',
    element: 'mystic_deer',
    primary_subdimension: 'self_awakening',
    blessing: '你是風雨中的燈塔。只要你在，大家就感到安心。請相信你穩定的力量。',
    description: '穩重可靠，能成為他人的心靈支柱與依靠。',
    icon: '/images/archetypes/19_心靈依靠者.png',
  },
  protector: {
    id: 'protector',
    name: '庇護者',
    full_name: '庇護者（守護力量型）',
    element: 'mystic_deer',
    primary_subdimension: 'social_impact',
    blessing: '你的愛是堅不可摧的盾牌。但請記得，守護別人的同時，也要守護你自己。',
    description: '強大的守護者，能保護他人免受傷害，提供安全感。',
    icon: '/images/archetypes/08_庇護者.png',
  },
  family_mission: {
    id: 'family_mission',
    name: '家族使命者',
    full_name: '家族使命者（受家族影響的突破者）',
    element: 'mystic_deer',
    primary_subdimension: 'social_impact',
    blessing: '你，是為了帶著家族的靈魂走出新道路的人。你不需要對誰交代你的人生。你走在屬於自己的路上，已經為整個家族，創造了新的可能。',
    description: '承載著家族或社群使命的人，用責任與愛來連結世代。',
    icon: '/images/archetypes/10_家族使命者.png',
  },
  empathic_guide: {
    id: 'empathic_guide',
    name: '共感指引者',
    full_name: '共感指引者（直覺敏銳型）',
    element: 'wind_voice',
    primary_subdimension: 'innovation',
    blessing: '你的直覺是上天的禮物。當你連結他人的心，你也連結了整個宇宙。',
    description: '直覺敏銳，能感同身受地指引他人走出迷惘。',
    icon: '/images/archetypes/06_共感指引者.png',
  },
  spiritual_mentor: {
    id: 'spiritual_mentor',
    name: '精神導師',
    full_name: '精神導師（智慧傳承型）',
    element: 'star_fox',
    primary_subdimension: 'social_impact',
    blessing: '你的智慧不是來自書本，而是來自靈魂深處的記憶。相信你的聲音，它能喚醒沉睡的靈魂。',
    description: '擁有深邃的智慧，能啟發他人的靈性成長與覺醒。',
    icon: '/images/archetypes/14_精神導師.png',
  },
  stabilizer: {
    id: 'stabilizer',
    name: '安定者',
    full_name: '安定者（秩序維護型）',
    element: 'star_fox',
    primary_subdimension: 'self_awakening',
    blessing: '在混亂的世界裡，你的秩序是珍貴的禮物。你的堅持，守護了最重要的價值。',
    description: '重視秩序與穩定，能建立系統與規則，讓事物運作順暢。',
    icon: '/images/archetypes/15_安定者.png',
  },
  sensory_traveler: {
    id: 'sensory_traveler',
    name: '感知旅行者',
    full_name: '感知旅行者（細膩體驗型）',
    element: 'wind_voice',
    primary_subdimension: 'self_awakening',
    blessing: '世界是一本書，而你是最細膩的讀者。你的每一個感受，都是靈魂的養分。',
    description: '對感官體驗極為敏銳，能從細微處發現生活的美好。',
    icon: '/images/archetypes/17_感知旅行者.png',
  },
  explorer: {
    id: 'explorer',
    name: '探索者',
    full_name: '探索者（內在成長型）',
    element: 'star_fox',
    primary_subdimension: 'self_awakening',
    blessing: '你的好奇心是通往真理的鑰匙。不要害怕迷路，因為每一次迷路，都是為了發現新的風景。',
    description: '對未知充滿好奇，不斷探索內在與外在的世界，尋求真理。',
    icon: '/images/archetypes/04_探索者.png',
  },
  transformer: {
    id: 'transformer',
    name: '蛻變者',
    full_name: '蛻變者（轉化能量型）',
    element: 'thunder_horn',
    primary_subdimension: 'innovation',
    blessing: '每一次的破碎，都是為了更完美的重生。你的靈魂，是鳳凰涅槃的見證。',
    description: '能將負面能量轉化為正面力量，幫助他人走出困境。',
    icon: '/images/archetypes/09_蛻變者.png',
  },
  change_maker: {
    id: 'change_maker',
    name: '變革者',
    full_name: '變革者（推動改變型）',
    element: 'thunder_horn',
    primary_subdimension: 'social_impact',
    blessing: '改變世界不是一句口號，而是你靈魂的本能。你的勇氣，將點燃無數人的希望。',
    description: '熱衷於社會變革，致力於創造更美好的世界。',
    icon: '/images/archetypes/20_蛻變者.png', // Note: Using 20_蛻變者 for 變革者 as per previous logic
  },
  innovator: {
    id: 'innovator',
    name: '開創者',
    full_name: '開創者（新局面的創造者）',
    element: 'star_fox',
    primary_subdimension: 'innovation',
    blessing: '你是為了打破舊有框架而來的。不要害怕與眾不同，因為你的不同，正是世界需要的禮物。',
    description: '具有前瞻性的眼光，能開創新的局面與機會。',
    icon: '/images/archetypes/02_開創者.png',
  },
  inventor: {
    id: 'inventor',
    name: '發明者',
    full_name: '發明者（開拓新世界）',
    element: 'red_eagle',
    primary_subdimension: 'innovation',
    blessing: '你是來開創新世界的靈魂。你不是為了被理解而活，而是為了引領人類看見不一樣的未來。',
    description: '創造者，用想像力與技能來發明未來，改變世界。',
    icon: '/images/archetypes/11_發明者.png',
  },
  soul_navigator: {
    id: 'soul_navigator',
    name: '靈魂領航者',
    full_name: '靈魂領航者（指引方向型）',
    element: 'red_eagle',
    primary_subdimension: 'self_awakening',
    blessing: '你不需要知道所有的答案，你只需要相信你的直覺。你的心，就是最好的羅盤。',
    description: '天生的導師，能指引他人找到人生的方向與意義。',
    icon: '/images/archetypes/01_靈魂領航者.png',
  },
};
