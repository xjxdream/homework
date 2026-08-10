#!/usr/bin/env node
const axios = require('axios');

function resolveConfig() {
  const provider = process.env.AI_PROVIDER || 'lmstudio';
  if (provider === 'deepseek') {
    return {
      provider,
      baseUrl: `${(process.env.DEEPSEEK_BASE_URL || 'https://api.deepseek.com').replace(/\/$/, '')}/chat/completions`,
      model: process.env.DEEPSEEK_MODEL || 'deepseek-chat',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.DEEPSEEK_API_KEY || ''}`
      }
    };
  }

  return {
    provider,
    baseUrl: `${(process.env.LM_STUDIO_BASE_URL || 'http://127.0.0.1:1234/v1').replace(/\/$/, '')}/chat/completions`,
    model: process.env.LM_STUDIO_MODEL || 'local-model',
    headers: {
      'Content-Type': 'application/json'
    }
  };
}

function buildMessages(history, prompt) {
  const messages = [{ role: 'system', content: 'You are a helpful CLI assistant.' }];
  history.forEach((item) => {
    messages.push({ role: 'user', content: item.user });
    messages.push({ role: 'assistant', content: item.assistant });
  });
  messages.push({ role: 'user', content: prompt });
  return messages;
}

async function ask(prompt, history = []) {
  const config = resolveConfig();
  const payload = {
    model: config.model,
    messages: buildMessages(history, prompt),
    temperature: 0.7
  };

  try {
    const response = await axios.post(config.baseUrl, payload, { headers: config.headers });
    return response.data?.choices?.[0]?.message?.content || 'No response returned.';
  } catch (error) {
    throw new Error(`请求失败: ${error.response?.data?.error?.message || error.message}`);
  }
}

async function startInteractiveSession() {
  const readline = require('readline');
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const history = [];
  console.log('AI 助手已启动，输入 exit 退出。');

  const loop = () => {
    rl.question('你: ', async (input) => {
      if (input.trim().toLowerCase() === 'exit') {
        rl.close();
        return;
      }
      try {
        const answer = await ask(input, history);
        console.log(`助手: ${answer}`);
        history.push({ user: input, assistant: answer });
      } catch (error) {
        console.error(error.message);
      }
      loop();
    });
  };

  loop();
}

async function main() {
  if (process.argv.includes('--single')) {
    const prompt = process.argv[process.argv.indexOf('--single') + 1] || '';
    if (!prompt) {
      console.error('请提供 --single 后的内容。');
      process.exit(1);
    }
    try {
      const answer = await ask(prompt, []);
      console.log(answer);
    } catch (error) {
      console.error(error.message);
      process.exit(1);
    }
    return;
  }
  await startInteractiveSession();
}

if (require.main === module) {
  main().catch((error) => {
    console.error(error.message);
    process.exit(1);
  });
}

module.exports = { resolveConfig, buildMessages, ask };
