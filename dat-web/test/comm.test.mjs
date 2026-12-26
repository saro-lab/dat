import {test} from 'node:test'
import assert from 'node:assert/strict'
import {fromBase64, fromHex, getHighlighter, toUtf8} from '../docs/.vitepress/src/comm.ts'

test('the byte tool accepts both Base64 alphabets with or without padding', () => {
  for (const input of ['/+8=', '/+8', '_-8=', '_-8']) {
    assert.deepEqual(fromBase64(input), {pass: true, data: Uint8Array.of(255, 239), odd: false})
  }
})

test('the byte tool previews recoverable Base64 bytes while flagging invalid input', () => {
  assert.deepEqual(fromBase64('Zh'), {pass: false, data: Uint8Array.of(102), odd: false})
  assert.deepEqual(fromBase64('!'), {pass: false, data: Uint8Array.of(), odd: false})
  assert.deepEqual(fromBase64(''), {pass: true, data: Uint8Array.of(), odd: false})
})

test('hex separators are ignored and a final nibble is padded on the right', () => {
  assert.deepEqual(fromHex('ab:CD e'), {pass: true, data: Uint8Array.of(171, 205, 224), odd: true})
  assert.deepEqual(fromHex('00 ff'), {pass: true, data: Uint8Array.of(0, 255), odd: false})
  assert.deepEqual(fromHex('---'), {pass: true, data: Uint8Array.of(), odd: false})
})

test('UTF-8 preview distinguishes replacement characters from undecodable bytes', () => {
  const text = '한글 🦄 �'
  assert.deepEqual(toUtf8(new TextEncoder().encode(text)), {pass: true, data: text})
  assert.deepEqual(toUtf8(Uint8Array.of(255, 65)), {pass: false, data: '�A'})
})

test('code boxes share the highlighter and render demo snippets in both themes', async () => {
  const [first, second] = await Promise.all([getHighlighter(), getHighlighter()])
  assert.ok(first)
  assert.equal(first, second)
  assert.equal(first, await getHighlighter())
  for (const lang of ['yaml', 'bash', 'powershell', 'bat', 'txt', 'toml', 'xml', 'kts',
      'rust', 'java', 'typescript', 'python', 'csharp', 'go', 'ruby', 'c']) {
    const html = first.codeToHtml('dat', {
      lang, themes: {light: 'github-light', dark: 'github-dark'}, defaultColor: false,
    })
    assert.match(html, /github-light/)
    assert.match(html, /github-dark/)
    assert.match(html, />dat</)
  }
})
