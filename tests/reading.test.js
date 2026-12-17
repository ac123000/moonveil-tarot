import test from 'node:test'
import assert from 'node:assert/strict'
import { CARDS } from '../lib/cards.js'
import { existsSync } from 'node:fs'
import { getDirections, getReading } from '../lib/reading.js'
import { CARDS_ZH } from '../lib/cards-zh.js'
import { allowed } from '../lib/handler.js'

const spread = [{ id: 'the-fool' }, { id: 'the-emperor', reversed: true }, { id: 'king-of-swords' }]
const key = { GEMINI_API_KEY: 'test' }
const reply = (obj, ok = true) => async () => ({ ok, status: ok ? 200 : 500, json: async () => ({ candidates: [{ content: { parts: [{ text: JSON.stringify(obj) }] } }] }) })

test('78 unique cards, each with an image', () => {
  assert.equal(new Set(CARDS.map((c) => c.id)).size, 78)
  for (const c of CARDS) assert.ok(existsSync(`public/cards/${c.id}.webp`), c.id)
})
test('works without an AI key', async () => {
  assert.equal((await getDirections({ topic: 'Work' }, {})).directions.length, 3)
  const r = await getReading({ question: 'What next?', cards: spread }, {})
  assert.equal(r.source, 'built-in')
  assert.equal(r.meanings[1], CARDS.find((c) => c.id === 'the-emperor').reversed)
})
test('rejects bad input', async () => {
  await assert.rejects(getDirections({}, {}), /question/)
  await assert.rejects(getDirections({ question: 'x'.repeat(301) }, {}), /300/)
  await assert.rejects(getReading({ topic: 'Love', cards: [spread[0], spread[0], spread[0]] }, {}), /once/)
  await assert.rejects(getReading({ topic: 'Love', cards: [{ id: 'constructor' }, ...spread.slice(1)] }, {}), /Unknown/)
})
test('uses the AI answer, and falls back when it fails or is incomplete', async (t) => {
  t.mock.method(console, 'error', () => {})
  const good = { directions: [1, 2, 3].map((n) => ({ title: `T${n}`, detail: 'D.' })) }
  t.mock.method(globalThis, 'fetch', reply(good))
  assert.equal((await getDirections({ topic: 'Work' }, key)).source, 'ai')
  globalThis.fetch = reply({ directions: [] })
  assert.equal((await getDirections({ topic: 'Work' }, key)).source, 'built-in')
  globalThis.fetch = reply({}, false)
  assert.equal((await getReading({ topic: 'Work', cards: spread }, key)).source, 'built-in')
})
test('someone in crisis is offered support instead of a reading', async () => {
  assert.deepEqual(await getDirections({ question: 'I want to die' }, {}), { support: true })
})
test('limits repeated requests', () => {
  for (let i = 0; i < 30; i++) assert.ok(allowed('1.1.1.1', 1000))
  assert.ok(!allowed('1.1.1.1', 1000))
  assert.ok(allowed('1.1.1.1', 1000 + 11 * 60000))
})
test('Chinese covers every card, the readings and the errors', async () => {
  for (const c of CARDS) assert.ok(CARDS_ZH[c.id]?.name && CARDS_ZH[c.id].keywords.length === 2, c.id)
  const zh = /[\u4e00-\u9fff]/
  for (const topic of ['Love', 'Work', 'A decision', 'Relationships', 'Myself']) assert.match((await getDirections({ topic, lang: 'zh' }, {})).directions[0].title, zh)
  const r = await getReading({ question: '我该换工作吗?', cards: spread, lang: 'zh' }, {})
  for (const line of [r.summary, r.unnoticed, r.affirmation, ...r.cards, ...r.steps, ...r.meanings]) {
    assert.match(line, zh)
    assert.doesNotMatch(line, /undefined|[\u4e00-\u9fff][,:;?!]/)
  }
  await assert.rejects(getDirections({ lang: 'zh' }, {}), zh)
  assert.deepEqual(await getDirections({ question: '我不想活了', lang: 'zh' }, {}), { support: true })
})
test('built-in directions follow the question', async () => {
  const titles = async (question, lang = 'en') => (await getDirections({ question, lang }, {})).directions.map((d) => d.title).join('|')
  const en = ['Should I text him first?', 'Do I still love my ex?', 'Should I quit my job?', 'Will I get the offer?', 'Should I move to New York?', 'Why am I so tired?', 'How do I talk to my mom?', 'Can I afford this?', 'Will I pass my exam?']
  const zh = ['我该不该给他发消息？', '前任还会回来吗？', '我要不要辞职？', '面试能过吗？', '要不要换城市？', '为什么这么累？', '怎么跟妈妈沟通？', '最近财运怎么样？', '考试能过吗？']
  assert.equal(new Set(await Promise.all(en.map((q) => titles(q)))).size, en.length)
  assert.equal(new Set(await Promise.all(zh.map((q) => titles(q, 'zh')))).size, zh.length)
  assert.equal((await getDirections({ question: 'Should I text him first?' }, {})).directions.length, 3)
})
