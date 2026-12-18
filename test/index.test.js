import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const html = readFileSync(fileURLToPath(new URL('../index.html', import.meta.url)), 'utf8')

test('index.html fixes the title typo', () => {
  assert.match(html, /<h1>欢迎来到智研团队主页/)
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
