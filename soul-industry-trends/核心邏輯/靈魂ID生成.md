# 靈魂ID生成 (soulId.ts) 原始碼

```tsx
import { RoleId, Element, SubMetric } from './soulData';

// Simple base62 encoding for compact IDs
const BASE62 = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

function toBase62(num: number): string {
  if (num === 0) return "0";
  let s = "";
  while (num > 0) {
    s = BASE62[num % 62] + s;
    num = Math.floor(num / 62);
  }
  return s;
}

function fromBase62(s: string): number {
  let num = 0;
  for (let i = 0; i < s.length; i++) {
    num = num * 62 + BASE62.indexOf(s[i]);
  }
  return num;
}

// Map Role IDs to short codes (0-19)
const ROLE_CODES: Record<RoleId, number> = {
  'king_of_action': 0,
  'inventor': 1,
  'challenger': 2,
  'family_mission': 3,
  'resonator': 4,
  'creative_expressor': 5,
  'soul_navigator': 6,
  'soul_traveler': 7,
  'explorer': 8,
  'spiritual_mentor': 9,
  'protector': 10,
  'innovator': 11,
  'change_maker': 12,
  'transformer': 13,
  'emotional_soother': 14,
  'spiritual_anchor': 15,
  'empathic_guide': 16,
  'sensory_traveler': 17,
  'connector': 18,
  'stabilizer': 19
};

const REVERSE_ROLE_CODES = Object.entries(ROLE_CODES).reduce((acc, [k, v]) => {
  acc[v] = k as RoleId;
  return acc;
}, {} as Record<number, RoleId>);

export interface SoulIdData {
  roleId: RoleId;
  elements: number[]; // [re, wv, md, th, sf]
  subMetrics: number[]; // [sa, si, inn]
}

/**
 * Generates a unique Soul ID based on role and scores
 * Format: {RoleCode}-{EncodedScores}-{RandomSuffix}
 * Example: K2-7X9Y-A1
 */
export function generateSoulId(data: SoulIdData): string {
  const roleCode = ROLE_CODES[data.roleId];
  
  // Encode scores into a single large number then base62
  // Elements (max 45): 5 * 6 bits = 30 bits
  // SubMetrics (max 45): 3 * 6 bits = 18 bits
  // Total ~48 bits, fits in safe integer
  
  let scoreNum = BigInt(0);
  
  // Pack elements
  data.elements.forEach(score => {
    scoreNum = (scoreNum << BigInt(6)) + BigInt(score);
  });
  
  // Pack submetrics
  data.subMetrics.forEach(score => {
    scoreNum = (scoreNum << BigInt(6)) + BigInt(score);
  });
  
  const scoreStr = toBase62(Number(scoreNum));
  
  // Add random suffix for uniqueness (2 chars)
  const randomSuffix = toBase62(Math.floor(Math.random() * 3844)); // 62^2
  
  // Role prefix (e.g., 0 -> A, 1 -> B...)
  const rolePrefix = BASE62[roleCode + 10]; // Offset to avoid numbers at start
  
  return `${rolePrefix}${scoreStr}${randomSuffix}`;
}

/**
 * Decodes a Soul ID back into score data
 */
export function decodeSoulId(soulId: string): SoulIdData | null {
  try {
    if (!soulId || soulId.length < 5) return null;
    
    const roleChar = soulId[0];
    const roleCode = BASE62.indexOf(roleChar) - 10;
    const roleId = REVERSE_ROLE_CODES[roleCode];
    
    if (!roleId) return null;
    
    const scorePart = soulId.slice(1, -2); // Remove prefix and random suffix
    let scoreNum = BigInt(fromBase62(scorePart));
    
    const subMetrics: number[] = [];
    const elements: number[] = [];
    
    // Unpack submetrics (reverse order)
    for (let i = 0; i < 3; i++) {
      subMetrics.unshift(Number(scoreNum & BigInt(63)));
      scoreNum = scoreNum >> BigInt(6);
    }
    
    // Unpack elements (reverse order)
    for (let i = 0; i < 5; i++) {
      elements.unshift(Number(scoreNum & BigInt(63)));
      scoreNum = scoreNum >> BigInt(6);
    }
    
    return {
      roleId,
      elements,
      subMetrics
    };
  } catch (e) {
    console.error("Error decoding Soul ID:", e);
    return null;
  }
}

```