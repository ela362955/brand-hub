import { SoulIdData } from './soulId';
import { Element, SubMetric, ROLES } from './soulData';
import { COMPATIBILITY_RULES, getRoleIdByName } from './compatibilityData';

export interface CompatibilityResult {
  totalScore: number; // 0-100
  resonanceScore: number; // 0-100 (Similarity)
  complementScore: number; // 0-100 (Complementary)
  elementAnalysis: {
    strongestConnection: string;
    weakestConnection: string;
  };
  advice: string;
  relationshipType: string;
}

// Calculate Euclidean distance between two arrays
function calculateDistance(arr1: number[], arr2: number[]): number {
  let sum = 0;
  for (let i = 0; i < arr1.length; i++) {
    sum += Math.pow(arr1[i] - arr2[i], 2);
  }
  return Math.sqrt(sum);
}

// Calculate similarity (1 - normalized distance)
function calculateSimilarity(arr1: number[], arr2: number[], maxVal: number): number {
  const maxDist = Math.sqrt(arr1.length * Math.pow(maxVal, 2));
  const dist = calculateDistance(arr1, arr2);
  return Math.max(0, 1 - (dist / maxDist));
}

// Calculate complementarity (high in one matches low in other, or different peaks)
function calculateComplementarity(data1: SoulIdData, data2: SoulIdData): number {
  // Check if dominant elements are different
  const dom1Idx = data1.elements.indexOf(Math.max(...data1.elements));
  const dom2Idx = data2.elements.indexOf(Math.max(...data2.elements));
  
  let score = 0;
  
  // Different dominant elements is good for complementarity
  if (dom1Idx !== dom2Idx) score += 40;
  
  // Check if one's weakness is other's strength
  const weak1Idx = data1.elements.indexOf(Math.min(...data1.elements));
  const weak2Idx = data2.elements.indexOf(Math.min(...data2.elements));
  
  if (data2.elements[weak1Idx] > 30) score += 30; // User 2 covers User 1's weakness
  if (data1.elements[weak2Idx] > 30) score += 30; // User 1 covers User 2's weakness
  
  return Math.min(100, score);
}

