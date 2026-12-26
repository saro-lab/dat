import {readFileSync, writeFileSync} from 'node:fs'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'

const root = join(import.meta.dirname, '../..')
const read = path => readFileSync(join(root, path), 'utf8')
const tomlVersion = section => new RegExp(String.raw`^\[${section}\]\r?\n(?:(?!\[).*\r?\n)*?version\s*=\s*"([^"]+)"`, 'm')
const cargo = tomlVersion('package')
const target = /^(This \w+ targets \[DAT )\d[\w.+-]*(\]\(https:\/\/github\.com\/saro-lab\/dat#platform-versions\)\. All )\d+\.\d+\.x/gm

const projects = [
  ['dat-cms', 'Cargo.toml', cargo, []],
  ['dat-web', 'package.json', null, []],
  ['dat-rust', 'Cargo.toml', cargo],
  ['dat-maven', 'build.gradle.kts', /^val datVersion\s*=\s*"([^"]+)"/m],
  ['dat-npm', 'package.json'],
  ['dat-nuget', 'Saro.Dat/Saro.Dat.csproj', /<Version>([^<]+)<\/Version>/, ['README.md', 'Saro.Dat/README.md']],
  ['dat-pypi', 'pyproject.toml', tomlVersion('project')],
  ['dat-go', 'CHANGELOG.md', /^## \[(\d[^\]]*)\]/m, ['v4/README.md']],
  ['dat-ruby', 'saro-dat.gemspec', /^\s*spec\.version\s*=\s*"([^"]+)"/m],
  ['dat-vcpkg', 'vcpkg.json'],
]

function replaceOnce(text, pattern, replacement, path) {
  if (text.match(pattern)?.length !== 1) throw new Error(`Expected one version entry in ${path}`)
  return text.replace(pattern, replacement)
}

export function readmeUpdates(load = read) {
  const changes = new Map()
  const original = load('README.md')
  const tables = original.match(/^## Platform versions\r?\n\r?\n(?:\|.*\|(?:\r?\n|$))+/gm)
  if (tables?.length !== 1) throw new Error('Expected one platform version table in README.md')
  let table = tables[0]
  for (const [project, file, pattern, readmes = ['README.md']] of projects) {
    const source = `${project}/${file}`
    const data = load(source)
    const version = pattern ? data.match(pattern)?.[1] : JSON.parse(data).version
    const minor = /^(\d+\.\d+)\.\d+(?:-[\w.-]+)?(?:\+[\w.-]+)?$/.exec(version)?.[1]
    if (!minor) throw new Error(`Invalid or missing version in ${source}`)

    const entry = new RegExp(String.raw`\[\d[\w.+-]*\]\(${project}/CHANGELOG\.md\)(?= \|$)`, 'gm')
    table = replaceOnce(table, entry, `[${version}](${project}/CHANGELOG.md)`, `README.md for ${project}`)
    for (const name of readmes) {
      const path = `${project}/${name}`
      const before = load(path)
      const after = replaceOnce(before, target, (_, intro, link) => `${intro}${version}${link}${minor}.x`, path)
      if (after !== before) changes.set(path, after)
    }
  }
  if (table !== tables[0]) changes.set('README.md', original.replace(tables[0], () => table))
  return changes
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const changes = readmeUpdates()
  if (process.argv.includes('--check')) {
    if (changes.size) {
      console.error(`Run npm --prefix dat-web run readme:sync to update ${[...changes.keys()].join(', ')}`)
      process.exitCode = 1
    }
  } else {
    for (const [path, text] of changes) {
      writeFileSync(join(root, path), text)
      console.log(`Updated ${path}`)
    }
  }
}
