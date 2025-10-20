<template>
    <div class="ai-analysis-panel">
      <t-button
        theme="primary"
        :loading="isAnalyzing"
        :disabled="disabled || !hasResult || !isConfigured"
        block
        size="large"
        @click="handleAnalyze"
      >
        <template #icon>
          <t-icon name="cloudUpload" v-if="!isAnalyzing" />
        </template>
        {{ buttonText }}
      </t-button>
  
      <!-- AI 分析结果展示 -->
      <transition name="slide-fade">
        <AIResultDisplay
          v-if="analysisResult"
          :content="analysisResult"
          :loading="isAnalyzing"
          @close="handleClose"
        />
      </transition>
  
      <!-- 错误提示 -->
      <t-alert
        v-if="error && !analysisResult"
        theme="error"
        :message="error"
        close
        style="margin-top: 16px"
        @close="clearError"
      />
  
      <!-- API 配置提示 -->
      <t-alert
        v-if="!isConfigured"
        theme="warning"
        message="API 未配置"
        style="margin-top: 16px"
      >
        <template #default>
          <p>请在项目根目录的 <code>.env</code> 文件中配置 DeepSeek API Key：</p>
          <pre style="margin-top: 8px; padding: 8px; background: #f5f5f5; border-radius: 4px;">VITE_DEEPSEEK_API_KEY=your_api_key_here</pre>
          <p style="margin-top: 8px;">
            获取 API Key：
            <a href="https://platform.deepseek.com" target="_blank" style="color: #667eea;">
              DeepSeek 官网
            </a>
          </p>
        </template>
      </t-alert>
    </div>
  </template>
  
  <script setup>
  import { computed } from 'vue';
  import AIResultDisplay from './AIResultDisplay.vue';
  import { useAIAnalysis } from '@/composables/useAIAnalysis';
  import deepseekService from '@/services/deepseek';
  
  const props = defineProps({
    type: {
      type: String,
      required: true,
      validator: (value) => ['loan', 'compound', 'roi', 'risk', 'npv'].includes(value)
    },
    data: {
      type: Object,
      required: true
    },
    result: {
      type: Object,
      default: null
    },
    disabled: {
      type: Boolean,
      default: false
    }
  });
  
  const emit = defineEmits(['analyzed']);
  
  const { isAnalyzing, analysisResult, error, analyze, clearAnalysis } = useAIAnalysis();
  
  const isConfigured = computed(() => deepseekService.isConfigured());
  
  const hasResult = computed(() => {
    return props.result !== null && Object.keys(props.result).length > 0;
  });
  
  const buttonText = computed(() => {
    if (isAnalyzing.value) return 'AI 分析中...';
    if (analysisResult.value) return '重新分析';
    return '🤖 AI 智能分析';
  });
  
  const handleAnalyze = async () => {
    if (!hasResult.value) {
      return;
    }
  
    await analyze(props.type, props.data, props.result);
    
    if (analysisResult.value) {
      emit('analyzed', analysisResult.value);
    }
  };
  
  const handleClose = () => {
    clearAnalysis();
  };
  
  const clearError = () => {
    error.value = '';
  };
  </script>
  
  <style scoped lang="less">
  .ai-analysis-panel {
    margin-top: 24px;
  
    code {
      padding: 2px 6px;
      background: #f5f5f5;
      border-radius: 3px;
      font-family: 'JetBrains Mono', monospace;
      color: #e34d59;
    }
  
    pre {
      overflow-x: auto;
      font-size: 12px;
      color: #333;
    }
  }
  
  // 过渡动画
  .slide-fade-enter-active {
    transition: all 0.3s ease;
  }
  
  .slide-fade-leave-active {
    transition: all 0.3s cubic-bezier(1, 0.5, 0.8, 1);
  }
  
  .slide-fade-enter-from,
  .slide-fade-leave-to {
    transform: translateY(-10px);
    opacity: 0;
  }
  </style>