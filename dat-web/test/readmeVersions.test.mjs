import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import {readmeUpdates} from '../tools/sync-readme-versions.mjs'

const read = path => readFileSync(join(import.meta.dirname, '../..', path), 'utf8')

test('the platform table and SDK READMEs match their version sources', () => {
  assert.deepEqual([...readmeUpdates().keys()], [], 'Run npm --prefix dat-web run readme:sync')
})

test('independent Go and NuGet bumps preserve performance results and sync both NuGet READMEs', () => {
  const files = new Map([
    ['dat-go/CHANGELOG.md', '## [Unreleased]\n\n## [4.99.2] - 2026-12-26\n\n## [4.99.1]'],
    ['dat-nuget/Saro.Dat/Saro.Dat.csproj', '<Version>5.6.7</Version>'],
  ])
  const load = path => files.get(path) ?? read(path)
  const changes = readmeUpdates(load)
  const table = changes.get('README.md')
  assert.ok(table.includes('[4.99.2](dat-go/CHANGELOG.md)'))
  assert.ok(table.includes('[5.6.7](dat-nuget/CHANGELOG.md)'))
  assert.equal(changes.size, 4)
  for (const [path, version, minor] of [
    ['dat-go/v4/README.md', '4.99.2', '4.99.x'],
    ['dat-nuget/README.md', '5.6.7', '5.6.x'],
    ['dat-nuget/Saro.Dat/README.md', '5.6.7', '5.6.x'],
  ]) {
    const text = changes.get(path)
    assert.ok(text.includes(`[DAT ${version}]`))
    assert.ok(text.includes(`All ${minor} releases`))
    assert.equal(text.split('# Performance')[1], read(path).split('# Performance')[1])
  }
  for (const [path, text] of changes) files.set(path, text)
  assert.equal(readmeUpdates(load).size, 0)
})

test('missing versions and duplicate rows fail even when the changelog is linked outside the table', () => {
  assert.throws(() => readmeUpdates(path => path === 'dat-npm/package.json' ? '{}' : read(path)), /dat-npm/)
  const original = read('README.md')
  const row = original.match(/^\| Rust \|.*$/m)[0]
  for (const replacement of ['', row + '\n' + row]) {
    const broken = original.replace(row, replacement) + '\n[Changelog](dat-rust/CHANGELOG.md)\n'
    assert.throws(() => readmeUpdates(path => path === 'README.md' ? broken : read(path)), /dat-rust/)
  }
})
