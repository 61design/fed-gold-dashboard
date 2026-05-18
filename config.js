// ╔══════════════════════════════════════════════════════╗
// ║  config.js — 仪表盘配置文件                          ║
// ║  每次更新数据或事件，只需修改此文件                    ║
// ╚══════════════════════════════════════════════════════╝

// ── API Keys ──────────────────────────────────────────
const FRED_API_KEY  = 'd2c69dbc78ff42ee993e9e7277f0a752';
const GOLD_API_KEY  = 'goldapi-f8338d4f68150167fd091cea9cca3bbb-io';

// ── 自定义事件（可在此追加新事件，无需改动 index.html）──
// type 可选值: 'crisis' | 'hike' | 'cut' | 'shock'
// date 格式:   'YYYY-MM'
// 设为 undefined 则使用 index.html 内置的默认事件列表
const CUSTOM_EVENTS = undefined;

// ── 如需覆盖默认事件，取消下方注释并按格式添加 ──────────
/*
const CUSTOM_EVENTS = [
  {
    date:  '2025-05',
    type:  'shock',
    title: '示例：新事件标题',
    desc:  '事件详细描述，说明背景与政策影响。',
    gold:  '对黄金价格的影响描述'
  },
  // ... 其余事件照常复制粘贴
];
*/
