/* Copyright 2013 Joseph Spencer.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *       http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const { promisify } = require('node:util');
const findJavaHome = require('./');
const resolveHome = promisify(findJavaHome);

delete process.env.JAVA_HOME;

test('find-java-home is a function', () => {
  assert.equal(typeof findJavaHome, 'function');
});

test('finds Java home', async () => {
  assert.ok(await resolveHome());
});

test('ignores an invalid JAVA_HOME', async () => {
  const expected = await resolveHome();
  process.env.JAVA_HOME = '/foo';
  try {
    assert.equal(await resolveHome(), expected);
  } finally {
    delete process.env.JAVA_HOME;
  }
});

test('finds Java home with allowJre enabled', async () => {
  assert.ok(await resolveHome({ allowJre: true }));
});
