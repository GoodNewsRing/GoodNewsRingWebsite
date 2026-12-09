import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages 的项目站点挂在 https://<org>.github.io/<repo>/ 子路径下，
// 构建产物里的 /assets、/fonts、/favicon.svg 都要带上这个前缀；
// 本地 dev/preview 仍按根路径，避免 http://localhost:58310/ 变成 404。
const PAGES_BASE = '/GoodNewsRingWebsite/'

export default defineConfig(({ command }) => ({
  base: command === 'build' ? PAGES_BASE : '/',
  plugins: [react()],
  server: { port: 58310, host: true },
  preview: { port: 58310, host: true },
}))
