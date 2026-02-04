/**
 * 子維度成長建議系統
 * 基於用戶的子維度分數提供具體、可行的成長建議
 */

export interface GrowthAdvice {
  dimension: string;
  score: number;
  level: 'low' | 'medium' | 'high' | 'very_high';
  description: string;
  recommendations: string[];
  affirmation: string;
}

/**
 * 根據分數確定等級
 */
function getScoreLevel(score: number): 'low' | 'medium' | 'high' | 'very_high' {
  if (score < 15) return 'low';
  if (score < 25) return 'medium';
  if (score < 35) return 'high';
  return 'very_high';
}

/**
 * 自我覺醒維度的成長建議
 */
export function getSelfAwakeningAdvice(score: number): string[] {
  const level = getScoreLevel(score);
  
  const adviceMap = {
    low: {
      recommendations: [
        '開始每日冥想或靜坐練習，即使只有5-10分鐘也能幫助你連結內在',
        '寫日記或反思日誌，記錄你的感受、想法和發現',
        '尋找一位導師或心理諮商師，協助你深入了解自己',
        '參加自我探索的工作坊或課程，與志同道合的人交流',
        '定期進行自我評估，觀察你在不同情況下的反應模式'
      ]
    },
    medium: {
      recommendations: [
        '深化你的冥想或靈性修行，探索更深層的自我認識',
        '閱讀關於心理學、靈性成長的書籍，擴展你的視野',
        '進行更深入的自我反思，問自己更有挑戰性的問題',
        '尋求新的經驗和挑戰，讓自己在不同環境中認識自己',
        '建立與他人深度對話的習慣，從他人的反饋中認識自己'
      ]
    },
    high: {
      recommendations: [
        '將你的自我認識轉化為行動，根據你的價值觀做出選擇',
        '幫助他人進行自我探索，分享你的智慧和經驗',
        '持續挑戰自己，在新的領域中發現自己的潛能',
        '建立一個反思和成長的社群，與他人共同進化',
        '探索你的人生目的，思考你想要如何貢獻世界'
      ]
    },
    very_high: {
      recommendations: [
        '成為他人的引導者，用你的經驗幫助他人找到自己',
        '創造一個平台或社群，促進他人的自我探索和成長',
        '進行更高層次的靈性探索，探索存在的深層意義',
        '將你的自我認識與社會貢獻結合，創造更大的影響',
        '持續進化，不斷深化你對生命和自我的理解'
      ]
    }
  };

  return adviceMap[level].recommendations;
}

/**
 * 社會影響維度的成長建議
 */
export function getSocialImpactAdvice(score: number): string[] {
  const level = getScoreLevel(score);
  
  const adviceMap = {
    low: {
      recommendations: [
        '開始參與社區活動或志願服務，逐漸建立你的影響力',
        '發展你的溝通技能，學習如何更有效地表達自己',
        '尋找一個你熱情的事業或議題，開始分享你的想法',
        '建立小型的人脈網絡，與志同道合的人連結',
        '練習傾聽和同理心，理解他人的需求和想法'
      ]
    },
    medium: {
      recommendations: [
        '擴大你的影響範圍，尋求更多的機會去分享你的想法',
        '發展領導力，學習如何更有效地帶領和激勵他人',
        '建立你的個人品牌或平台，讓更多人聽到你的聲音',
        '參與更大規模的社會項目或倡議',
        '尋求導師，學習如何最大化你的社會影響'
      ]
    },
    high: {
      recommendations: [
        '利用你的影響力推動有意義的社會變革',
        '建立或加入一個使命驅動的組織，創造系統性的改變',
        '成為一個公眾人物或思想領袖，分享你的願景',
        '指導和培養下一代的領導者',
        '思考你想要留下的遺產，以及如何最大化你的長期影響'
      ]
    },
    very_high: {
      recommendations: [
        '承擔更大的責任，引領社會級別的變革',
        '建立一個運動或倡議，聚集更多人為共同目標努力',
        '成為一位導師和教練，幫助其他領導者成長',
        '思考如何用你的影響力解決全球性的問題',
        '創造一個持久的遺產，讓你的影響力超越時間'
      ]
    }
  };

  return adviceMap[level].recommendations;
}

/**
 * 創新能力維度的成長建議
 */
export function getInnovationAdvice(score: number): string[] {
  const level = getScoreLevel(score);
  
  const adviceMap = {
    low: {
      recommendations: [
        '開始進行創意練習，如頭腦風暴、創意寫作或藝術創作',
        '學習設計思維或創新方法論，為你的想法提供框架',
        '閱讀關於創新和創業的書籍，激發你的想像力',
        '尋求新的經驗和視角，挑戰你的假設',
        '與創意人士交流，讓他們的想法啟發你'
      ]
    },
    medium: {
      recommendations: [
        '系統地發展你的創新思維，參加創新工作坊或課程',
        '實踐你的想法，從失敗中學習',
        '建立一個創新的習慣，定期進行創意練習',
        '尋求反饋和合作，讓他人幫助你完善你的想法',
        '探索跨領域的知識，將不同的想法結合成新的創新'
      ]
    },
    high: {
      recommendations: [
        '將你的創新想法轉化為現實，創辦項目或企業',
        '建立一個創新的文化或環境，激勵他人的創新思維',
        '成為一個創新的倡導者，推動組織或社會的創新',
        '探索新的技術或方法，保持你的創新優勢',
        '分享你的創新過程和經驗，幫助他人成為創新者'
      ]
    },
    very_high: {
      recommendations: [
        '領導創新運動，推動行業或社會的轉變',
        '建立創新生態系統，培養其他創新者',
        '探索前沿領域，創造全新的可能性',
        '成為一位創新顧問或導師，幫助組織和個人創新',
        '思考如何用你的創新能力解決人類面臨的最大挑戰'
      ]
    }
  };

  return adviceMap[level].recommendations;
}

/**
 * 獲取所有子維度的成長建議
 */
export function getAllGrowthAdvice(subMetrics: Record<string, number>): string[][] {
  return [
    getSelfAwakeningAdvice(subMetrics.self_awakening || 0),
    getSocialImpactAdvice(subMetrics.social_impact || 0),
    getInnovationAdvice(subMetrics.innovation || 0)
  ];
}
