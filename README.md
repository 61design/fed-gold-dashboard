# 美联储利率 · 黄金走势 仪表盘

实时数据驱动的宏观金融仪表盘，数据每日自动更新，托管在 GitHub Pages（免费）。

---

## 📁 文件结构

```
fed-gold-dashboard/
├── index.html   ← 页面主体，一般不需要改
├── config.js    ← API Keys + 自定义事件（只需改这一个）
└── README.md    ← 本说明文件
```

---

## 🚀 部署到 GitHub Pages（一次性操作，约 5 分钟）

### 第一步：创建仓库

1. 登录 [github.com](https://github.com)
2. 点击右上角 **+** → **New repository**
3. 仓库名填：`fed-gold-dashboard`（或任意名称）
4. 选择 **Public**（Pages 免费版需公开）
5. 点击 **Create repository**

### 第二步：上传文件

方式 A — 网页直接上传（最简单）：
1. 进入新建的仓库页面
2. 点击 **Add file** → **Upload files**
3. 把 `index.html`、`config.js`、`README.md` 三个文件拖入
4. 点击 **Commit changes**

方式 B — 命令行（如果熟悉 Git）：
```bash
git init
git add .
git commit -m "init dashboard"
git remote add origin https://github.com/你的用户名/fed-gold-dashboard.git
git push -u origin main
```

### 第三步：开启 Pages

1. 进入仓库 → 点击 **Settings**
2. 左侧找到 **Pages**
3. Source 选 **Deploy from a branch**
4. Branch 选 **main** / **root**
5. 点击 **Save**

等待约 1–2 分钟，页面地址会显示为：
```
https://你的用户名.github.io/fed-gold-dashboard/
```

---

## 🔄 日常更新

### 数据更新（自动）
- 利率数据：页面每次加载自动从 FRED 拉取最新数据，无需手动操作
- 黄金价格：每次加载实时从 GoldAPI 拉取

### 添加新事件标注（手动）

只需编辑 `config.js`，取消 `CUSTOM_EVENTS` 注释并添加新事件：

```js
const CUSTOM_EVENTS = [
  {
    date:  '2025-06',          // 格式：YYYY-MM
    type:  'hike',             // crisis / hike / cut / shock
    title: '美联储6月会议维持利率不变',
    desc:  '在通胀数据尚未明朗的背景下，FOMC投票决定维持利率。',
    gold:  '黄金小幅下跌后企稳'
  },
  // 继续添加更多事件...
];
```

修改后重新上传 `config.js` 到 GitHub 仓库即可生效。

---

## 🔑 API Keys 说明

| Key | 来源 | 免费限制 |
|-----|------|---------|
| FRED_API_KEY | [fred.stlouisfed.org](https://fred.stlouisfed.org/docs/api/api_key.html) | 无限制（官方免费） |
| GOLD_API_KEY | [goldapi.io](https://goldapi.io) | 每月500次请求 |

> ⚠️ config.js 中的 API Key 对访问页面的人可见。FRED Key 完全公开无风险；GoldAPI 免费 Key 月限500次，个人使用完全够用。如需私密，可升级为 GoldAPI 付费套餐并配合后端代理。

---

## 📊 数据来源

- **美联储利率**：FRED Series `FEDFUNDS`（联邦基金有效利率，月均）
- **黄金历史价格**：FRED Series `GOLDAMGBD228NLBM`（伦敦金定盘价，月均）
- **黄金实时价格**：GoldAPI.io（XAU/USD 即时报价）
