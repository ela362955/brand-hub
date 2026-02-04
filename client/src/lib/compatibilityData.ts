import { RoleId } from './soulData';

export interface CompatibilityRule {
  roleId: RoleId;
  roleName: string;
  bestMatch: string; // 適合交往對象
  bestPartner: string; // 適合交友對象
  description: string; // 核心描述
}

// Map CSV role names to Role IDs
// Note: Some names in CSV might slightly differ from soulData.ts, mapping them carefully
const NAME_TO_ID_MAP: Record<string, RoleId> = {
  '王者行動': 'king_of_action',
  '發明者': 'inventor',
  '家族使命者': 'family_mission',
  '靈魂共鳴者': 'resonator',
  '創意表達者': 'creative_expressor',
  '靈魂旅人': 'soul_traveler',
  '心靈依靠者': 'spiritual_anchor',
  '庇護者': 'protector',
  '精神導師': 'spiritual_mentor',
  '挑戰者': 'challenger',
  '探索者': 'explorer',
  '情感安撫者': 'emotional_soother',
  '連結協調者': 'connector',
  '感知旅行者': 'sensory_traveler',
  '蛻變者': 'transformer',
  '變革者': 'change_maker',
  '開創者': 'innovator',
  '共感指引者': 'empathic_guide',
  '靈魂領航者': 'soul_navigator',
  '安定者': 'stabilizer'
};

// Reverse map for looking up IDs from CSV content
export const getRoleIdByName = (name: string): RoleId | undefined => {
  // Try exact match
  if (NAME_TO_ID_MAP[name]) return NAME_TO_ID_MAP[name];
  
  // Try partial match (e.g., "王者行動（強大領袖型）" -> "王者行動")
  const key = Object.keys(NAME_TO_ID_MAP).find(k => name.includes(k));
  return key ? NAME_TO_ID_MAP[key] : undefined;
};

export const COMPATIBILITY_RULES: Record<RoleId, CompatibilityRule> = {
  'king_of_action': {
    roleId: 'king_of_action',
    roleName: '王者行動',
    bestMatch: '心靈依靠者',
    bestPartner: '靈魂共鳴者',
    description: '你天生具有強烈的野心與領袖氣質，能夠快速行動並帶領團隊前進。'
  },
  'inventor': {
    roleId: 'inventor',
    roleName: '發明者',
    bestMatch: '創意表達者',
    bestPartner: '靈魂旅人',
    description: '你擁有無限的創新精神，總是在挑戰現狀，尋找新的可能性。'
  },
  'family_mission': {
    roleId: 'family_mission',
    roleName: '家族使命者',
    bestMatch: '靈魂共鳴者',
    bestPartner: '靈魂領航者',
    description: '你肩負家族的期望，內心渴望突破，但又受到家族價值觀的影響。'
  },
  'resonator': {
    roleId: 'resonator',
    roleName: '靈魂共鳴者',
    bestMatch: '挑戰者',
    bestPartner: '庇護者',
    description: '你的存在像是一面鏡子，總是在吸收並反映世界給你的能量。'
  },
  'creative_expressor': {
    roleId: 'creative_expressor',
    roleName: '創意表達者',
    bestMatch: '變革者',
    bestPartner: '靈魂旅人',
    description: '你擁有無限的創意與表達能力，能夠透過藝術、文字、音樂或溝通方式影響世界。'
  },
  'soul_traveler': {
    roleId: 'soul_traveler',
    roleName: '靈魂旅人',
    bestMatch: '感知旅行者',
    bestPartner: '精神導師',
    description: '你的人生充滿變化與學習，對未知世界有極大的好奇心。'
  },
  'spiritual_anchor': {
    roleId: 'spiritual_anchor',
    roleName: '心靈依靠者',
    bestMatch: '開創者', // CSV says "突破開創者", mapping to innovator
    bestPartner: '感知旅行者',
    description: '你的內在充滿溫暖與療癒力，天生能夠影響他人的情緒，為他們帶來平靜與安慰。'
  },
  'protector': {
    roleId: 'protector',
    roleName: '庇護者',
    bestMatch: '挑戰者',
    bestPartner: '靈魂共鳴者',
    description: '你天生擁有深厚的穩定能量，能夠作為家庭、團隊或社群中的堅實支柱。'
  },
  'spiritual_mentor': {
    roleId: 'spiritual_mentor',
    roleName: '精神導師',
    bestMatch: '靈魂旅人',
    bestPartner: '探索者',
    description: '你是天生的精神導師，能夠用你的聲音、思想或能量影響他人，帶來啟發與指引。'
  },
  'challenger': {
    roleId: 'challenger',
    roleName: '挑戰者',
    bestMatch: '靈魂共鳴者',
    bestPartner: '庇護者',
    description: '你天生就是一名挑戰者，總是想要突破自我，挑戰不可能的極限。'
  },
  'explorer': {
    roleId: 'explorer',
    roleName: '探索者',
    bestMatch: '連結協調者',
    bestPartner: '精神導師',
    description: '你充滿求知慾望，渴望探索世界，找到真正適合自己的道路。'
  },
  'emotional_soother': {
    roleId: 'emotional_soother',
    roleName: '情感安撫者',
    bestMatch: '挑戰者',
    bestPartner: '創意表達者',
    description: '你具有強烈的療癒能量，總是能夠為周圍的人帶來平靜與安慰。'
  },
  'connector': {
    roleId: 'connector',
    roleName: '連結協調者',
    bestMatch: '感知旅行者',
    bestPartner: '情感安撫者',
    description: '你擅長吸收並反映世界的能量，能夠用聲音、創意影響他人。'
  },
  'sensory_traveler': {
    roleId: 'sensory_traveler',
    roleName: '感知旅行者',
    bestMatch: '心靈依靠者',
    bestPartner: '變革者',
    description: '你對世界充滿好奇，喜歡不斷學習與體驗新事物。'
  },
  'transformer': {
    roleId: 'transformer',
    roleName: '蛻變者',
    bestMatch: '創意表達者',
    bestPartner: '家族使命者',
    description: '你渴望從內在找到真正的自己，並勇敢突破過去的限制。'
  },
  'change_maker': {
    roleId: 'change_maker',
    roleName: '變革者',
    bestMatch: '心靈依靠者',
    bestPartner: '創意表達者',
    description: '你的使命是改變社會，你擁有強烈的信念與執行力，能夠帶動群體的轉變。'
  },
  'innovator': {
    roleId: 'innovator',
    roleName: '開創者',
    bestMatch: '靈魂共鳴者',
    bestPartner: '王者行動',
    description: '你擁有無畏的精神，勇於挑戰現有框架與社會規則。'
  },
  'empathic_guide': {
    roleId: 'empathic_guide',
    roleName: '共感指引者',
    bestMatch: '連結協調者',
    bestPartner: '靈魂共鳴者',
    description: '你的靈魂渴望幫助他人，並透過療癒的過程來了解世界。'
  },
  'soul_navigator': {
    roleId: 'soul_navigator',
    roleName: '靈魂領航者',
    bestMatch: '創意表達者',
    bestPartner: '心靈依靠者',
    description: '擁有強大的影響力能改變世界，但是否也願意讓自己被引導，找到更高的方向？'
  },
  'stabilizer': {
    roleId: 'stabilizer',
    roleName: '安定者',
    bestMatch: '王者行動',
    bestPartner: '情感安撫者',
    description: '你擁有穩定而溫暖的能量，總能讓人感到安心。'
  }
};
