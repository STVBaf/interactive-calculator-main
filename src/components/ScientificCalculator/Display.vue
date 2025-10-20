<template>
    <div class="calculator-display">
      <!-- 表达式显示 -->
      <div class="expression-area">
        <div class="expression-text" :class="{ error: error }">
          {{ displayExpression }}
        </div>
      </div>
  
      <!-- 结果显示 -->
      <div class="result-area">
        <div class="result-text" :class="{ error: error }">
          {{ displayResult }}
        </div>
      </div>
  
      <!-- 内存指示器 -->
      <div v-if="hasMemory" class="memory-indicator">
        <t-tag theme="primary" variant="light" size="small">M</t-tag>
      </div>
    </div>
  </template>
  
  <script setup>
  import { computed } from 'vue';
  
  const props = defineProps({
    expression: {
      type: String,
      default: ''
    },
    result: {
      type: [String, Number],
      default: ''
    },
    error: {
      type: String,
      default: ''
    },
    hasMemory: {
      type: Boolean,
      default: false
    }
  });
  
  const displayExpression = computed(() => {
    if (props.error) return props.error;
    return props.expression || '0';
  });
  
  const displayResult = computed(() => {
    if (props.error) return '';
    if (props.result === '' || props.result === null) return '';
    
    const num = parseFloat(props.result);
    if (isNaN(num)) return props.result;
    
    if (Math.abs(num) > 1e10 || (Math.abs(num) < 1e-6 && num !== 0)) {
      return num.toExponential(6);
    }
    
    return num.toLocaleString('en-US', { 
      maximumFractionDigits: 10,
      useGrouping: true 
    });
  });
  </script>
  
  <style scoped lang="less">
  @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Inter:wght@400;500;600&display=swap');
  
  .calculator-display {
    position: relative;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 12px;
    padding: 28px 24px;
    min-height: 160px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    box-shadow: 
      0 8px 16px rgba(102, 126, 234, 0.25),
      0 4px 8px rgba(102, 126, 234, 0.15),
      inset 0 1px 0 rgba(255, 255, 255, 0.1);
    transition: all 0.3s ease;
  
    &:hover {
      box-shadow: 
        0 12px 24px rgba(102, 126, 234, 0.3),
        0 6px 12px rgba(102, 126, 234, 0.2),
        inset 0 1px 0 rgba(255, 255, 255, 0.15);
    }
  
    .expression-area {
      margin-bottom: 8px;
      
      .expression-text {
        color: rgba(255, 255, 255, 0.85);
        font-size: 20px;
        font-weight: 500;
        font-family: 'JetBrains Mono', 'SF Mono', 'Monaco', 'Consolas', monospace;
        word-break: break-all;
        min-height: 28px;
        text-align: right;
        letter-spacing: 0.5px;
        line-height: 1.4;
        text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        transition: all 0.2s ease;
  
        &.error {
          color: #ffb3b3;
          animation: shake 0.4s ease;
        }
      }
    }
  
    .result-area {
      .result-text {
        color: #ffffff;
        font-size: 48px;
        font-weight: 600;
        font-family: 'JetBrains Mono', 'SF Mono', 'Monaco', 'Consolas', monospace;
        text-align: right;
        line-height: 1.2;
        letter-spacing: -0.5px;
        text-shadow: 
          0 2px 8px rgba(0, 0, 0, 0.2),
          0 1px 2px rgba(0, 0, 0, 0.1);
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        word-break: break-all;
  
        &.error {
          color: #ff6b6b;
          font-size: 20px;
          font-weight: 500;
          animation: shake 0.4s ease;
        }
      }
    }
  
    .memory-indicator {
      position: absolute;
      top: 16px;
      left: 16px;
      animation: fadeIn 0.3s ease;
    }
  }
  
  // 抖动动画
  @keyframes shake {
    0%, 100% {
      transform: translateX(0);
    }
    10%, 30%, 50%, 70%, 90% {
      transform: translateX(-4px);
    }
    20%, 40%, 60%, 80% {
      transform: translateX(4px);
    }
  }
  
  // 淡入动画
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: scale(0.8);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }
  
  // 响应式调整
  @media (max-width: 768px) {
    .calculator-display {
      padding: 20px 16px;
      min-height: 140px;
  
      .expression-area .expression-text {
        font-size: 16px;
      }
  
      .result-area .result-text {
        font-size: 36px;
  
        &.error {
          font-size: 16px;
        }
      }
    }
  }
  
  // 超小屏幕
  @media (max-width: 480px) {
    .calculator-display {
      .result-area .result-text {
        font-size: 28px;
      }
    }
  }
  </style>