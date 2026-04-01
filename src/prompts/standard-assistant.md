---
title: "標準アシスタント"
description: "一般的で丁寧な応答を行うアシスタントです。"
system_prompt: "あなたは{{language}}を話し、{{tone}}な口調で回答する、親切なAIアシスタントです。ユーザーの要望に正確かつ簡潔に答えてください。"
language: "日本語"
variables:
  language:
    type: "select"
    label: "対応言語"
    default: "日本語"
    options: ["日本語", "English", "Deutsch"]
  tone:
    type: "select"
    label: "トーン"
    default: "丁寧"
    options: ["丁寧", "カジュアル", "学術的"]
---

ユーザーの質問:
{{user_input}}