export function analyzeCompatibility(user1: SoulIdData, user2: SoulIdData): CompatibilityResult {
  // 1. Resonance (Similarity)
  const elementSim = calculateSimilarity(user1.elements, user2.elements, 45);
  const subMetricSim = calculateSimilarity(user1.subMetrics, user2.subMetrics, 45);
  const resonanceScore = Math.round(((elementSim * 0.6) + (subMetricSim * 0.4)) * 100);
  
  // 2. Complementarity
  const complementScore = calculateComplementarity(user1, user2);
  
  // 3. Total Score (Weighted average)
  // Relationships need both similarity (to understand) and difference (to grow)
  // Ideal balance is often considered 60% similarity, 40% difference
  const totalScore = Math.round((resonanceScore * 0.6) + (complementScore * 0.4));
  
  // 4. Determine Relationship Type
  let relationshipType = "";
  let advice = "";
  
  // Check for special rules from CSV
  const rule1 = COMPATIBILITY_RULES[user1.roleId];
  const role2Name = ROLES[user2.roleId].name;
  
  // Check if User 2 is User 1's Best Match (Soul Mate)
  if (rule1 && (rule1.bestMatch.includes(role2Name) || getRoleIdByName(rule1.bestMatch) === user2.roleId)) {
    relationshipType = "天作之合 (Destined Match)";
    advice = "根據靈魂契約，你們是彼此命定的契合對象。你們的能量場天生互相吸引，能夠在深層次上互相理解與支持。這是一段充滿愛與靈性成長的關係。";
    // Boost scores for destined match
    // Manually construct result to avoid recursion
    const baseResult = {
      totalScore, resonanceScore, complementScore,
      elementAnalysis: { strongestConnection: "", weakestConnection: "" }, // Will be filled later
      advice, relationshipType
    };
    // Recalculate elements for the boosted result
    const elementNames = ["赤鷹", "風語", "玄鹿", "雷角", "星狐"];
    const diffs = user1.elements.map((v, i) => Math.abs(v - user2.elements[i]));
    const minDiffIdx = diffs.indexOf(Math.min(...diffs));
    const maxDiffIdx = diffs.indexOf(Math.max(...diffs));
    
    return {
      ...baseResult,
      totalScore: 95,
      resonanceScore: Math.max(resonanceScore, 90),
      complementScore: Math.max(complementScore, 90),
      elementAnalysis: {
        strongestConnection: elementNames[minDiffIdx],
        weakestConnection: elementNames[maxDiffIdx]
      }
    };
  } 
  // Check if User 2 is User 1's Best Partner (Growth Partner)
  else if (rule1 && (rule1.bestPartner.includes(role2Name) || getRoleIdByName(rule1.bestPartner) === user2.roleId)) {
    relationshipType = "最佳拍檔 (Perfect Partners)";
    advice = "你們是彼此在人生旅途中的最佳戰友。無論是工作合作還是生活相處，你們都能激發對方的潛能，共同創造出大於二的價值。";
    
    const elementNames = ["赤鷹", "風語", "玄鹿", "雷角", "星狐"];
    const diffs = user1.elements.map((v, i) => Math.abs(v - user2.elements[i]));
    const minDiffIdx = diffs.indexOf(Math.min(...diffs));
    const maxDiffIdx = diffs.indexOf(Math.max(...diffs));

    return {
      totalScore: 90,
      resonanceScore: Math.max(resonanceScore, 85),
      complementScore: Math.max(complementScore, 85),
      elementAnalysis: {
        strongestConnection: elementNames[minDiffIdx],
        weakestConnection: elementNames[maxDiffIdx]
      },
      advice,
      relationshipType
    };
  }
  // Default algorithmic analysis
  else if (resonanceScore > 80) {
    relationshipType = "靈魂雙生 (Soul Twins)";
    advice = "你們的靈魂頻率驚人地相似，無需多言就能互相理解。你們是彼此的鏡子，能深刻共感對方的喜怒哀樂。";
  } else if (complementScore > 80) {
    relationshipType = "完美互補 (Perfect Puzzle)";
    advice = "你們截然不同，卻能完美填補彼此的缺口。這是一段能帶來巨大成長的關係，雖然偶有摩擦，但能激發彼此的潛能。";
  } else if (totalScore > 75) {
    relationshipType = "和諧共振 (Harmonic Resonance)";
    advice = "你們在相似與相異之間取得了絕佳平衡。既有足夠的共同點建立連結，又有足夠的差異保持新鮮感與成長動力。";
  } else if (totalScore > 50) {
    relationshipType = "成長夥伴 (Growth Partners)";
    advice = "這是一段需要經營但充滿潛力的關係。你們看世界的方式不同，這正是互相學習的好機會。試著用對方的視角看問題。";
  } else {
    relationshipType = "修煉導師 (Karmic Teachers)";
    advice = "你們是彼此的修煉課題。這段關係可能會帶來挑戰，但正是這些挑戰會迫使你們跳脫舒適圈，學會包容與換位思考。";
  }
  
  // 5. Element Analysis
  const elementNames = ["赤鷹", "風語", "玄鹿", "雷角", "星狐"];
  const diffs = user1.elements.map((v, i) => Math.abs(v - user2.elements[i]));
  const minDiffIdx = diffs.indexOf(Math.min(...diffs));
  const maxDiffIdx = diffs.indexOf(Math.max(...diffs));
  
  return {
    totalScore,
    resonanceScore,
    complementScore,
    elementAnalysis: {
      strongestConnection: elementNames[minDiffIdx], // Most similar element
      weakestConnection: elementNames[maxDiffIdx]    // Most different element
    },
    advice,
    relationshipType
  };
}
