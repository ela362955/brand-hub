/**
 * 20個靈魂角色的詳細特質描述
 * 包含：特質、痛點、爽點、癢點
 */

export interface RoleDetail {
  roleId: string;
  traits: string;
  painPoints: string[];
  delightPoints: string[];
  itchPoints: string[];
}

export const ROLE_DETAILS: Record<string, RoleDetail> = {
  king_of_action: {
    roleId: 'king_of_action',
    traits: '天生的領袖，決斷力強，能快速做出決定並帶領團隊執行。你充滿自信和魅力，能激勵身邊的人採取行動。',
    painPoints: [
      '容易因為急於求成而忽視細節，導致執行過程中出現漏洞',
      '難以接受他人的質疑或反對意見，容易陷入固執',
      '過度關注結果，忽視團隊成員的感受和需求',
      '容易因為高期望而對自己和他人施加過大壓力'
    ],
    delightPoints: [
      '看到團隊因為你的領導而取得成功時的成就感',
      '能夠快速做決定，不被瑣碎的事情困擾',
      '擁有強大的執行力，能將想法轉化為現實',
      '被他人信任和追隨的感覺'
    ],
    itchPoints: [
      '想要更好地理解團隊成員的想法和感受',
      '希望能在保持決斷力的同時，也能聆聽不同的聲音',
      '想要學習如何在快速行動和深思熟慮之間找到平衡'
    ]
  },
  inventor: {
    roleId: 'inventor',
    traits: '創新的先驅者，擁有獨特的視角和前瞻性思維。你不滿足於現狀，總是在尋找新的可能性和突破口。',
    painPoints: [
      '創意想法眾多，但執行力不足，導致很多想法無法實現',
      '容易被新的想法吸引而放棄原來的項目',
      '他人往往難以理解你的創新思維，感到孤獨',
      '過度追求完美的創新，導致項目無法及時推出'
    ],
    delightPoints: [
      '看到你的創新想法被採納並改變世界時的喜悅',
      '擁有獨特的視角，能看到他人看不到的機會',
      '不斷探索新領域，生活充滿驚喜和挑戰',
      '被認可為創新者和先驅者'
    ],
    itchPoints: [
      '想要提高執行力，將更多創意想法變成現實',
      '希望能找到志同道合的人，一起推動創新',
      '想要學習如何在創新和實用性之間找到平衡'
    ]
  },
  challenger: {
    roleId: 'challenger',
    traits: '勇敢的戰士，不懼困難和挑戰。你喜歡在逆境中成長，每一次的挑戰都是你展現實力的機會。',
    painPoints: [
      '容易陷入自我挑戰的陷阱，不知道何時該放手',
      '過度追求刺激和挑戰，導致生活缺乏穩定性',
      '難以在安逸的環境中找到動力和目標',
      '容易因為挑戰失敗而陷入自我懷疑'
    ],
    delightPoints: [
      '克服困難時的成就感和自豪感',
      '在高壓環境下表現出色，展現真實的實力',
      '不斷突破自己的極限，體驗成長的快樂',
      '被他人視為堅強和勇敢的象徵'
    ],
    itchPoints: [
      '想要找到有意義的挑戰，而不僅僅是為了挑戰而挑戰',
      '希望能在追求挑戰的同時，也能享受生活的美好',
      '想要學習如何從失敗中恢復，而不是陷入自我否定'
    ]
  },
  family_mission: {
    roleId: 'family_mission',
    traits: '承載著家族期望的靈魂，你肩負著使命感。你努力打破家族的局限，為家族開創新的可能性。',
    painPoints: [
      '容易被家族期望所束縛，難以追求自己真正想要的',
      '感到被家族責任壓得喘不過氣',
      '在家族期望和個人夢想之間不斷掙扎',
      '容易因為無法滿足家族期望而感到內疚'
    ],
    delightPoints: [
      '為家族帶來改變和進步時的滿足感',
      '被家族認可和支持的溫暖感',
      '在完成家族使命的同時，也實現了自己的價值',
      '為下一代開創新的可能性'
    ],
    itchPoints: [
      '想要在家族期望和個人夢想之間找到平衡',
      '希望能更自由地追求自己的想法，同時也尊重家族',
      '想要學習如何將家族使命轉化為自己的使命'
    ]
  },
  resonator: {
    roleId: 'resonator',
    traits: '深度的傾聽者和共鳴者，你能感受到他人最深層的情感。你是許多人的情感港灣，能夠真正理解他人。',
    painPoints: [
      '容易被他人的情感所淹沒，難以保護自己的邊界',
      '過度承擔他人的情感負擔，導致自己精疲力盡',
      '難以表達自己的需求，總是優先考慮他人',
      '容易陷入共情疲勞，感到無力'
    ],
    delightPoints: [
      '能夠真正幫助他人度過難關時的深層滿足感',
      '與他人建立深度連結的溫暖感',
      '被他人信任和依賴的感覺',
      '通過理解他人而更深入地認識自己'
    ],
    itchPoints: [
      '想要在幫助他人和保護自己之間找到平衡',
      '希望能更好地表達自己的需求和感受',
      '想要學習如何在共情中保持自己的力量'
    ]
  },
  creative_expressor: {
    roleId: 'creative_expressor',
    traits: '藝術家氣質，你用創意和美來表達內心世界。你的表達方式獨特而富有感染力，能感動他人的心靈。',
    painPoints: [
      '創意表達有時難以被他人理解或認可',
      '容易因為批評而懷疑自己的創意價值',
      '難以將創意轉化為商業價值或實際應用',
      '容易陷入創意枯竭的狀態'
    ],
    delightPoints: [
      '通過創意表達而被他人認可和欣賞',
      '創作過程中的沉浸感和流暢感',
      '看到自己的創意作品觸動他人時的喜悅',
      '不斷發現新的表達方式和可能性'
    ],
    itchPoints: [
      '想要找到更多欣賞自己創意的人',
      '希望能將創意轉化為更實際的價值',
      '想要學習如何在創意自由和商業需求之間平衡'
    ]
  },
  soul_navigator: {
    roleId: 'soul_navigator',
    traits: '靈魂的領航者，你能看見未來的方向。你擁有深刻的洞察力和遠見，能夠引領他人走向光明。',
    painPoints: [
      '看到的未來方向有時令人感到沉重和孤獨',
      '難以讓他人相信你的遠見，感到被誤解',
      '容易因為看得太遠而忽視當下的重要性',
      '承擔著引領他人的責任感'
    ],
    delightPoints: [
      '看到自己的預見逐漸成為現實',
      '能夠幫助他人找到人生方向時的滿足感',
      '被他人信任和追隨的感覺',
      '擁有獨特的視角和深刻的洞察力'
    ],
    itchPoints: [
      '想要找到更多志同道合的人，一起推動變革',
      '希望能更好地溝通自己的遠見，讓他人理解',
      '想要學習如何在看遠和當下之間找到平衡'
    ]
  },
  soul_traveler: {
    roleId: 'soul_traveler',
    traits: '自由的旅人，你透過旅程和經歷來發現自我。你擁抱變化，每一次的冒險都是靈魂的成長。',
    painPoints: [
      '容易被冒險精神所驅使，難以安定下來',
      '他人可能認為你不夠穩定或不夠認真',
      '容易在旅程中迷失自己，不知道真正想要什麼',
      '難以建立長期的承諾和關係'
    ],
    delightPoints: [
      '每一次新的經歷和冒險都帶來成長和啟發',
      '自由探索世界和自我的快樂',
      '通過旅程而獲得的獨特視角和智慧',
      '你的故事能啟發和鼓勵他人'
    ],
    itchPoints: [
      '想要在自由探索和穩定承諾之間找到平衡',
      '希望能將旅程中的經驗轉化為更深層的自我認識',
      '想要學習如何在冒險中保持內心的定錨'
    ]
  },
  explorer: {
    roleId: 'explorer',
    traits: '好奇心旺盛的探險家，你不斷探索新的可能性和自我。你從黑暗中長出翅膀，每一步都是成長。',
    painPoints: [
      '容易因為探索而陷入迷茫和不確定',
      '他人可能認為你缺乏明確的方向和目標',
      '容易被新事物吸引而無法深入鑽研',
      '探索過程中可能面臨失敗和挫折'
    ],
    delightPoints: [
      '每一次新的發現都帶來驚喜和成長',
      '不斷突破自己的邊界，體驗無限可能',
      '通過探索而建立的自信和力量',
      '你的故事能鼓勵他人勇敢探索'
    ],
    itchPoints: [
      '想要在探索中找到更清晰的方向',
      '希望能將探索的經驗整合成更深層的智慧',
      '想要學習如何在探索和專注之間平衡'
    ]
  },
  spiritual_mentor: {
    roleId: 'spiritual_mentor',
    traits: '智者和精神導師，你用知識和經驗來指導他人的成長。你的智慧來自於對生命的深刻理解。',
    painPoints: [
      '容易被他人的期望所束縛，感到責任沉重',
      '難以承認自己也有不知道的事情',
      '容易因為過度思考而陷入分析癱瘓',
      '他人可能過度依賴你的指導'
    ],
    delightPoints: [
      '看到他人因為你的指導而成長和進步',
      '通過教導他人而不斷深化自己的理解',
      '被他人尊敬和信任的感覺',
      '擁有深刻的智慧和洞察力'
    ],
    itchPoints: [
      '想要在指導他人和尊重他人自主性之間平衡',
      '希望能更好地承認自己的局限和不足',
      '想要學習如何在智慧中保持謙虛'
    ]
  },
  protector: {
    roleId: 'protector',
    traits: '保護者，你用自己的力量來守護他人。你創造安全的空間，讓他人能夠安心成長。',
    painPoints: [
      '容易過度保護，限制他人的自由和成長',
      '難以放手讓他人面對自己的挑戰',
      '容易因為保護他人而忽視自己的需求',
      '可能被他人視為過度控制'
    ],
    delightPoints: [
      '看到他人在你的保護下安心成長',
      '被他人信任和依賴的溫暖感',
      '擁有保護和支持他人的力量',
      '創造安全環境的滿足感'
    ],
    itchPoints: [
      '想要在保護他人和尊重他人獨立性之間平衡',
      '希望能更好地照顧自己的需求',
      '想要學習如何在保護中賦予他人力量'
    ]
  },
  innovator: {
    roleId: 'innovator',
    traits: '開創者，你敢於打破常規，創造全新的可能性。你的叛逆精神是世界轉化的開端。',
    painPoints: [
      '容易因為激進的想法而被他人反對或誤解',
      '難以在傳統框架中找到認可',
      '容易因為過度創新而忽視實用性',
      '可能面臨來自保守派的強烈阻力'
    ],
    delightPoints: [
      '看到自己的創新想法改變世界',
      '擁有獨特的視角和前瞻性思維',
      '不斷突破邊界，創造新的可能性',
      '被認可為改變者和先驅者'
    ],
    itchPoints: [
      '想要找到更多支持創新的人和環境',
      '希望能在創新和實用性之間找到平衡',
      '想要學習如何更有效地推動創新'
    ]
  },
  change_maker: {
    roleId: 'change_maker',
    traits: '變革者，你用行動來創造正面的改變。你是社會進步的推動力量，不斷推動世界向更好的方向發展。',
    painPoints: [
      '容易因為變革的阻力而感到沮喪',
      '難以看到變革的長期效果，容易懷疑',
      '容易因為急於改變而忽視他人的感受',
      '承擔著推動變革的沉重責任'
    ],
    delightPoints: [
      '看到自己推動的變革帶來正面影響',
      '與志同道合的人一起推動社會進步',
      '擁有改變世界的力量和決心',
      '被他人視為希望和進步的象徵'
    ],
    itchPoints: [
      '想要在推動變革和尊重他人步調之間平衡',
      '希望能看到變革的長期效果',
      '想要學習如何在變革中保持耐心'
    ]
  },
  transformer: {
    roleId: 'transformer',
    traits: '蛻變者，你經歷過黑暗而長出翅膀。你的蛻變過程本身就是力量，能激勵他人勇敢面對改變。',
    painPoints: [
      '容易被過去的創傷所困擾',
      '難以相信自己已經改變和成長',
      '容易在蛻變過程中感到迷茫和無力',
      '他人可能不理解你的蛻變過程'
    ],
    delightPoints: [
      '看到自己從黑暗中走出來的力量',
      '通過蛻變而獲得的深刻智慧和同理心',
      '能夠幫助他人度過蛻變的過程',
      '被他人視為希望和勇氣的象徵'
    ],
    itchPoints: [
      '想要更好地接納和整合自己的蛻變',
      '希望能將蛻變的經驗轉化為幫助他人的力量',
      '想要學習如何在蛻變中保持自己的核心'
    ]
  },
  emotional_soother: {
    roleId: 'emotional_soother',
    traits: '情感安撫者，你是世界的溫柔緩衝帶。你用同理心和溫暖來撫慰他人受傷的心靈。',
    painPoints: [
      '容易被他人的情感所淹沒，難以保護自己',
      '過度承擔他人的情感負擔',
      '難以表達自己的需求和邊界',
      '容易陷入情感疲勞'
    ],
    delightPoints: [
      '能夠真正幫助他人療癒和恢復',
      '與他人建立深度情感連結',
      '被他人信任和依賴的溫暖感',
      '擁有療癒他人的力量'
    ],
    itchPoints: [
      '想要在幫助他人和保護自己之間找到平衡',
      '希望能更好地設立情感邊界',
      '想要學習如何在療癒他人時也療癒自己'
    ]
  },
  spiritual_anchor: {
    roleId: 'spiritual_anchor',
    traits: '心靈依靠者，你是穩定的支柱。你用堅定和陪伴來支持他人度過難關，你的存在本身就是力量。',
    painPoints: [
      '容易被他人的依賴所束縛',
      '難以表達自己的脆弱和需求',
      '容易因為過度穩定而被認為缺乏感情',
      '可能被他人過度依賴'
    ],
    delightPoints: [
      '看到他人因為你的支持而度過難關',
      '被他人信任和依賴的溫暖感',
      '擁有穩定和支持他人的力量',
      '你的存在本身就能給他人安心'
    ],
    itchPoints: [
      '想要在支持他人和表達自己之間平衡',
      '希望能更好地表達自己的感受和需求',
      '想要學習如何在穩定中保持靈活性'
    ]
  },
  empathic_guide: {
    roleId: 'empathic_guide',
    traits: '共感指引者，你用同理心和洞察力來幫助他人找到人生方向。你的敏銳感知是天賦，不是詛咒。',
    painPoints: [
      '容易因為敏銳的感知而感到過度刺激',
      '難以區分自己的感受和他人的感受',
      '容易因為看到他人的痛苦而感到無力',
      '他人可能認為你過度敏感'
    ],
    delightPoints: [
      '能夠深刻理解他人並提供有意義的指導',
      '通過敏銳的感知而獲得的獨特洞察',
      '幫助他人找到方向的滿足感',
      '你的感知能力是獨特的禮物'
    ],
    itchPoints: [
      '想要在敏銳感知和自我保護之間平衡',
      '希望能更好地管理自己的情感敏感度',
      '想要學習如何將感知轉化為力量'
    ]
  },
  sensory_traveler: {
    roleId: 'sensory_traveler',
    traits: '感知旅行者，你用感官體驗生命的每一刻。你的多元體驗和感性讓生活充滿色彩和意義。',
    painPoints: [
      '容易被感官刺激所淹沒',
      '難以在眾多體驗中找到深層意義',
      '他人可能認為你不夠專注或深入',
      '容易被新的感官體驗所吸引而分散注意力'
    ],
    delightPoints: [
      '每一次新的感官體驗都帶來驚喜和喜悅',
      '能夠充分享受生活的美好和多樣性',
      '通過感官體驗而獲得的獨特視角',
      '你的熱情和活力能感染他人'
    ],
    itchPoints: [
      '想要在感官體驗和深層意義之間找到平衡',
      '希望能將感官體驗整合成更深層的理解',
      '想要學習如何在多元體驗中保持專注'
    ]
  },
  connector: {
    roleId: 'connector',
    traits: '連結協調者，你是溫柔的橋樑。你連結著許多靈魂，讓他們不再孤獨，創造和諧的人際關係。',
    painPoints: [
      '容易被他人的期望所束縛',
      '難以表達自己的真實想法和需求',
      '容易因為協調他人而忽視自己',
      '可能被他人視為沒有主見'
    ],
    delightPoints: [
      '看到不同的人因為你的連結而建立關係',
      '創造和諧人際環境的滿足感',
      '被他人信任和喜愛的溫暖感',
      '擁有連結他人的獨特力量'
    ],
    itchPoints: [
      '想要在連結他人和表達自己之間平衡',
      '希望能更好地設立人際邊界',
      '想要學習如何在協調中保持自己的聲音'
    ]
  },
  stabilizer: {
    roleId: 'stabilizer',
    traits: '安定者，你是世界的穩定場域。你始終讓人有一種「有你在，就放心了」的力量。',
    painPoints: [
      '容易被他人的依賴所束縛',
      '難以表達自己的需求和邊界',
      '容易因為過度穩定而被認為缺乏激情',
      '可能被他人過度依賴而感到疲憊'
    ],
    delightPoints: [
      '看到他人因為你的穩定而感到安心',
      '被他人信任和依賴的溫暖感',
      '擁有穩定和支持他人的力量',
      '你的存在本身就能給他人安心'
    ],
    itchPoints: [
      '想要在穩定他人和表達自己之間平衡',
      '希望能更好地設立人際邊界',
      '想要學習如何在穩定中保持自己的活力'
    ]
  }
};

