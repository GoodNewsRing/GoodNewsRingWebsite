# 捷音坊官网（GoodNewsRingWebsite）

GoodNewsRing 的官网站点。技术栈与主产品前端保持一致，另外引入了 Redux Toolkit
演示状态管理：

- **TypeScript** + **React 18**
- **Ant Design 5**（主色沿用主产品的「红红火火」`#f5222d`）
- **Redux Toolkit**：`siteSlice` 管交互状态（已探索的功能、当前指标、音效开关），
  `metricsSlice` 用 `createAsyncThunk` 模拟一次指标拉取

## 本地开发

```bash
npm install
npm run dev      # http://localhost:58310
npm run build    # 产物在 dist/
npm run preview  # 预览构建产物
```

## 部署

构建产物是纯静态文件，可直接交给任意静态托管（或挂到现有 nginx）：

```bash
npm run build
# 把 dist/ 下的内容放到站点根目录即可
```

## 内容维护

文案按区块拆分，改文案不需要动布局：

| 文件 | 内容 |
| --- | --- |
| `src/sections/Hero.tsx` | 首屏标题、导语、右侧指标卡 |
| `src/sections/Features.tsx` | 六张功能卡片 |
| `src/sections/Showcase.tsx` | 可交互的指标演示区 |
| `src/sections/Architecture.tsx` | 架构组件清单 |
| `src/styles/theme.css` | 配色与字体变量 |

`src/store/metricsSlice.ts` 里的 `METRICS` 是演示数据，接真实后端时只要把
`createAsyncThunk` 里的 `setTimeout` 换成 `fetch` 即可。
