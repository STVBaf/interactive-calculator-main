<template>
    <div class="scientific-calculator">
      <t-card :bordered="true" hover-shadow class="calculator-card">
        <template #header>
          <div class="calculator-header">
            <span class="title">🔬 科学计算器</span>
            <t-space>
              <t-button
                theme="default"
                variant="text"
                @click="toggleHistory"
              >
                <template #icon>
                  <HistoryIcon />
                </template>
                历史记录
              </t-button>
              <t-button
                theme="default"
                variant="text"
                @click="toggleMode"
              >
                {{ isScientific ? '标准' : '科学' }}
              </t-button>
              <t-button
                theme="primary"
                variant="outline"
                @click="handleToggleAngle"
              >
                {{ angleMode === 'deg' ? '角度制' : '弧度制' }}
              </t-button>
            </t-space>
          </div>
        </template>
  
        <div class="calculator-body">
          <!-- 显示屏 -->
          <Display
            :expression="expression"
            :result="result"
            :error="error"
          />
  
          <!-- 按钮面板 -->
          <ButtonPanel
            :is-scientific="isScientific"
            @click="handleButtonClick"
          />
        </div>
  
        <!-- 历史记录抽屉 -->
        <t-drawer
          v-model:visible="showHistory"
          header="计算历史"
          :footer="false"
          size="400px"
          placement="right"
        >
          <History
            :history="history"
            @select="handleHistorySelect"
            @clear="clearHistory"
          />
        </t-drawer>
      </t-card>
    </div>
  </template>
  
  <script setup>
  import { ref, computed } from 'vue';
  import { MessagePlugin } from 'tdesign-vue-next';
  import { HistoryIcon } from 'tdesign-icons-vue-next';
  import Display from './Display.vue';
  import ButtonPanel from './ButtonPanel.vue';
  import History from './History.vue';
  import { useCalculator } from '@/composables/useCalculator';
  
  const {
    expression,
    result,
    error,
    history,
    appendToExpression,
    calculate,
    clear,
    clearEntry,
    backspace,
    addToHistory,
    clearHistory: clearHistoryData,
    removeHistoryItem,
    angleMode,
    toggleAngleMode
  } = useCalculator();
  
  const isScientific = ref(true);
  const showHistory = ref(false);
  
  const toggleMode = () => {
    isScientific.value = !isScientific.value;
    MessagePlugin.success(`已切换到${isScientific.value ? '科学' : '标准'}模式`);
  };
  
  const toggleHistory = () => {
    showHistory.value = !showHistory.value;
  };

  const handleToggleAngle = () => {
    toggleAngleMode();
    MessagePlugin.success(`已切换为${angleMode === 'deg' ? '角度制' : '弧度制'}`);
  };
  
  const handleButtonClick = (button) => {
    try {
      switch (button.action) {
        case 'number':
        case 'operator':
        case 'function':
        case 'constant':
          appendToExpression(button.value);
          break;
        
        case 'equals':
          calculate();
          break;
        
        case 'clear':
          clear();
          break;
        
        case 'clearEntry':
          clearEntry();
          break;
        
        case 'backspace':
          backspace();
          break;
        
        case 'bracket':
          appendToExpression(button.value);
          break;
        
        default:
          console.warn('Unknown action:', button.action);
      }
    } catch (err) {
      MessagePlugin.error(err.message || '计算错误');
    }
  };
  
  const handleHistorySelect = (item) => {
    expression.value = item.expression;
    result.value = item.result;
    showHistory.value = false;
  };
  
  const clearHistory = () => {
    clearHistoryData();
    MessagePlugin.success('历史记录已清空');
  };
  
  const handleRemoveHistory = (index) => {
    removeHistoryItem(index);
    MessagePlugin.success('已删除该记录');
  };
  
  // 键盘支持
  const handleKeyPress = (event) => {
    const key = event.key;
    
    const keyMap = {
      '0': { action: 'number', value: '0' },
      '1': { action: 'number', value: '1' },
      '2': { action: 'number', value: '2' },
      '3': { action: 'number', value: '3' },
      '4': { action: 'number', value: '4' },
      '5': { action: 'number', value: '5' },
      '6': { action: 'number', value: '6' },
      '7': { action: 'number', value: '7' },
      '8': { action: 'number', value: '8' },
      '9': { action: 'number', value: '9' },
      '.': { action: 'number', value: '.' },
      '+': { action: 'operator', value: '+' },
      '-': { action: 'operator', value: '-' },
      '*': { action: 'operator', value: '*' },
      '/': { action: 'operator', value: '/' },
      '(': { action: 'bracket', value: '(' },
      ')': { action: 'bracket', value: ')' },
      'Enter': { action: 'equals' },
      '=': { action: 'equals' },
      'Escape': { action: 'clear' },
      'Backspace': { action: 'backspace' }
    };
    
    const button = keyMap[key];
    if (button) {
      event.preventDefault();
      handleButtonClick(button);
    }
  };
  
  // 挂载键盘事件
  import { onMounted, onUnmounted } from 'vue';
  
  onMounted(() => {
    window.addEventListener('keydown', handleKeyPress);
  });
  
  onUnmounted(() => {
    window.removeEventListener('keydown', handleKeyPress);
  });
  </script>
  
  <style scoped lang="less">
  .scientific-calculator {
    max-width: 900px;
    margin: 0 auto;
    padding: 24px;
  
    .calculator-card {
      border-radius: 12px;
      overflow: hidden;
    }
  
    .calculator-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
  
      .title {
        font-size: 20px;
        font-weight: 600;
        color: var(--td-text-color-primary);
      }
    }
  
    .calculator-body {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
  }
  </style>