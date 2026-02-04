const soulData = {
    // 五大元素定義
    elements: {
        fire: { name: "赤鷹 (Fire)", label: "行動與開創", color: "rgba(255, 99, 132, 0.2)", borderColor: "rgba(255, 99, 132, 1)" },
        water: { name: "風語 (Water)", label: "表達與流動", color: "rgba(54, 162, 235, 0.2)", borderColor: "rgba(54, 162, 235, 1)" },
        wood: { name: "玄鹿 (Wood)", label: "滋養與守護", color: "rgba(75, 192, 192, 0.2)", borderColor: "rgba(75, 192, 192, 1)" },
        earth: { name: "星狐 (Earth)", label: "智慧與安定", color: "rgba(153, 102, 255, 0.2)", borderColor: "rgba(153, 102, 255, 1)" },
        metal: { name: "雷角 (Metal)", label: "蛻變與改革", color: "rgba(255, 206, 86, 0.2)", borderColor: "rgba(255, 206, 86, 1)" }
    },

    // 20 道題目 (每題對應一個角色)
    questions: [
        // Fire - 赤鷹
        { id: 1, text: "我常覺得自己能看見還沒發生的未來趨勢，並且有股衝動想帶領大家往那個方向前進。", roleId: "soul_navigator", element: "fire" },
        { id: 2, text: "在混亂的局面中，我習慣直接站出來做決定，而不是等待別人告訴我該怎麼做。", roleId: "king_action", element: "fire" },
        { id: 3, text: "對於「不可能」或「極限」的事情，我反而會感到興奮，想要親自去突破它。", roleId: "challenger", element: "fire" },
        { id: 4, text: "我不喜歡被固定的地點或規則綁住，我需要在移動和探索世界中感到自由。", roleId: "soul_traveler", element: "fire" },

        // Water - 風語 (Wind Whisper)
        { id: 5, text: "我的腦袋裡常有各種天馬行空的靈感，我必須透過說話、寫作或創作把它們釋放出來。", roleId: "creative_expressor", element: "water" },
        { id: 6, text: "我很容易受別人的情緒影響，彷彿能直接感受到對方心裡沒說出口的感覺。", roleId: "resonator", element: "water" },
        { id: 7, text: "我喜歡把不同領域的人或資源串連在一起，看到大家因為我的連結而合作，我會很有成就感。", roleId: "connector", element: "water" },
        { id: 8, text: "朋友心情不好時常會找我訴苦，我也很願意成為那個溫柔接住他們情緒的人。", roleId: "emotional_soother", element: "water" },

        // Wood - 玄鹿
        { id: 9, text: "在群體中，大家常說只要有我在就會感到安心，我是那個默默支撐大家的人。", roleId: "spiritual_anchor", element: "wood" },
        { id: 10, text: "我非常重視安全感與穩定，對於保護我所愛的人和環境，我有著堅定的責任感。", roleId: "protector", element: "wood" },
        { id: 11, text: "我常覺得自己背負著原生家庭或家族的某種期待，這對我來說既是責任也是動力。", roleId: "family_mission", element: "wood" },
        { id: 12, text: "我能敏銳察覺環境中的能量變化，並直覺地知道該如何指引他人回到平衡。", roleId: "empathic_guide", element: "wood" },

        // Earth - 星狐
        { id: 13, text: "我喜歡探討生命的真理與哲學，並希望能將這些智慧分享給他人，啟發他們的靈性。", roleId: "spiritual_mentor", element: "earth" },
        { id: 14, text: "即便外界風風雨雨，我通常能保持內心的冷靜，按部就班地維持生活的秩序。", roleId: "stabilizer", element: "earth" },
        { id: 15, text: "我喜歡透過體驗不同的文化或生活方式來豐富我的視角，每一次體驗都是一種學習。", roleId: "sensory_traveler", element: "earth" },
        { id: 16, text: "我對世界充滿好奇，喜歡鑽研某個領域的深層知識，直到我完全理解它的原理。", roleId: "explorer", element: "earth" },

        // Metal - 雷角
        { id: 17, text: "我的人生經歷過劇烈的低谷或轉折，但我總能在痛苦中重生，變得更強大。", roleId: "transformer", element: "metal" },
        { id: 18, text: "看到社會上的不公義或過時的體制，我會有強烈的使命感想要去推動改革。", roleId: "change_maker", element: "metal" },
        { id: 19, text: "我討厭墨守成規，喜歡用顛覆性的新方法來解決老問題，當個破壞式創新的先鋒。", roleId: "innovator", element: "metal" },
        { id: 20, text: "我常能在無中生有中創造出全新的概念或產品，我是那個從 0 到 1 的創造者。", roleId: "inventor", element: "metal" }
    ],

    // 角色詳細資料庫
    roles: {
        // Fire Roles
        soul_navigator: {
            name: "靈魂領航 (Soul Navigator)",
            title: "世界改變者型",
            blessing: "你的靈魂，注定要走在許多人看不見的前方。你擁有指引他人穿越黑暗與未知的力量。當你懷疑自己是否太孤單、太超前時，請記得——領航者之所以孤獨，是因為他們看見了尚未被看見的世界。",
            career: "適合影響力的領域，如教育、導引、社會活動、文化產業等。",
            shadow: "肩負改變世界的使命，卻常感到孤獨與無法被完全理解。",
            wealth: "財富來自影響力的擴展，適用於建立品牌或提供高價值的服務。"
        },
        king_action: {
            name: "王者行動 (King Action)",
            title: "強大領袖型",
            blessing: "你是天生的引領者，靈魂自帶榮耀與行動的光芒。當你懷疑自己時，請記得：你不是為了證明，而是為了創造。真正的領袖，不是獨自扛起一切，而是懂得信任，懂得放手。",
            career: "具有強烈的目標導向，擅長決策與執政。適合管理層面、創業、領導工作。",
            shadow: "總是扛起責任，快速行動，但內心的孤獨與壓力無法向人訴說。",
            wealth: "對財務有野心，能透徹判斷累積財富。"
        },
        challenger: {
            name: "挑戰者 (Challenger)",
            title: "突破極限型",
            blessing: "你，是為了突破極限而來的靈魂。你不害怕失敗，甚至樂於挑戰不可能。但有時候，你會不自覺把每一步都當作戰場。請記得，真正的力量，不是燃燒殆盡的那一刻，而是你知道什麼時候該收、什麼時候該衝。",
            career: "適合運動、競技、創業、銷售、工程、投資、商業談判等需要高強度競爭的領域。",
            shadow: "不斷超越自己，但內心真正渴望的目標卻仍然模糊。",
            wealth: "財富來源多來自高風險高報酬的投資、創業、業績獎金等。"
        },
        soul_traveler: {
            name: "靈魂旅人 (Soul Traveler)",
            title: "成長追尋者",
            blessing: "你的靈魂，是自由的旅人。你不是為了安定而來，而是為了在流動中，找回自己的中心。當世界變幻莫測時，請記得——你擁有自己內在的羅盤。",
            career: "適合自由業、旅行工作、創意類產業，如藝術、寫作、教學等。",
            shadow: "不斷探索世界，卻始終找不到心靈真正的歸屬。",
            wealth: "對金錢態度自由，容易花錢在體驗與學習上。"
        },

        // Water Roles
        creative_expressor: {
            name: "創意表達 (Creative Expressor)",
            title: "靈感流動型",
            blessing: "你的靈魂，是自由而流動的。你擁有讓人感動的能力，無論是文字、聲音、影像，或是那無形中流動的感覺。請相信——靈魂的創作，不需要證明，它本身就有力量。",
            career: "適合藝術、設計、寫作、音樂、編劇、廣告、攝影、影像製作等領域。",
            shadow: "靈感豐富，卻時常陷入創作的瓶頸，懷疑自己的價值。",
            wealth: "財富來源來自作品、創意授權、個人品牌、聯名合作等。"
        },
        resonator: {
            name: "共鳴者 (Resonator)",
            title: "深具影響力的表達者",
            blessing: "你的存在，像一面溫柔的鏡子。你能感受世界的脈動，也能讓世界感受你的心。請相信——你的真實，才是最有力量的共鳴。當你說出內心的話，當你用靈魂去觸動世界，你不需要成為誰眼中的完美。",
            career: "適合公關、演講、行銷、媒體、藝術、寫作、教育等領域。",
            shadow: "總能理解別人的情感，卻無法清楚表達內心真正的渴望。",
            wealth: "能透過影響力變現，如開設課程、出版書籍、顧問服務等。"
        },
        connector: {
            name: "連結協調 (Connector)",
            title: "關係建立者",
            blessing: "你，是一位溫柔的橋樑。你總是默默地，讓人與人之間不再有距離。你是關係中的光，是連結中的核心。謝謝你，用善意與理解，讓這個世界更靠近彼此。",
            career: "適合人際關係領域，如銷售、公關、活動規劃等。",
            shadow: "擅長連結，但有時容易過度在意他人的想法。",
            wealth: "財富來自人脈與資源整合能力。"
        },
        emotional_soother: {
            name: "情感安撫 (Emotional Soother)",
            title: "深層支持型",
            blessing: "你的靈魂，是這世界的溫柔緩衝帶。你總是在他人受傷時第一個靠近，總是感受到那些沒被說出口的情緒。謝謝你，用愛包裹著這個世界。",
            career: "適合心理學、輔導、護理相關工作。",
            shadow: "總能給予別人安全感，但內心深處卻常感孤獨。",
            wealth: "透過長期合作關係來建立財富，適合發展個人品牌。"
        },

        // Wood Roles
        spiritual_anchor: {
            name: "心靈依靠 (Spiritual Anchor)",
            title: "溫暖陪伴型",
            blessing: "你，是這個世界最安靜、最堅實的支柱。你不是用語言說服，而是用陪伴療癒。你，就是別人心中可以依靠的光。謝謝你，用穩定與善良，守住了這個世界最柔軟的部分。",
            career: "適合療癒、教育、社會工作、靈性成長等。",
            shadow: "總是成為別人的依靠，卻無法找到真正能夠支持自己的人。",
            wealth: "財富來自於情感支持與療癒力。"
        },
        protector: {
            name: "庇護者 (Protector)",
            title: "穩定支持型",
            blessing: "你的靈魂，是穩定而堅定的存在。你總是在別人最需要的時候出現，給予支持與力量。但請記得——你也值得被照顧、被理解、被擁抱。你的穩定，不是因為你沒脆弱，而是你選擇溫柔地堅強。",
            career: "適合擔任管理者、人資、諮詢師、心理輔導、教師、社工等。",
            shadow: "總是為他人提供穩定，卻忽略了自己的內在需求。",
            wealth: "財富來自於長期穩定的積累，適合保守型投資。"
        },
        family_mission: {
            name: "家族使命 (Family Mission)",
            title: "受家族影響的突破者",
            blessing: "你，是為了帶著家族的靈魂走出新道路的人。你背負著不只是自己的夢想，也承載了來自上一代的期待與壓力。有時，你以為自己只是想證明，其實你真正想要的，是自由，是被看見。",
            career: "適合家族企業、品牌經營、文化傳承、教育、顧問、心理諮詢等領域。",
            shadow: "家族的期待與個人夢想總是拉扯，內心糾結，無法自由選擇。",
            wealth: "財富來源常與家族資源有關，但可透過個人品牌或創業增加自主性。"
        },
        empathic_guide: {
            name: "共感指引 (Empathic Guide)",
            title: "洞察指導型",
            blessing: "你是一位深刻感知世界的靈魂。你看見的，不只是表面，而是隱藏在言語背後的痛與渴望。這份感知，不是詛咒，而是禮物。謝謝你，用靜靜的理解與溫柔的觀照，守護著這個世界的靈魂層面。",
            career: "適合靈性指導、教育、身心靈療癒、心理學等。",
            shadow: "擁有高度的共感能力，但容易被別人的情緒影響。",
            wealth: "財富來自於內在智慧與影響力，可透過諮詢、課程創造收入。"
        },

        // Earth Roles
        spiritual_mentor: {
            name: "精神導師 (Spiritual Mentor)",
            title: "精神啟發型",
            blessing: "你是一位靈魂的引路人。你的眼中，看見的不只是現象，而是背後的真理。你的智慧，不是來自完美的過去，而是來自你選擇理解與轉化痛苦的勇氣。",
            career: "適合擔任指導者、講師、顧問、身心靈療癒者等角色。",
            shadow: "總能給別人方向，但自己有時也會感到迷失。",
            wealth: "財富來自於內在智慧與影響力，但不太注重物質財富。"
        },
        stabilizer: {
            name: "安定者 (Stabilizer)",
            title: "安定力量型",
            blessing: "你是這世界的穩定場域。當大家都在慌亂時，你還能安靜地站著。請記得：你的沉穩很珍貴，但你的脆弱，也值得被接住。謝謝你，用穩定的存在，撐起這世界中最需要信任的角落。",
            career: "適合長期發展的職業，如教育、行政管理、法律等。",
            shadow: "總是扮演支柱，習慣承擔責任，卻難以開口表達自己的需求。",
            wealth: "財富來自長期穩定的積累，適合保守型投資。"
        },
        sensory_traveler: {
            name: "感知旅行 (Sensory Traveler)",
            title: "多元體驗型",
            blessing: "你的靈魂，是流動的，是感性的，是永遠不被定義的。你在經驗中成長，在旅途中覺醒。謝謝你，用生命的多樣，提醒我們：活著，就是最大的靈魂藝術。",
            career: "適合旅游產業、自由職業者、攝影、作家等。",
            shadow: "對世界充滿好奇，卻時常在體驗之間迷失自我。",
            wealth: "通常來自多元收入模式，需建立長期收入管道。"
        },
        explorer: {
            name: "探索者 (Explorer)",
            title: "內在成長型",
            blessing: "你的靈魂，是不斷成長的種子。你總在探索，在嘗試，在一次次的經驗中，慢慢認識自己。請記得——你不是迷失，你是在蛻變。每一次轉彎，每一次停下，都是靈魂在說：『還有更適合我的地方。』",
            career: "適合研究、心理學、顧問、教育、文化探索等領域。",
            shadow: "對未知充滿興趣，但容易迷失在無限的選擇當中。",
            wealth: "賺錢模式偏向長期積累，如知識變現、投資等。"
        },

        // Metal Roles
        transformer: {
            name: "蛻變者 (Transformer)",
            title: "成長蛻變型",
            blessing: "你，是從黑暗中長出翅膀的靈魂。你不是天生強大，而是一次次選擇不放棄自己。你學會了走過悲傷、理解自己。請記得，你不必證明什麼。你已經很美，只是因為你是你。",
            career: "適合個人成長、心理學、輔導、精神治療等。",
            shadow: "過去的經歷帶來傷痕，但內心深處仍渴望重生。",
            wealth: "財富來自於自我價值的提升，適合專門服務或個人品牌。"
        },
        change_maker: {
            name: "變革者 (Change Maker)",
            title: "社會影響型",
            blessing: "你是一道穿透體制與沉默的力量。你的靈魂記得這個世界可以更好，所以你從不甘於現狀。你的存在，就是下一個時代的訊號。",
            career: "適合非營利組織、政策制定、媒體倡議、創新科技等。",
            shadow: "渴望改變世界，但有時會忽略自身的需求。",
            wealth: "來自創新解決方案，如募款、社會企業、知識變革。"
        },
        innovator: {
            name: "開創者 (Innovator)",
            title: "突破規則者",
            blessing: "你，是一位來打破限制的人。你的不順從，是靈魂的指引；你的叛逆，是世界轉化的開端。謝謝你，用勇氣與行動，讓世界有了新的可能性。",
            career: "適合AI開發、新創、連鎖品牌、新興媒體、NFT藝術等。",
            shadow: "無法忍受框架，但有時也會迷失在無限的可能性之中。",
            wealth: "適合透過數位化創新與高風險高回報投資創造財富。"
        },
        inventor: {
            name: "發明者 (Inventor)",
            title: "開拓新世界",
            blessing: "你是來開創新世界的靈魂。你不是為了被理解而活，而是為了引領人類看見不一樣的未來。在你走在前面的時候，也許會感到孤單，但請相信：你的靈魂選擇了這條路，是因為你能夠承擔它的光與火。",
            career: "熱愛創新，適合創業、產品開發、藝術創作等突破性工作。",
            shadow: "總是不斷挑戰與創新，卻難以找到真正的歸屬與共鳴。",
            wealth: "具備極佳的創造財富能力，經常想到新商業模式。"
        }
    }
};
