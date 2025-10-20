/**
 * API 配置检查工具
 */
export const checkAPIConfig = () => {
    const apiKey = import.meta.env.VITE_DEEPSEEK_API_KEY;
    
    if (!apiKey || apiKey === 'your_deepseek_api_key_here') {
      console.warn(`
  ⚠️  DeepSeek API 未配置
  ==========================================
  请按以下步骤配置 API：
  
  1. 在项目根目录创建 .env 文件
  2. 添加以下内容：
     VITE_DEEPSEEK_API_KEY=your_actual_api_key
  
  3. 获取 API Key:
     访问 https://platform.deepseek.com
  
  4. 重启开发服务器
  ==========================================
      `);
      return false;
    }
  
    return true;
  };
  
  export const getAPIStatus = () => {
    const apiKey = import.meta.env.VITE_DEEPSEEK_API_KEY;
    const baseURL = import.meta.env.VITE_DEEPSEEK_BASE_URL;
  
    return {
      configured: !!apiKey && apiKey !== 'your_deepseek_api_key_here',
      apiKey: apiKey ? `${apiKey.substring(0, 10)}...` : 'Not Set',
      baseURL: baseURL || 'Default'
    };
  };