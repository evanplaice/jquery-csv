const test = require('tape')
const csv = require('../src/jquery.csv.js')
const fixtures = require('./fixtures/fixtures.js')

test('$.csv.toArrays() - should be able to parse multi-entry/multi-cell input', (t) => {
  const result = csv.toArrays(fixtures.arrays1_csv)
  const expect = fixtures.arrays1_obj
  t.deepEqual(result, expect)
  t.end()
})

test('$.csv.toArrays() - should be able to parse multi-entry/multi-cell input with escaped delimiters', (t) => {
  const result = csv.toArrays(fixtures.arrays2_csv)
  const expect = fixtures.arrays2_obj
  t.deepEqual(result, expect)
  t.end()
})

test('$.csv.toArrays() - should keep a single field without a trailing newline', (t) => {
  t.deepEqual(csv.toArrays('a'), [['a']])
  t.deepEqual(csv.toArrays('"a"\r\n"b"'), [['a'], ['b']])
  t.end()
})

test('$.csv.toArrays() - should distinguish a quoted empty field from a missing row', (t) => {
  t.deepEqual(csv.toArrays('a\n""'), [['a'], ['']])
  t.deepEqual(csv.toArrays('a\n'), [['a']])
  t.deepEqual(csv.toArrays(''), [])
  t.end()
})
