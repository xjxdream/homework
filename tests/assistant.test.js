const test = require('node:test');
const assert = require('node:assert/strict');
const { buildMessages, resolveConfig } = require('../src/assistant');

test('buildMessages adds system prompt and conversation history', () => {
  const history = [{ user: '你好', assistant: '你好，我在' }];
  const messages = buildMessages(history, '今天天气如何？');
  assert.equal(messages[0].role, 'system');
  assert.equal(messages[1].role, 'user');
  assert.equal(messages[2].role, 'assistant');
  assert.equal(messages[3].role, 'user');
  assert.equal(messages[3].content, '今天天气如何？');
});

test('resolveConfig uses lmstudio defaults', () => {
  const config = resolveConfig();
  assert.equal(config.provider, 'lmstudio');
  assert.equal(config.model, 'local-model');
});
