import {test} from 'node:test'
import assert from 'node:assert/strict'
import web from '../package.json' with {type: 'json'}
import sdk from '../../dat-npm/package.json' with {type: 'json'}
import {localeCodes, localeDir} from '../docs/.vitepress/locales/index.ts'
import {findLibraryByPath, getExtCode, libList} from '../docs/.vitepress/src/libs.ts'

test('all eight SDKs and the CMS use the site release in installation examples', () => {
  assert.equal(web.version, sdk.version)
  assert.equal(libList.length, 9)
  for (const library of libList) {
    assert.equal(library.version, library.repositories.includes('Go') ? 'v' + web.version : web.version)
    for (const {code} of getExtCode(library)) {
      assert.ok(code.includes(library.version), code)
    }
  }
})

test('library paths resolve in all locales, including RTL and Markdown source paths', () => {
  assert.equal(localeCodes.length, 24)
  assert.deepEqual(localeCodes.filter(code => localeDir(code) === 'rtl'), ['ar', 'ur', 'fa'])
  for (const code of localeCodes) {
    for (const library of libList) {
      assert.equal(findLibraryByPath('/' + code + library.link), library)
      assert.equal(findLibraryByPath(code + library.link + '.md'), library)
    }
  }
  assert.equal(findLibraryByPath('/unknown/libs/npm-saro-dat'), null)
})
