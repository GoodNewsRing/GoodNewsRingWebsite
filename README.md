# 捷音坊官网（GoodNewsRingWebsite）

GoodNewsRing 的对外产品介绍站点，纯静态单页。技术栈与主产品前端一致，并按要求用上
Redux Toolkit + Thunk：

- **TypeScript** + **React 18**
- **Ant Design 5**：主题令牌集中在 `src/theme.ts`
- **Redux Toolkit**：
  - `siteSlice` 管页面阶段、铜锣敲击次数、演示区选中指标、提示音开关；
  - `metricsSlice` 用 `createAsyncThunk` 模拟一次指标拉取，`reportMetric` 等 reducer 驱动演示区。

## 本地开发

```bash
npm install
npm run dev      # http://localhost:58310
npm run build    # 产物在 dist/，纯静态，交给任意静态托管
npm run preview  # 预览构建产物
npm run lint     # eslint，max-warnings 0
```

## 页面结构

| 文件 | 内容 |
| --- | --- |
| `src/sections/Hero.tsx` | 首屏：标题、导语、可点击的铜锣 |
| `src/components/Gong.tsx` | 铜锣矢量图与敲击动画（涟漪、碎屑、连击提示） |
| `src/audio/gong.ts` | 现场合成的锣声，不依赖音频文件；音高按五声音阶随敲击递增 |
| `src/components/Band.tsx` | 四个概览数字 |
| `src/sections/Features.tsx` | 六项能力 |
| `src/sections/Showcase.tsx` | 可交互指标演示：看板 / 打榜两个视图、上报、越线响锣、庆祝横幅、实时模式、键盘快捷键、通知流 |
| `src/utils/copy.ts` | 文案与派生文案（铜锣滚动提示、祝贺语、涨幅最大的指标） |
| `src/sections/Integrate.tsx` | 接入示例（curl / CI / AI Agent 三个标签页） |
| `src/sections/Architecture.tsx` | 五个服务的真实清单 |
| `src/sections/Footer.tsx` | 页脚与仓库链接 |
| `src/styles/theme.css` | 配色变量与字体声明 |
| `src/styles/layout.css` | 各区块布局与响应式 |

## 字体

标题用 Noto Serif CJK SC（宋体）的子集，放在 `public/fonts/gnr-serif-sub.woff2`
（约 160 KB，只含本站用到的字形）。正文走系统字体栈，不额外下载。

> 页面文案改动后如果新增了子集里没有的汉字，标题可能回退到系统宋体。
> 重新生成直接跑 `scripts/subset-font.sh`（会扫 `src/` 下所有字符）。

## 演示数据

`src/store/metricsSlice.ts` 里的 `METRICS` 是演示数据。接真实后端时，把
`createAsyncThunk` 里的 `setTimeout` 换成 `fetch` 即可。

## 部署

主路径是 **GitHub Pages**：`main` 分支推送后，`.github/workflows/website.yml` 会执行
build → upload → deploy-pages，发布到

**<https://goodnewsring.github.io/GoodNewsRingWebsite/>**

站点挂在项目子路径下，所以 `vite.config.ts` 在构建期把 base 设成 `/GoodNewsRingWebsite/`
（`npm run dev` / `npm run preview` 仍是根路径 `/`），字体用 CSS 相对路径 `../fonts/`。
换到别的托管方式或换仓库名时，改 `PAGES_BASE` 即可。

手动发布到其它静态托管也可以，产物同样是纯静态文件：

```bash
npm run build
# 把 dist/ 下的内容放到站点根目录
```