/**
 * 根據角色ID獲取詳細信息
 */
export function getRoleDetail(roleId: string): RoleDetail | undefined {
  return ROLE_DETAILS[roleId];
}

/**
 * 根據元素獲取相關的角色
 */
export function getRolesByElement(element: string): string[] {
  const rolesByElement: Record<string, string[]> = {
    red_eagle: ['king_of_action', 'inventor', 'challenger', 'family_mission', 'innovator', 'change_maker', 'explorer'],
    wind_voice: ['resonator', 'creative_expressor', 'soul_traveler', 'sensory_traveler', 'connector'],
    mystic_deer: ['protector', 'transformer', 'emotional_soother', 'spiritual_anchor', 'stabilizer'],
    thunder_horn: ['soul_traveler', 'connector', 'spiritual_mentor'],
    star_fox: ['soul_navigator', 'empathic_guide', 'spiritual_mentor']
  };
  
  return rolesByElement[element] || [];
}

/**
 * 根據子維度獲取相關的角色
 */
export function getRolesBySubdimension(subdimension: string): string[] {
  const rolesBySubdimension: Record<string, string[]> = {
    self_awakening: ['family_mission', 'explorer', 'soul_traveler', 'transformer', 'spiritual_anchor', 'sensory_traveler'],
    social_impact: ['king_of_action', 'challenger', 'resonator', 'protector', 'change_maker', 'emotional_soother', 'soul_navigator', 'connector', 'stabilizer'],
    innovation: ['inventor', 'creative_expressor', 'innovator', 'spiritual_mentor', 'empathic_guide']
  };
  
  return rolesBySubdimension[subdimension] || [];
}
