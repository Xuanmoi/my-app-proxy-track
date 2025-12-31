// nuxt.config.ts
export default defineNuxtConfig({
  // Nuxt 4 配置
  compatibilityDate: '2024-04-03',
  
  // 开发工具
  devtools: { enabled: true },
  runtimeConfig: {
    shopifyApiKey: "",
    shopifyApiSecret: "",
  },
  nitro: {
    preset: 'node-server'
  },
  // 如果需要与现有 React Router 共存，可以配置不同的端口
  devServer: {
    port: 3001  // 避免与现有服务冲突
  }
})