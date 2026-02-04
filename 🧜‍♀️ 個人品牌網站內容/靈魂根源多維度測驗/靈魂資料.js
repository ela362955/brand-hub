const extendedSoulData = {
    // 45 題，情境化敘事文字，仍使用 5 點 Likert 選項
    questions: [
        {
            id: 1,
            text: "在團隊會議中，當大家討論新產品方向時，我常會提前預測未來趨勢並提出方向建議。",
            roleId: "soul_navigator",
            element: "fire",
            subMetrics: { selfAwakening: 1, socialImpact: 1, innovation: 0 },
            options: ["非常不同意", "不同意", "普通", "同意", "非常同意"]
        },
        {
            id: 2,
            text: "當家人陷入困境，我會主動提供具體的行動計畫來協助他走出低谷。",
            roleId: "soul_navigator",
            element: "fire",
            subMetrics: { selfAwakening: 1, socialImpact: 1, innovation: 0 },
            options: ["非常不同意", "不同意", "普通", "同意", "非常同意"]
        },
        {
            id: 3,
            text: "在緊急情況下，我能迅速做出決策，並帶領團隊前進。",
            roleId: "king_action",
            element: "fire",
            subMetrics: { selfAwakening: 1, socialImpact: 1, innovation: 0 },
            options: ["非常不同意", "不同意", "普通", "同意", "非常同意"]
        },
        {
            id: 4,
            text: "我喜歡挑戰高風險目標，因為成功能帶來巨大的影響力。",
            roleId: "king_action",
            element: "fire",
            subMetrics: { selfAwakening: 1, socialImpact: 1, innovation: 1 },
            options: ["非常不同意", "不同意", "普通", "同意", "非常同意"]
        },
        {
            id: 5,
            text: "面對看似不可能的任務，我會感到興奮並全力以赴。",
            roleId: "challenger",
            element: "fire",
            subMetrics: { selfAwakening: 1, socialImpact: 0, innovation: 1 },
            options: ["非常不同意", "不同意", "普通", "同意", "非常同意"]
        },
        {
            id: 6,
            text: "我喜歡在競爭激烈的環境中測試自己的極限。",
            roleId: "challenger",
            element: "fire",
            subMetrics: { selfAwakening: 0, socialImpact: 0, innovation: 1 },
            options: ["非常不同意", "不同意", "普通", "同意", "非常同意"]
        },
        {
            id: 7,
            text: "我常在旅行中尋找新的人生方向與靈感。",
            roleId: "soul_traveler",
            element: "fire",
            subMetrics: { selfAwakening: 1, socialImpact: 0, innovation: 0 },
            options: ["非常不同意", "不同意", "普通", "同意", "非常同意"]
        },
        {
            id: 8,
            text: "我不喜歡被固定的工作場所束縛，喜歡自由流動的生活方式。",
            roleId: "soul_traveler",
            element: "fire",
            subMetrics: { selfAwakening: 1, socialImpact: 0, innovation: 0 },
            options: ["非常不同意", "不同意", "普通", "同意", "非常同意"]
        },
        {
            id: 9,
            text: "我常在日常對話中加入富有創意的比喻或故事。",
            roleId: "creative_expressor",
            element: "water",
            subMetrics: { selfAwakening: 0, socialImpact: 1, innovation: 1 },
            options: ["非常不同意", "不同意", "普通", "同意", "非常同意"]
        },
        {
            id: 10,
            text: "當我有靈感時，會立刻寫下或錄音，以免遺忘。",
            roleId: "creative_expressor",
            element: "water",
            subMetrics: { selfAwakening: 0, socialImpact: 0, innovation: 1 },
            options: ["非常不同意", "不同意", "普通", "同意", "非常同意"]
        },
        {
            id: 11,
            text: "我能感受到他人未說出口的情緒，並給予適切回應。",
            roleId: "resonator",
            element: "water",
            subMetrics: { selfAwakening: 1, socialImpact: 1, innovation: 0 },
            options: ["非常不同意", "不同意", "普通", "同意", "非常同意"]
        },
        {
            id: 12,
            text: "在團體討論時，我常把大家的想法整合成一個共鳴的敘事。",
            roleId: "resonator",
            element: "water",
            subMetrics: { selfAwakening: 0, socialImpact: 1, innovation: 0 },
            options: ["非常不同意", "不同意", "普通", "同意", "非常同意"]
        },
        {
            id: 13,
            text: "我喜歡主動把不同領域的人聚在一起，促成合作。",
            roleId: "connector",
            element: "water",
            subMetrics: { selfAwakening: 0, socialImpact: 1, innovation: 1 },
            options: ["非常不同意", "不同意", "普通", "同意", "非常同意"]
        },
        {
            id: 14,
            text: "當家人需要資源時，我會快速找出合適的聯繫人。",
            roleId: "connector",
            element: "water",
            subMetrics: { selfAwakening: 0, socialImpact: 1, innovation: 0 },
            options: ["非常不同意", "不同意", "普通", "同意", "非常同意"]
        },
        {
            id: 15,
            text: "家人情緒低落時，我會提供溫柔的傾聽與安慰。",
            roleId: "emotional_soother",
            element: "water",
            subMetrics: { selfAwakening: 1, socialImpact: 1, innovation: 0 },
            options: ["非常不同意", "不同意", "普通", "同意", "非常同意"]
        },
        {
            id: 16,
            text: "我善於在衝突中緩和氣氛，使雙方重新建立信任。",
            roleId: "emotional_soother",
            element: "water",
            subMetrics: { selfAwakening: 0, socialImpact: 1, innovation: 0 },
            options: ["非常不同意", "不同意", "普通", "同意", "非常同意"]
        },
        {
            id: 17,
            text: "我常成為家人的情感支柱，提供穩定的陪伴。",
            roleId: "spiritual_anchor",
            element: "wood",
            subMetrics: { selfAwakening: 1, socialImpact: 1, innovation: 0 },
            options: ["非常不同意", "不同意", "普通", "同意", "非常同意"]
        },
        {
            id: 18,
            text: "在團隊中，我會主動照顧新成員的適應情況。",
            roleId: "spiritual_anchor",
            element: "wood",
            subMetrics: { selfAwakening: 0, socialImpact: 1, innovation: 0 },
            options: ["非常不同意", "不同意", "普通", "同意", "非常同意"]
        },
        {
            id: 19,
            text: "我喜歡為家人或同事提供安全感與保護。",
            roleId: "protector",
            element: "wood",
            subMetrics: { selfAwakening: 0, socialImpact: 1, innovation: 0 },
            options: ["非常不同意", "不同意", "普通", "同意", "非常同意"]
        },
        {
            id: 20,
            text: "當家人感到不安，我會主動提供實際的解決方案。",
            roleId: "protector",
            element: "wood",
            subMetrics: { selfAwakening: 0, socialImpact: 1, innovation: 0 },
            options: ["非常不同意", "不同意", "普通", "同意", "非常同意"]
        },
        {
            id: 21,
            text: "我感受到家族傳承的責任，並努力將其發揚光大。",
            roleId: "family_mission",
            element: "wood",
            subMetrics: { selfAwakening: 1, socialImpact: 1, innovation: 0 },
            options: ["非常不同意", "不同意", "普通", "同意", "非常同意"]
        },
        {
            id: 22,
            text: "在決策時，我會考慮對下一代的長遠影響。",
            roleId: "family_mission",
            element: "wood",
            subMetrics: { selfAwakening: 1, socialImpact: 1, innovation: 0 },
            options: ["非常不同意", "不同意", "普通", "同意", "非常同意"]
        },
        {
            id: 23,
            text: "我能快速捕捉到他人情緒的細微變化，並給予指引。",
            roleId: "empathic_guide",
            element: "wood",
            subMetrics: { selfAwakening: 1, socialImpact: 1, innovation: 0 },
            options: ["非常不同意", "不同意", "普通", "同意", "非常同意"]
        },
        {
            id: 24,
            text: "在團體討論中，我常提供洞察性的觀點，幫助大家找回平衡。",
            roleId: "empathic_guide",
            element: "wood",
            subMetrics: { selfAwakening: 0, socialImpact: 1, innovation: 0 },
            options: ["非常不同意", "不同意", "普通", "同意", "非常同意"]
        },
        {
            id: 25,
            text: "我喜歡在家人需要時分享哲學或靈性上的見解，啟發他們的靈性。",
            roleId: "spiritual_mentor",
            element: "earth",
            subMetrics: { selfAwakening: 1, socialImpact: 1, innovation: 0 },
            options: ["非常不同意", "不同意", "普通", "同意", "非常同意"]
        },
        {
            id: 26,
            text: "在工作中，我常以長遠的智慧指導團隊方向。",
            roleId: "spiritual_mentor",
            element: "earth",
            subMetrics: { selfAwakening: 1, socialImpact: 1, innovation: 0 },
            options: ["非常不同意", "不同意", "普通", "同意", "非常同意"]
        },
        {
            id: 27,
            text: "當環境變動時，我能保持冷靜，維持日常秩序。",
            roleId: "stabilizer",
            element: "earth",
            subMetrics: { selfAwakening: 0, socialImpact: 1, innovation: 0 },
            options: ["非常不同意", "不同意", "普通", "同意", "非常同意"]
        },
        {
            id: 28,
            text: "我喜歡制定清晰的日程與流程，讓團隊有安全感。",
            roleId: "stabilizer",
            element: "earth",
            subMetrics: { selfAwakening: 0, socialImpact: 1, innovation: 0 },
            options: ["非常不同意", "不同意", "普通", "同意", "非常同意"]
        },
        {
            id: 29,
            text: "我喜歡透過旅行體驗不同文化，擴展自己的視野。",
            roleId: "sensory_traveler",
            element: "earth",
            subMetrics: { selfAwakening: 1, socialImpact: 0, innovation: 1 },
            options: ["非常不同意", "不同意", "普通", "同意", "非常同意"]
        },
        {
            id: 30,
            text: "在新環境中，我能快速適應並找出有趣的學習點。",
            roleId: "sensory_traveler",
            element: "earth",
            subMetrics: { selfAwakening: 0, socialImpact: 0, innovation: 1 },
            options: ["非常不同意", "不同意", "普通", "同意", "非常同意"]
        },
        {
            id: 31,
            text: "我常在空閒時閱讀深度研究或哲學書籍。",
            roleId: "explorer",
            element: "earth",
            subMetrics: { selfAwakening: 1, socialImpact: 0, innovation: 0 },
            options: ["非常不同意", "不同意", "普通", "同意", "非常同意"]
        },
        {
            id: 32,
            text: "我喜歡挑戰自己學習全新領域的知識。",
            roleId: "explorer",
            element: "earth",
            subMetrics: { selfAwakening: 1, socialImpact: 0, innovation: 1 },
            options: ["非常不同意", "不同意", "普通", "同意", "非常同意"]
        },
        {
            id: 33,
            text: "面對重大挫折，我能快速重建自我並繼續前進。",
            roleId: "transformer",
            element: "metal",
            subMetrics: { selfAwakening: 1, socialImpact: 0, innovation: 1 },
            options: ["非常不同意", "不同意", "普通", "同意", "非常同意"]
        },
        {
            id: 34,
            text: "我喜歡在困境中尋找成長的機會。",
            roleId: "transformer",
            element: "metal",
            subMetrics: { selfAwakening: 1, socialImpact: 0, innovation: 0 },
            options: ["非常不同意", "不同意", "普通", "同意", "非常同意"]
        },
        {
            id: 35,
            text: "我常參與社會議題的討論，並提出改革建議。",
            roleId: "change_maker",
            element: "metal",
            subMetrics: { selfAwakening: 1, socialImpact: 1, innovation: 1 },
            options: ["非常不同意", "不同意", "普通", "同意", "非常同意"]
        },
        {
            id: 36,
            text: "當我看到不公平的制度，我會主動發起行動改變它。",
            roleId: "change_maker",
            element: "metal",
            subMetrics: { selfAwakening: 1, socialImpact: 1, innovation: 1 },
            options: ["非常不同意", "不同意", "普通", "同意", "非常同意"]
        },
        {
            id: 37,
            text: "我喜歡挑戰傳統框架，創造全新解決方案。",
            roleId: "innovator",
            element: "metal",
            subMetrics: { selfAwakening: 0, socialImpact: 0, innovation: 1 },
            options: ["非常不同意", "不同意", "普通", "同意", "非常同意"]
        },
        {
            id: 38,
            text: "在工作中，我常提出顛覆性的想法，推動團隊創新。",
            roleId: "innovator",
            element: "metal",
            subMetrics: { selfAwakening: 0, socialImpact: 0, innovation: 1 },
            options: ["非常不同意", "不同意", "普通", "同意", "非常同意"]
        },
        {
            id: 39,
            text: "我經常從零開始構思全新產品或概念。",
            roleId: "inventor",
            element: "metal",
            subMetrics: { selfAwakening: 0, socialImpact: 0, innovation: 1 },
            options: ["非常不同意", "不同意", "普通", "同意", "非常同意"]
        },
        {
            id: 40,
            text: "我喜歡將抽象想法具體化，變成可落地的方案。",
            roleId: "inventor",
            element: "metal",
            subMetrics: { selfAwakening: 0, socialImpact: 0, innovation: 1 },
            options: ["非常不同意", "不同意", "普通", "同意", "非常同意"]
        },
        {
            id: 41,
            text: "我在生活中常感受到自己有使命感，想要改變世界。",
            roleId: "soul_navigator",
            element: "fire",
            subMetrics: { selfAwakening: 1, socialImpact: 1, innovation: 0 },
            options: ["非常不同意", "不同意", "普通", "同意", "非常同意"]
        },
        {
            id: 42,
            text: "當我靈感湧現時，會立刻把想法寫在筆記本上。",
            roleId: "creative_expressor",
            element: "water",
            subMetrics: { selfAwakening: 0, socialImpact: 0, innovation: 1 },
            options: ["非常不同意", "不同意", "普通", "同意", "非常同意"]
        },
        {
            id: 43,
            text: "家人遇到困難時，我會先提供情感支持，再給予實際建議。",
            roleId: "spiritual_anchor",
            element: "wood",
            subMetrics: { selfAwakening: 1, socialImpact: 1, innovation: 0 },
            options: ["非常不同意", "不同意", "普通", "同意", "非常同意"]
        },
        {
            id: 44,
            text: "我喜歡在聚會中分享心靈成長的書籍或影片。",
            roleId: "spiritual_mentor",
            element: "earth",
            subMetrics: { selfAwakening: 1, socialImpact: 1, innovation: 0 },
            options: ["非常不同意", "不同意", "普通", "同意", "非常同意"]
        },
        {
            id: 45,
            text: "我常思考如何用科技提升社會公平與環境永續。",
            roleId: "change_maker",
            element: "metal",
            subMetrics: { selfAwakening: 1, socialImpact: 1, innovation: 1 },
            options: ["非常不同意", "不同意", "普通", "同意", "非常同意"]
        }
    ],
    // 故事段落，將所有題目串成一個小故事
    story: [
        { id: 1, segment: "在黎明的會議室，主角預見未來趨勢，提出方向建議。" },
        { id: 2, segment: "家人陷入低谷，主角提供具體行動計畫，協助走出困境。" },
        { id: 3, segment: "緊急情況下，主角迅速決策，帶領團隊前進。" },
        { id: 4, segment: "挑戰高風險目標，成功帶來巨大的影響力。" },
        { id: 5, segment: "面對不可能任務，主角興奮全力以赴。" },
        { id: 6, segment: "在激烈競爭中測試極限，感受熱血沸騰。" },
        { id: 7, segment: "旅行中尋找新方向與靈感，心靈得到啟發。" },
        { id: 8, segment: "拒絕固定工作場所，追求自由流動的生活。" },
        { id: 9, segment: "日常對話加入創意比喻，故事色彩豐富。" },
        { id: 10, segment: "靈感湧現即寫下或錄音，避免遺忘。" },
        { id: 11, segment: "感受他人未說出口的情緒，給予回應。" },
        { id: 12, segment: "在討論中整合大家想法，形成共鳴敘事。" },
        { id: 13, segment: "主動聚合不同領域的人，促成合作。" },
        { id: 14, segment: "快速找出合適聯繫人，幫助家人取得資源。" },
        { id: 15, segment: "家人情緒低落時，提供溫柔傾聽與安慰。" },
        { id: 16, segment: "在衝突中緩和氣氛，重建信任。" },
        { id: 17, segment: "成為家人的情感支柱，提供穩定陪伴。" },
        { id: 18, segment: "照顧新成員的適應情況，營造安全感。" },
        { id: 19, segment: "為家人或同事提供安全感與保護。" },
        { id: 20, segment: "主動提供實際解決方案，減少不安。" },
        { id: 21, segment: "感受到家族傳承的責任，努力發揚光大。" },
        { id: 22, segment: "決策時考慮對下一代的長遠影響。" },
        { id: 23, segment: "捕捉他人情緒細微變化，給予指引。" },
        { id: 24, segment: "提供洞察性觀點，幫助團體找回平衡。" },
        { id: 25, segment: "分享哲學或靈性見解，啟發家人。" },
        { id: 26, segment: "以長遠智慧指導團隊方向。" },
        { id: 27, segment: "環境變動時保持冷靜，維持秩序。" },
        { id: 28, segment: "制定清晰日程與流程，給予安全感。" },
        { id: 29, segment: "透過旅行體驗不同文化，擴展視野。" },
        { id: 30, segment: "快速適應新環境，找出有趣學習點。" },
        { id: 31, segment: "空閒時閱讀深度研究或哲學書籍。" },
        { id: 32, segment: "挑戰學習全新領域的知識。" },
        { id: 33, segment: "面對重大挫折，快速重建自我前進。" },
        { id: 34, segment: "在困境中尋找成長機會。" },
        { id: 35, segment: "參與社會議題討論，提出改革建議。" },
        { id: 36, segment: "主動發起行動，改變不公平制度。" },
        { id: 37, segment: "挑戰傳統框架，創造全新解決方案。" },
        { id: 38, segment: "提出顛覆性想法，推動團隊創新。" },
        { id: 39, segment: "從零開始構思全新產品或概念。" },
        { id: 40, segment: "將抽象想法具體化，落地實踐。" },
        { id: 41, segment: "感受到使命感，想要改變世界。" },
        { id: 42, segment: "靈感湧現時立即寫在筆記本上。" },
        { id: 43, segment: "先提供情感支持，再給予實際建議。" },
        { id: 44, segment: "在聚會中分享心靈成長的書籍或影片。" },
        { id: 45, segment: "思考用科技提升社會公平與永續。" }
    ],
    roles: {
        "soul_navigator": {
            name: "靈魂領航",
            title: "靈魂領航者（世界改變者型）",
            blessing: "你的靈魂，注定要走在許多人看不見的前方。你擁有指引他人穿越黑暗與未知的力量。當你懷疑自己是否太孤單、太超前時，請記得——領航者之所以孤獨，是因為他們看見了尚未被看見的世界。",
            awakening: "天命驅動型",
            career: "適合影響力的領域，如教育、導引、社會活動、文化產業等。",
            wealth: "財富來自影響力的擴展，適用於建立品牌或提供高價值的服務。",
            shadow: "肩負改變世界的使命，卻常感到孤獨與無法被完全理解。"
        },
        "king_action": {
            name: "王者行動",
            title: "王者行動（強大領袖型）",
            blessing: "你是天生的引領者，靈魂自帶榮耀與行動的光芒。當你懷疑自己時，請記得：你不是為了證明，而是為了創造。真正的領袖，不是獨自扛起一切，而是懂得信任，懂得放手。",
            awakening: "天命驅動型",
            career: "具有強烈的目標導向，擅長決策與執政。適合管理層面、創業、領導工作。",
            wealth: "對財務有野心，能透徹判斷累積財富。",
            shadow: "總是扛起責任，快速行動，但內心的孤獨與壓力無法向人訴說。"
        },
        "challenger": {
            name: "挑戰者",
            title: "挑戰者（突破極限型）",
            blessing: "你，是為了突破極限而來的靈魂。你不害怕失敗，甚至樂於挑戰不可能。但有時候，你會不自覺把每一步都當作戰場。請記得，真正的力量，不是燃燒殆盡的那一刻，而是你知道什麼時候該收、什麼時候該衝。",
            awakening: "天命驅動型",
            career: "適合運動、競技、創業、銷售、工程、投資、商業談判等需要高強度競爭的領域。",
            wealth: "財富來源多來自高風險高報酬的投資、創業、業績獎金等。",
            shadow: "不斷超越自己，但內心真正渴望的目標卻仍然模糊。"
        },
        "soul_traveler": {
            name: "靈魂旅人",
            title: "靈魂旅人（成長追尋者）",
            blessing: "你的靈魂，是自由的旅人。你不是為了安定而來，而是為了在流動中，找回自己的中心。當世界變幻莫測時，請記得——你擁有自己內在的羅盤。",
            awakening: "天命驅動型",
            career: "適合自由業、旅行工作、創意類產業，如藝術、寫作、教學等。",
            wealth: "對金錢態度自由，容易花錢在體驗與學習上。",
            shadow: "不斷探索世界，卻始終找不到心靈真正的歸屬。"
        },
        "creative_expressor": {
            name: "創意表達",
            title: "創意表達者（靈感流動型）",
            blessing: "你的靈魂，是自由而流動的。你擁有讓人感動的能力，無論是文字、聲音、影像，或是那無形中流動的感覺。請相信——靈魂的創作，不需要證明，它本身就有力量。",
            awakening: "天命驅動型",
            career: "適合藝術、設計、寫作、音樂、編劇、廣告、攝影、影像製作等領域。",
            wealth: "財富來源來自作品、創意授權、個人品牌、聯名合作等。",
            shadow: "靈感豐富，卻時常陷入創作的瓶頸，懷疑自己的價值。"
        },
        "resonator": {
            name: "共鳴者",
            title: "共鳴者（深具影響力的表達者）",
            blessing: "你的存在，像一面溫柔的鏡子。你能感受世界的脈動，也能讓世界感受你的心。請相信——你的真實，才是最有力量的共鳴。當你說出內心的話，當你用靈魂去觸動世界，你不需要成為誰眼中的完美。",
            awakening: "映照靈魂型",
            career: "適合公關、演講、行銷、媒體、藝術、寫作、教育等領域。",
            wealth: "能透過影響力變現，如開設課程、出版書籍、顧問服務等。",
            shadow: "總能理解別人的情感，卻無法清楚表達內心真正的渴望。"
        },
        "connector": {
            name: "連結協調",
            title: "連結協調者（關係建立者）",
            blessing: "你，是一位溫柔的橋樑。你總是默默地，讓人與人之間不再有距離。你是關係中的光，是連結中的核心。謝謝你，用善意與理解，讓這個世界更靠近彼此。",
            awakening: "映照靈魂型",
            career: "適合人際關係領域，如銷售、公關、活動規劃等。",
            wealth: "財富來自人脈與資源整合能力。",
            shadow: "擅長連結，但有時容易過度在意他人的想法。"
        },
        "emotional_soother": {
            name: "情感安撫",
            title: "情感安撫者（深層支持型）",
            blessing: "你的靈魂，是這世界的溫柔緩衝帶。你總是在他人受傷時第一個靠近，總是感受到那些沒被說出口的情緒。謝謝你，用愛包裹著這個世界。",
            awakening: "靈魂歸屬",
            career: "適合心理學、輔導、護理相關工作。",
            wealth: "透過長期合作關係來建立財富，適合發展個人品牌。",
            shadow: "總能給予別人安全感，但內心深處卻常感孤獨。"
        },
        "spiritual_anchor": {
            name: "心靈依靠",
            title: "心靈依靠者（溫暖陪伴型）",
            blessing: "你，是這個世界最安靜、最堅實的支柱。你不是用語言說服，而是用陪伴療癒。你，就是別人心中可以依靠的光。謝謝你，用穩定與善良，守住了這個世界最柔軟的部分。",
            awakening: "靈魂歸屬",
            career: "適合療癒、教育、社會工作、靈性成長等。",
            wealth: "財富來自於情感支持與療癒力。",
            shadow: "總是成為別人的依靠，卻無法找到真正能夠支持自己的人。"
        },
        "protector": {
            name: "庇護者",
            title: "庇護者（穩定支持型）",
            blessing: "你的靈魂，是穩定而堅定的存在。你總是在別人最需要的時候出現，給予支持與力量。但請記得——你也值得被照顧、被理解、被擁抱。你的穩定，不是因為你沒脆弱，而是你選擇溫柔地堅強。",
            awakening: "原生印記型",
            career: "適合擔任管理者、人資、諮詢師、心理輔導、教師、社工等。",
            wealth: "財富來自於長期穩定的積累，適合保守型投資。",
            shadow: "總是為他人提供穩定，卻忽略了自己的內在需求。"
        },
        "family_mission": {
            name: "家族使命",
            title: "家族使命者（受家族影響的突破者）",
            blessing: "你，是為了帶著家族的靈魂走出新道路的人。你背負著不只是自己的夢想，也承載了來自上一代的期待與壓力。有時，你以為自己只是想證明，其實你真正想要的，是自由，是被看見。",
            awakening: "原生印記型",
            career: "適合家族企業、品牌經營、文化傳承、教育、顧問、心理諮詢等領域。",
            wealth: "財富來源常與家族資源有關，但可透過個人品牌或創業增加自主性。",
            shadow: "家族的期待與個人夢想總是拉扯，內心糾結，無法自由選擇。"
        },
        "empathic_guide": {
            name: "共感指引",
            title: "共感指引者（洞察指導型）",
            blessing: "你是一位深刻感知世界的靈魂。你看見的，不只是表面，而是隱藏在言語背後的痛與渴望。這份感知，不是詛咒，而是禮物。謝謝你，用靜靜的理解與溫柔的觀照，守護著這個世界的靈魂層面。",
            awakening: "映照靈魂型",
            career: "適合靈性指導、教育、身心靈療癒、心理學等。",
            wealth: "財富來自於內在智慧與影響力，可透過諮詢、課程創造收入。",
            shadow: "擁有高度的共感能力，但容易被別人的情緒影響。"
        },
        "spiritual_mentor": {
            name: "精神導師",
            title: "精神導師（精神啟發型）",
            blessing: "你是一位靈魂的引路人。你的眼中，看見的不只是現象，而是背後的真理。你的智慧，不是來自完美的過去，而是來自你選擇理解與轉化痛苦的勇氣。",
            awakening: "靈魂歸屬",
            career: "適合擔任指導者、講師、顧問、身心靈療癒者等角色。",
            wealth: "財富來自於內在智慧與影響力，但不太注重物質財富。",
            shadow: "總能給別人方向，但自己有時也會感到迷失。"
        },
        "stabilizer": {
            name: "安定者",
            title: "安定者（安定力量型）",
            blessing: "你是這世界的穩定場域。當大家都在慌亂時，你還能安靜地站著。請記得：你的沉穩很珍貴，但你的脆弱，也值得被接住。謝謝你，用穩定的存在，撐起這世界中最需要信任的角落。",
            awakening: "原生印記型",
            career: "適合長期發展的職業，如教育、行政管理、法律等。",
            wealth: "財富來自長期穩定的積累，適合保守型投資。",
            shadow: "總是扮演支柱，習慣承擔責任，卻難以開口表達自己的需求。"
        },
        "sensory_traveler": {
            name: "感知旅行",
            title: "感知旅行者（多元體驗型）",
            blessing: "你的靈魂，是流動的，是感性的，是永遠不被定義的。你在經驗中成長，在旅途中覺醒。謝謝你，用生命的多樣，提醒我們：活著，就是最大的靈魂藝術。",
            awakening: "映照靈魂型",
            career: "適合旅游產業、自由職業者、攝影、作家等。",
            wealth: "通常來自多元收入模式，需建立長期收入管道。",
            shadow: "對世界充滿好奇，卻時常在體驗之間迷失自我。"
        },
        "explorer": {
            name: "探索者",
            title: "探索者（內在成長型）",
            blessing: "你的靈魂，是不斷成長的種子。你總在探索，在嘗試，在一次次的經驗中，慢慢認識自己。請記得——你不是迷失，你是在蛻變。每一次轉彎，每一次停下，都是靈魂在說：『還有更適合我的地方。』",
            awakening: "映照靈魂型",
            career: "適合研究、心理學、顧問、教育、文化探索等領域。",
            wealth: "賺錢模式偏向長期積累，如知識變現、投資等。",
            shadow: "對未知充滿興趣，但容易迷失在無限的選擇當中。"
        },
        "transformer": {
            name: "蛻變者",
            title: "蛻變者（成長蛻變型）",
            blessing: "你，是從黑暗中長出翅膀的靈魂。你不是天生強大，而是一次次選擇不放棄自己。你學會了走過悲傷、理解自己。請記得，你不必證明什麼。你已經很美，只是因為你是你。",
            awakening: "靈魂歸屬",
            career: "適合個人成長、心理學、輔導、精神治療等。",
            wealth: "財富來自於自我價值的提升，適合專門服務或個人品牌。",
            shadow: "過去的經歷帶來傷痕，但內心深處仍渴望重生。"
        },
        "change_maker": {
            name: "變革者",
            title: "變革者（社會影響型）",
            blessing: "你是一道穿透體制與沉默的力量。你的靈魂記得這個世界可以更好，所以你從不甘於現狀。你的存在，就是下一個時代的訊號。",
            awakening: "原生印記型",
            career: "適合非營利組織、政策制定、媒體倡議、創新科技等。",
            wealth: "來自創新解決方案，如募款、社會企業、知識變革。",
            shadow: "渴望改變世界，但有時會忽略自身的需求。"
        },
        "innovator": {
            name: "開創者",
            title: "開創者（突破規則者）",
            blessing: "你，是一位來打破限制的人。你的不順從，是靈魂的指引；你的叛逆，是世界轉化的開端。謝謝你，用勇氣與行動，讓世界有了新的可能性。",
            awakening: "映照靈魂型",
            career: "適合AI開發、新創、連鎖品牌、新興媒體、NFT藝術等。",
            wealth: "適合透過數位化創新與高風險高回報投資創造財富。",
            shadow: "無法忍受框架，但有時也會迷失在無限的可能性之中。"
        },
        "inventor": {
            name: "發明者",
            title: "發明者（開拓新世界）",
            blessing: "你是來開創新世界的靈魂。你不是為了被理解而活，而是為了引領人類看見不一樣的未來。在你走在前面的時候，也許會感到孤單，但請相信：你的靈魂選擇了這條路，是因為你能夠承擔它的光與火。",
            awakening: "映照靈魂型",
            career: "熱愛創新，適合創業、產品開發、藝術創作等突破性工作。",
            wealth: "具備極佳的創造財富能力，經常想到新商業模式。",
            shadow: "總是不斷挑戰與創新，卻難以找到真正的歸屬與共鳴。"
        }
    }
};

// Export for module systems if needed, but primarily expose to window for direct browser usage
if (typeof window !== 'undefined') {
    window.extendedSoulData = extendedSoulData;
}
export default extendedSoulData;
