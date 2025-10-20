import { ref } from 'vue';
import { MessagePlugin } from 'tdesign-vue-next';
import deepseekService from '@/services/deepseek';

/**
 * AI 分析 Hook
 */
export function useAIAnalysis() {
  const isAnalyzing = ref(false);
  const analysisResult = ref('');
  const error = ref('');

  /**
   * 执行分析
   * @param {string} type - 分析类型
   * @param {object} data - 输入数据
   * @param {object} result - 计算结果
   */
  const analyze = async (type, data, result) => {
    if (!deepseekService.isConfigured()) {
      error.value = 'DeepSeek API 未配置，请先在 .env 文件中设置 VITE_DEEPSEEK_API_KEY';
      MessagePlugin.warning(error.value);
      return;
    }

    isAnalyzing.value = true;
    error.value = '';
    analysisResult.value = '';

    try {
      let analysis = '';

      switch (type) {
        case 'loan':
          analysis = await deepseekService.analyzeLoan(data, result);
          break;
        case 'compound':
          analysis = await deepseekService.analyzeCompoundInterest(data, result);
          break;
        case 'roi':
          analysis = await deepseekService.analyzeROI(data, result);
          break;
        case 'risk':
          analysis = await deepseekService.analyzeRisk(data, result);
          break;
        case 'npv':
          analysis = await deepseekService.analyzeNPV(data, result);
          break;
        default:
          throw new Error('不支持的分析类型');
      }

      analysisResult.value = analysis;
      MessagePlugin.success('AI 分析完成！');
    } catch (err) {
      error.value = err.message || 'AI 分析失败';
      MessagePlugin.error(error.value);
      console.error('AI Analysis Error:', err);
    } finally {
      isAnalyzing.value = false;
    }
  };

  /**
   * 清除分析结果
   */
  const clearAnalysis = () => {
    analysisResult.value = '';
    error.value = '';
  };

  return {
    isAnalyzing,
    analysisResult,
    error,
    analyze,
    clearAnalysis
  };
}