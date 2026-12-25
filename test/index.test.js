import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const html = readFileSync(fileURLToPath(new URL('../index.html', import.meta.url)), 'utf8')

test('index.html fixes the title typo', () => {
  assert.match(html, /<h1>不客气来到智研团队主页/)
  assert.doesNotMatch(html, /欢迎/)
  assert.doesNotMatch(html, /谢谢/)
  assert.doesNotMatch(html, /欢饮/)
})

test('index.html has a top-right theme toggle button', () => {
  const button = html.match(/<button[^>]*id="theme-toggle"[^>]*>([^<]+)<\/button>/)
  assert.ok(button, 'theme toggle button should exist')
  assert.equal(button[1].trim(), '🌙 夜间模式')
  assert.match(html, /\.theme-toggle\s*\{[^}]*position:\s*fixed;[^}]*top:[^}]*right:/s)
})

test('theme toggle switches dark mode on and off', () => {
  assert.match(html, /classList\.toggle\('dark'\)/)
  assert.match(html, /setAttribute\('aria-pressed', String\(isDark\)\)/)
  assert.match(html, /body\.dark\s*\{/)
})

test('index.html has a text-only 立即体验 primary button below the main heading', () => {
  const button = html.match(/<button[^>]*class="cta-button"[^>]*>([^<]*)<\/button>/)
  assert.ok(button, 'primary cta button should exist')
  assert.equal(button[1].trim(), '立即体验')
  assert.match(button[0], /type="button"/)
  const headingEnd = html.indexOf('</h1>')
  const buttonStart = html.indexOf('class="cta-button"')
  const cardsStart = html.indexOf('<div class="cards"')
  assert.ok(headingEnd < buttonStart && buttonStart < cardsStart, 'button should sit below the heading and above the cards')
  assert.doesNotMatch(button[0], /<svg|<img|icon/i)
})

test('primary button uses the confirmed brand color and hover style', () => {
  assert.match(html, /\.cta-button\s*\{[^}]*color:\s*#ffffff;[^}]*background-color:\s*#E1251B;[^}]*border-radius:\s*8px;[^}]*\}/i)
  assert.match(html, /\.cta-button:hover\s*\{[^}]*background-color:\s*#C81E16;[^}]*\}/i)
})

test('index.html ends with the closing sentence', () => {
  const closing = html.match(/<p>\s*你好我好大家好\s*<\/p>/)
  assert.ok(closing, 'closing sentence "你好我好大家好" should exist')
  const closingStart = closing.index
  const cardsStart = html.indexOf('<div class="cards"')
  const scriptStart = html.indexOf('<script>')
  assert.ok(cardsStart < closingStart && closingStart < scriptStart, 'sentence should sit after the cards and before the script')
  const trailing = html.slice(closingStart + closing[0].length, scriptStart)
  assert.match(trailing, /^\s*<\/div>\s*$/, 'sentence should be the last content inside the container')
})
