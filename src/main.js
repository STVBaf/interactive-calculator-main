import { createApp } from 'vue'
import TDesign from 'tdesign-vue-next'
import 'tdesign-vue-next/es/style/index.css'
import App from './App.vue'

const app = createApp(App)
app.use(TDesign)

// 错误处理
app.config.errorHandler = (err, vm, info) => {
    console.error('Vue Error:', err);
    console.error('Component:', vm);
    console.error('Info:', info);
  };
  
  // 只在有 API 配置时才检查
  if (import.meta.env.VITE_DEEPSEEK_API_KEY) {
    console.log('✅ DeepSeek API 已配置');
  } else {
    console.warn('⚠️ DeepSeek API 未配置，AI 功能将不可用');
  }

app.mount('#app')