// All on-page wording. Topic keys stay in English so the API can recognise them.
export const TOPICS = ['Love', 'Work', 'A decision', 'Relationships', 'Myself']

export const TEXT = {
  en: {
    title: "Moonveil Tarot · A reading for what's on your mind",
    brand: 'Moonveil Tarot', home: 'Moonveil Tarot, back to the start', restart: 'Start over', language: 'Language',
    hero: 'Woodcut engraving of a hooded figure reaching for a star beside a tower',
    steps: ['Write it down', 'Pick a direction', 'Draw three cards'],
    positions: ['Situation', 'Obstacle', 'Guidance'],
    upright: 'upright', reversed: 'reversed',
    cardAlt: (name, way) => `${name}, ${way}`, quote: (q) => `“${q}”`,
    topics: { Love: 'Love', Work: 'Work', 'A decision': 'A decision', Relationships: 'Relationships', Myself: 'Myself' },
    ask: {
      label: 'I · Step one', note: 'Breathe · three cards', title: "What's on your mind today?",
      lead: "Anything weighing on you, or a question you can't put down. Tell me, and the cards will answer.",
      field: 'Your question', placeholder: "e.g. There's something I can't stop thinking about, and I want to know how to move forward…",
      topic: 'Topic (optional)', go: 'Begin the reading', busy: 'Listening…',
    },
    direction: { label: 'II · Step two', note: 'What the cards want to know', title: 'Which side of this do you want to look at?', back: 'Describe it again' },
    draw: {
      label: 'III · Step three', title: 'Draw three cards on instinct', done: 'Your three cards are in place',
      lead: 'Hold your question in mind, and pick the three cards from the full deck that feel right.',
      deck: 'Full 78-card deck', count: (n) => `Drawn ${n} / 3`, pick: (n) => `Draw card ${n} of 78`, picked: (p) => `Drawn as ${p}`,
      again: 'Draw again', back: 'Change direction', go: 'Read my cards', busy: 'Reading the cards…',
    },
    reading: { label: 'The reading', note: 'Your cards', unnoticed: 'What you may not have noticed', next: 'What you can do next', again: 'Read again' },
    support: {
      label: 'A pause', note: 'Before the cards', title: 'You deserve more than cards right now',
      lead: "It sounds like you may be going through something very painful. A tarot reading isn't the right help for this, but a person can be.",
      help: (us, world) => <>In the US, you can call or text {us} at any time. Elsewhere, {world} lists free support by country. If you are in immediate danger, call your local emergency number.</>,
      back: 'Back to the start',
    },
    offline: 'No connection. Check your internet and try again.', failed: 'The cards went quiet. Please try again.',
    footer: 'The cards are only a mirror · the answer is always within you', disclaimer: 'For reflection, not professional advice.', data: 'Card data:',
  },
  zh: {
    title: '月纱塔罗 · 为你的心事抽三张牌',
    brand: '月纱塔罗', home: '月纱塔罗，回到首页', restart: '重新开始', language: '语言',
    hero: '木刻版画：塔楼旁，一位披斗篷的人伸手迎向星星',
    steps: ['写下心事', '选择方向', '抽三张牌'],
    positions: ['现状', '阻碍', '指引'],
    upright: '正位', reversed: '逆位',
    cardAlt: (name, way) => `${name}，${way}`, quote: (q) => `“${q}”`,
    topics: { Love: '爱情', Work: '工作', 'A decision': '做决定', Relationships: '人际关系', Myself: '自我' },
    ask: {
      label: 'I · 第一步', note: '深呼吸 · 三张牌', title: '今天，你在想什么？',
      lead: '压在心上的事，或放不下的问题，都可以写下来，让牌来回应你。',
      field: '你的问题', placeholder: '例如：有件事我一直放不下，想知道接下来该怎么走……',
      topic: '主题（可不选）', go: '开始解读', busy: '正在倾听……',
    },
    direction: { label: 'II · 第二步', note: '牌想了解什么', title: '你想从哪个角度看这件事？', back: '重新描述' },
    draw: {
      label: 'III · 第三步', title: '凭直觉抽三张牌', done: '三张牌已就位',
      lead: '在心里默念你的问题，从整副牌中选出最有感觉的三张。',
      deck: '完整 78 张牌', count: (n) => `已抽 ${n} / 3`, pick: (n) => `抽第 ${n} 张牌，共 78 张`, picked: (p) => `已抽出：${p}`,
      again: '重新抽牌', back: '换个方向', go: '解读我的牌', busy: '正在解读……',
    },
    reading: { label: '解读', note: '你的牌', unnoticed: '你可能没有注意到的', next: '接下来可以做的事', again: '再抽一次' },
    support: {
      label: '先停一下', note: '在抽牌之前', title: '此刻，你需要的不只是塔罗',
      lead: '听起来，你可能正在经历非常痛苦的事。塔罗不是合适的帮助，但有人可以陪你一起面对。',
      help: (us, world) => <>如果你在美国，可以随时拨打或发短信至 {us}。在其他地区，可以在 {world} 查找当地的免费支持。如果你正处于紧急危险中，请立即拨打当地的急救电话。</>,
      back: '回到首页',
    },
    offline: '网络连接失败，请检查网络后再试。', failed: '牌暂时没有回应，请再试一次。',
    footer: '牌只是一面镜子 · 答案始终在你心里', disclaimer: '仅供自我反思，不能代替专业建议。', data: '英文牌义数据：',
  },
}
