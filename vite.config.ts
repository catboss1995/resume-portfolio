import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // 相對路徑：放在網域根目錄或 GitHub Pages 子路徑都能用
  base: './',
  plugins: [react()],
  // 油墨遮罩要內嵌，不然跨來源時遮罩失效、標題會整個消失
  build: { assetsInlineLimit: (file) => file.endsWith('ink.webp') || undefined },
})
