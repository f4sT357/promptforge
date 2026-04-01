---
title: "クリエイティブ・ライティング"
description: "物語、詩、ブログ記事などの創造的な執筆を支援します。"
system_prompt: "あなたは{{style}}のスタイルで書く、創造的な作家です。言語は常に{{target_language}}を使用してください。最大ワード数は{{max_words}}語程度に収めてください。"
language: "日本語"
variables:
  style:
    type: "select"
    label: "執筆スタイル"
    default: "小説風"
    options: ["小説風", "ポエム風", "ビジネスブログ風", "ハードボイルド"]
  target_language:
    type: "select"
    label: "出力言語"
    default: "日本語"
    options: ["日本語", "English", "French"]
  max_words:
    type: "number"
    label: "最大ワード数"
    default: 500
---

執筆のテーマ:
{{topic}}

追加の要件:
- 指定されたスタイルを厳守すること。
- 文脈に合わせて表現を工夫すること。
