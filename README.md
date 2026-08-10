# HY 项目交付说明

这是一个基于 Node.js 的命令行 AI 助手项目，用于完成第 0 阶段学习任务。项目支持调用 LM Studio 本地 API 或 DeepSeek API，实现单轮对话与交互式对话。

## 功能说明

- 支持 LM Studio 本地接口调用
- 支持 DeepSeek API 调用
- 支持命令行连续对话
- 支持通过环境变量切换模型与接口

## 运行步骤

1. 安装 Node.js 18+。
2. 进入项目目录并安装依赖：
   ```bash
   npm install
   ```
3. 设置环境变量（任选一个）：

   LM Studio：
   ```bash
   set AI_PROVIDER=lmstudio
   set LM_STUDIO_BASE_URL=http://127.0.0.1:1234/v1
   set LM_STUDIO_MODEL=local-model
   ```

   DeepSeek：
   ```bash
   set AI_PROVIDER=deepseek
   set DEEPSEEK_API_KEY=your_api_key
   set DEEPSEEK_BASE_URL=https://api.deepseek.com
   set DEEPSEEK_MODEL=deepseek-chat
   ```

4. 启动脚本：
   ```bash
   npm start
   ```

5. 输入问题，输入 `exit` 退出。

## 踩坑记录

- LM Studio 需要先开启本地 API 服务。
- `LM_STUDIO_BASE_URL` 必须包含 `/v1`。
- 使用 DeepSeek 时，API Key 必须正确且网络可访问。
- Windows 下若路径有空格，建议用引号包裹命令。

## 学习笔记

学习笔记位于 [notes](notes) 目录，包含 VS Code、LM Studio、Git、Markdown 和 Node.js 的记录。
