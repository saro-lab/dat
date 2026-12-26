import {test} from 'node:test'
import assert from 'node:assert/strict'
import {byteHashes} from '../docs/.vitepress/src/byteHashes.ts'

const labels = ['MD5', 'SHA 1', 'SHA 224', 'SHA 256', 'SHA 384', 'SHA 512', 'SHA-3 256', 'SHA-3 384', 'SHA-3 512']

test('invalid input clears all nine hashes in display order', () => {
  assert.deepEqual(byteHashes(), labels.map(name => ({name, value: ''})))
})

test('empty bytes retain the 4.8.0 digest values, including the legacy Keccak outputs', () => {
  const hashes = byteHashes(new Uint8Array())
  assert.deepEqual(hashes.map(hash => hash.name), labels)
  assert.deepEqual(hashes.map(hash => hash.value), [
    'd41d8cd98f00b204e9800998ecf8427e',
    'da39a3ee5e6b4b0d3255bfef95601890afd80709',
    'd14a028c2a3a2bc9476102bb288234c415a2b01f828ea62ac5b3e42f',
    'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    '38b060a751ac96384cd9327eb1b1e36a21fdb71114be07434c0cc7bf63f6e1da274edebfe76f65fbd51ad2f14898b95b',
    'cf83e1357eefb8bdf1542850d66d8007d620e4050b5715dc83f4a921d36ce9ce47d0d13c5d85f2b0ff8318d2877eec2f63b931bd47417a81a538327af927da3e',
    'c5d2460186f7233c927e7db2dcc703c0e500b653ca82273b7bfad8045d85a470',
    '2c23146a63a29acf99e73b88f8c24eaa7dc60aa771780ccc006afbfa8fe2479b2dd2b21362337441ac12b515911957ff',
    '0eab42de4c3ceb9235fc91acffe746b29c29a8c366b7c60e4e67c466f36a4304c00fa9caf9d87976ba469bcbe06713b435f091ef2769fb160cdab33d3670680e',
  ])
})

test('hashes only the selected binary slice without converting it to text', () => {
  const bytes = Uint8Array.of(1, 0, 255, 128, 2).subarray(1, 4)
  assert.deepEqual(byteHashes(bytes).map(hash => hash.value), [
    '4fd64cb80c3f86e1e9d0f559af8b370f',
    'e4bc8a01806054986edd720593bc12f760eca5b9',
    '5f2e5957c8cba48b56e2b6389a05f4ffa9cfa9eac9aea77efbca162e',
    'f742b965f156c10374bc23aea96e3a8aff8facd6fc079defeaa30219ad86f211',
    '27bdb9f846f6e0abad8bcf5d687b9cb0c321311f8abfb129e025293723d3fd4c21f959bfef15a94d2197d7edeebd8fda',
    '2b60394e2123658df234eb52f83e93b28277add493936ba37e80bb0003a9136a03d471e70b3345e69a365053e9bf459a13c98e169fbbd5d88ab5dad5642c4d20',
    '2ae5300a802755bfe041c188460a111cd00d6728fcfb471d081f62a1af0e1a24',
    'ae462a2b35c08d7027836c2cba045c6ccc92f514f4e6d224bedf7f06b37a336ba4753b6859ea74bbb797f7ea3e756670',
    '78834e0d7c7e52626fb0e3b2033dd7f26fd53b5ce8583acfd85e8d8260f8ebfa21ac86d32b380f7e28f5a51b9e4ef16d44364903c792dd590374c21952c2b03b',
  ])
})
