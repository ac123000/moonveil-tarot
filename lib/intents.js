// Built-in directions for when the AI is unavailable. The first intent whose words
// appear in the question wins, so keep the specific ones above the general ones.
const I = (en, zh, EN, ZH) => ({ test: new RegExp(`\\b(?:${en})\\b|${zh}`, 'i'), en: pairs(EN), zh: pairs(ZH) })
const pairs = (rows) => rows.map(([title, detail]) => ({ title, detail }))

export const INTENTS = [
  I('my ex|his ex|her ex|ex[- ]?(?:boyfriend|girlfriend|husband|wife)|get(?:ting)? back together|break ?up|broke up|move on|moving on|miss (?:him|her|them)', '前任|前男友|前女友|复合|分手|放不下(?:他|她)|忘不了|忘不掉', [
    ['What is still unfinished', 'Look at the part of this story that never got an ending.'],
    ['The person or the memory', 'See whether you miss who they were, or who you were with them.'],
    ['What going back would cost', 'Weigh what would have to change for it to go differently.'],
    ['What letting go makes room for', 'Look at what is waiting on the other side of this.'],
  ], [
    ['还有什么没有结束', '看看这段故事里，哪一部分一直没有结局。'],
    ['想念的是人，还是回忆', '分清你想念的是对方，还是那时的自己。'],
    ['回头要付出什么', '如果想有不同的结果，什么必须先改变。'],
    ['放下之后会空出什么', '看看另一边有什么在等你。'],
  ]),
  I('text|texting|message|call|dm|reach out|reply|replied|respond|ghost(?:ed|ing)?', '发消息|发信息|发微信|联系(?:他|她|对方)|找(?:他|她)|回我|回复|不理我|已读', [
    ['What you hope they will say', 'Get honest about the answer you are really waiting for.'],
    ['What their silence is telling you', 'Look at what is known, and what you have been filling in.'],
    ['Reach out now, or wait', 'See which choice comes from calm and which from worry.'],
    ['What happens if you speak first', 'Look at how you would feel, whatever comes back.'],
  ], [
    ['你希望对方怎么回答', '诚实面对你真正在等的那句话。'],
    ['沉默在告诉你什么', '分清哪些是事实，哪些是你自己补上的。'],
    ['现在开口，还是再等等', '看看哪个选择出于平静，哪个出于不安。'],
    ['如果你先开口', '不管对方怎么回，看看你会是什么感受。'],
  ]),
  I('crush|likes? me|like (?:him|her)|feelings for|dating|date|single|soulmate|love life|find love', '暗恋|喜欢我|喜欢(?:他|她)|桃花|脱单|单身|约会|表白|告白|正缘', [
    ['What is real between you', 'Separate the signs you have seen from the ones you hope for.'],
    ['What makes you hold back', 'Look at the fear that keeps this unspoken.'],
    ['What you are ready for', 'See what kind of love you have room for now.'],
    ['How to let yourself be seen', 'Find one small, honest way to show up.'],
  ], [
    ['你们之间真实的部分', '分清你看到的信号，和你期待的信号。'],
    ['是什么让你不敢靠近', '看看让这份心意说不出口的担心。'],
    ['你准备好迎接什么', '看看现在的你，适合怎样的感情。'],
    ['如何让对方看见你', '找到一个小而真诚的表达方式。'],
  ]),
  I('boyfriend|girlfriend|husband|wife|partner|marriage|marry|married|cheat(?:ing|ed)?|relationship', '男朋友|女朋友|男友|女友|老公|老婆|丈夫|妻子|伴侣|结婚|婚姻|出轨|这段感情', [
    ['What this relationship needs now', 'Look at the need underneath the last argument.'],
    ['What has gone unsaid', 'Name the thing one of you keeps stepping around.'],
    ['Where you are giving too much', 'See whether the balance still feels fair to you.'],
    ['What staying or changing asks', 'Look at the effort each path would take.'],
  ], [
    ['这段关系现在需要什么', '看看最近的争执下面，藏着什么需要。'],
    ['什么一直没有说出口', '说出你们总是绕开的那件事。'],
    ['你在哪里付出太多', '看看这份平衡对你是否仍然公平。'],
    ['留下或改变各要什么', '看看每条路需要付出的努力。'],
  ]),
  I('quit(?:ting)?|resign|leave my job|leaving my job|laid off|layoff|burn(?:ed|t)? ?out|hate my job', '辞职|离职|裸辞|被裁|裁员|不想上班|职业倦怠', [
    ['What you are really leaving', 'See whether it is the job, the people or the pace.'],
    ['What is keeping you there', 'Look at which reasons are practical and which are fear.'],
    ['What you would walk toward', 'Name what comes next, beyond simply getting away.'],
    ['Whether now is the moment', 'Look at what would make the timing feel solid.'],
  ], [
    ['你真正想离开的是什么', '看看是工作本身、人，还是节奏。'],
    ['是什么让你留下', '分清哪些是现实考虑，哪些是害怕。'],
    ['你想走向哪里', '除了逃离，也说清楚下一站。'],
    ['现在是不是时候', '看看还缺什么，时机才算稳妥。'],
  ]),
  I('job|interview|offer|hired|hiring|promotion|raise|career|resume|recruiter', '找工作|面试|录用|升职|加薪|跳槽|求职|简历|职业|转行', [
    ['What you bring that they need', 'Look at the strength you have been underselling.'],
    ['What stands in your way', 'See the doubt or gap that keeps slowing you down.'],
    ['Is this the right door', 'Check whether the role fits the life you want.'],
    ['Your strongest next move', 'Find the one step that would shift your odds.'],
  ], [
    ['你的优势在哪里', '看看你一直低估的那项能力。'],
    ['是什么挡在前面', '看清让你慢下来的疑虑或差距。'],
    ['这扇门适合你吗', '想想这个机会是否符合你要的生活。'],
    ['下一步怎么走最有力', '找到最能改变局面的那一步。'],
  ]),
  I('boss|manager|coworkers?|colleagues?|team|project|startup|business|client|work', '老板|领导|同事|团队|项目|创业|生意|客户|工作|公司', [
    ['Where the friction comes from', 'Look at what is making this harder than it should be.'],
    ['What is yours to carry', 'Separate your part from what others have handed you.'],
    ['Whether this deserves your energy', 'Weigh what it gives back against what it takes.'],
    ['The next move worth making', 'Find the step that brings the most clarity.'],
  ], [
    ['阻力从哪里来', '看看是什么让这件事比想象中更难。'],
    ['哪些才是你的责任', '分清你的部分，和别人推给你的部分。'],
    ['它值得你的精力吗', '比一比它给你的，和它消耗你的。'],
    ['下一步最值得做什么', '找到最能让局面变清楚的那一步。'],
  ]),
  I('money|afford|debt|invest(?:ing|ment)?|buy(?:ing)?|rent|salary|financ(?:es|ial)', '钱|财运|投资|买房|买车|房租|负债|存款|收入', [
    ['What security means to you', 'Look at the feeling you want the money to bring.'],
    ['The worry behind the numbers', 'Name the fear that makes this feel so urgent.'],
    ['What you may be overlooking', 'Check the cost or the help you have not counted.'],
    ['A steadier way forward', 'Find one calm, practical step to take first.'],
  ], [
    ['安全感对你意味着什么', '看看你希望钱带来怎样的感受。'],
    ['数字背后的担心', '说出让这件事显得紧迫的恐惧。'],
    ['你可能忽略了什么', '看看还没算进去的代价或帮助。'],
    ['更稳妥的走法', '找到一个冷静、实际的第一步。'],
  ]),
  I('mov(?:e|ing) (?:to|out|in|away|back|abroad)|relocat\\w*|abroad|travel|trip|new city', '搬家|搬到|换城市|出国|回国|旅行|旅游|异地', [
    ['What is calling you there', 'Look at what this place stands for in your mind.'],
    ['What you would leave behind', 'Name what you would miss, and what you would not.'],
    ['What will come with you', 'See which worries a new place would not solve.'],
    ['How to know you are ready', 'Look at what would let you go with a light heart.'],
  ], [
    ['是什么在吸引你', '看看那个地方在你心里代表什么。'],
    ['你会留下什么', '想想哪些会想念，哪些不会。'],
    ['什么会跟着你走', '看看哪些烦恼换个地方也还在。'],
    ['怎样才算准备好', '看看什么能让你走得安心。'],
  ]),
  I('exams?|tests?|school|college|stud(?:y|ying)|grad(?:e|es|uate)|thesis|degree', '考试|考研|考公|学校|读书|学习|成绩|论文|毕业|留学|申请', [
    ['What is blocking your focus', 'Look at what keeps pulling your attention away.'],
    ['The pressure you are under', 'See whose expectations you are carrying.'],
    ['What you already know well', 'Notice the ground you have already covered.'],
    ['How to use the time left', 'Find the one thing that deserves your energy first.'],
  ], [
    ['是什么分散了你', '看看什么总在拉走你的注意力。'],
    ['你承受的压力', '看看你背负的是谁的期待。'],
    ['你其实已经掌握的', '看见你已经走过的那段路。'],
    ['剩下的时间怎么用', '找到最值得先投入的一件事。'],
  ]),
  I('friends?|friendship|roommate|mom|mother|dad|father|parents?|family|sister|brother|son|daughter|kids?', '朋友|闺蜜|兄弟|室友|妈妈|爸爸|母亲|父亲|父母|家人|家里|姐姐|妹妹|哥哥|弟弟|孩子|儿子|女儿', [
    ['What you each need to hear', 'Look at the words that would change the mood between you.'],
    ['The old pattern underneath', 'See the role you slip back into around them.'],
    ['Where your boundary is', 'Find the line that keeps both care and respect.'],
    ['How to open the conversation', 'Look for a gentle first sentence.'],
  ], [
    ['你们各自想听到什么', '看看哪句话能改变你们之间的气氛。'],
    ['下面的旧模式', '看看你在对方面前总会变回哪个角色。'],
    ['你的边界在哪里', '找到既有关心也有尊重的那条线。'],
    ['如何开口谈这件事', '找一句温和的开场白。'],
  ]),
  I('tired|anxious|anxiety|stress(?:ed)?|worr(?:y|ied|ying)|overthink\\w*|lost|stuck|lonely|sad|afraid|scared|confused', '累|焦虑|压力|担心|想太多|内耗|迷茫|孤独|难过|害怕|不开心|烦', [
    ['What this feeling is asking for', 'Listen to it as a message, not a flaw.'],
    ['What you can set down', 'Find the weight that was never yours to hold.'],
    ['Where your energy leaks', 'Look at what drains you without giving back.'],
    ['One kind thing for yourself', 'Find a small comfort you could allow today.'],
  ], [
    ['这份感受在提醒你什么', '把它当成讯息，而不是缺点。'],
    ['什么可以先放下', '找到那份本不属于你的重量。'],
    ['你的精力流向了哪里', '看看什么一直在消耗你，却没有回报。'],
    ['对自己好一点', '找到今天可以给自己的一点安慰。'],
  ]),
  I('should i|or not|choose|choice|decide|decision|whether', '该不该|要不要|还是|选择|决定|选哪', [
    ['What each path asks of you', 'Weigh the cost of the choice as well as its promise.'],
    ['What you would regret more', 'Look back at this moment from a year away.'],
    ['Whose voice you are hearing', 'Separate your own wish from other people’s advice.'],
    ['What you already know', 'Listen for the answer you keep coming back to.'],
  ], [
    ['每条路要你付出什么', '看见选择的好处，也看见它的代价。'],
    ['哪一个会更让你后悔', '站在一年以后回头看这一刻。'],
    ['你听见的是谁的声音', '分清自己的心愿和别人的建议。'],
    ['你其实已经知道的', '听听那个反复浮现的答案。'],
  ]),
]

const hash = (s) => [...s].reduce((h, c) => (Math.imul(h, 31) + c.codePointAt(0)) >>> 0, 7)

// Three of the intent's four angles. The wording of the question decides which, so
// different questions on one subject still get a different set.
export function matchIntent(question, lang) {
  const intent = question && INTENTS.find((i) => i.test.test(question))
  if (!intent) return null
  const skip = hash(question) % 4
  return intent[lang].filter((_, i) => i !== skip)
}
