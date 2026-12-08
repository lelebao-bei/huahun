// 十二种花签：花性 × 花姿 × 花期
const SEX = { O: '外放', I: '内敛' };
const POSTURE = { S: '柔软', F: '坚韧' };
const PERIOD = { E: '初绽', M: '盛放', L: '迟开' };

const COMBOS = [
  { code: 'OSE', sex: 'O', posture: 'S', period: 'E', label: '外放 · 柔软 · 初绽' },
  { code: 'OSM', sex: 'O', posture: 'S', period: 'M', label: '外放 · 柔软 · 盛放' },
  { code: 'OSL', sex: 'O', posture: 'S', period: 'L', label: '外放 · 柔软 · 迟开' },
  { code: 'OFE', sex: 'O', posture: 'F', period: 'E', label: '外放 · 坚韧 · 初绽' },
  { code: 'OFM', sex: 'O', posture: 'F', period: 'M', label: '外放 · 坚韧 · 盛放' },
  { code: 'OFL', sex: 'O', posture: 'F', period: 'L', label: '外放 · 坚韧 · 迟开' },
  { code: 'ISE', sex: 'I', posture: 'S', period: 'E', label: '内敛 · 柔软 · 初绽' },
  { code: 'ISM', sex: 'I', posture: 'S', period: 'M', label: '内敛 · 柔软 · 盛放' },
  { code: 'ISL', sex: 'I', posture: 'S', period: 'L', label: '内敛 · 柔软 · 迟开' },
  { code: 'IFE', sex: 'I', posture: 'F', period: 'E', label: '内敛 · 坚韧 · 初绽' },
  { code: 'IFM', sex: 'I', posture: 'F', period: 'M', label: '内敛 · 坚韧 · 盛放' },
  { code: 'IFL', sex: 'I', posture: 'F', period: 'L', label: '内敛 · 坚韧 · 迟开' }
];

// 花境同分时的裁决优先级：先看副花境得分，再按此顺序
const PRIORITY = [0, 1, 2, 3, 4, 5, 6, 7];

// 三朵传说花：不是算出来的，是攒出来的
const LEGENDARY = [
  {
    name: '雪莲',
    en: 'Snow Lotus',
    family: '霜雪',
    essence: '在离天最近的地方，替所有不敢开的花，开一次。',
    copy: '你身上有一种近乎苛刻的纯粹。你不是不懂人情，你只是不肯把自己弄脏。你走过的路比同龄人冷，也比同龄人高。你要记得：干净很贵，但不必用孤独来付账。',
    condition: '十道花境题几乎全部指向同一个花境（目标花境得分 ≥ 13）',
    trigger: 'top === 10 || bestScore >= 13'
  },
  {
    name: '昙花',
    en: 'Epiphyllum',
    family: '烟雨',
    essence: '只开一夜，也要把整夜的月光用完。',
    copy: '你是那种“当下感”极强的人。你知道很多美好留不住，所以你在拥有的时候格外用力。你的问题从来不是不够珍惜，而是太清楚一切都会过去。试着相信一次“明天还在”。',
    condition: '至少三个花境并列最高，且最高分 ≥ 6（你的底色是流动的）',
    trigger: 'coLeaders >= 3 && bestScore >= 5'
  },
  {
    name: '彼岸花',
    en: 'Lycoris',
    family: '烟雨',
    essence: '花开不见叶，叶生不见花，我把想念开在两者之间。',
    copy: '你心里住着两个相反的自己，一个想靠近，一个想逃开。你不是优柔寡断，你只是同时看得见两边的道理。你这一生的功课，是允许自己只选一边，而不必为另一边道歉。',
    condition: '恰好两个花境并列最高，且最高分 ≥ 8、两族副花境得分相同',
    trigger: 'coLeaders === 2 && bestScore >= 8 && subEqual'
  }
];

module.exports = { SEX, POSTURE, PERIOD, COMBOS, PRIORITY, LEGENDARY };
