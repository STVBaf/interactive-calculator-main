<template>
    <div class="button-panel">
      <div class="button-grid" :class="{ scientific: isScientific }">
        <!-- 科学计算按钮 (仅科学模式) -->
        <template v-if="isScientific">
          <div class="scientific-buttons">
            <t-button
              v-for="btn in scientificButtons"
              :key="btn.label"
              :theme="btn.theme || 'default'"
              :variant="btn.variant || 'base'"
              class="calc-button"
              @click="$emit('click', btn)"
            >
              <span v-html="btn.label"></span>
            </t-button>
          </div>
        </template>
  
        <!-- 主计算区 -->
        <div class="main-buttons">
          <!-- 功能按钮行 -->
          <div class="function-row">
            <t-button
              v-for="btn in functionButtons"
              :key="btn.label"
              :theme="btn.theme || 'default'"
              :variant="btn.variant || 'outline'"
              class="calc-button"
              @click="$emit('click', btn)"
            >
              {{ btn.label }}
            </t-button>
          </div>
  
          <!-- 数字和运算符 -->
          <div class="number-grid">
            <t-button
              v-for="btn in numberButtons"
              :key="btn.label"
              :theme="btn.theme || 'default'"
              class="calc-button"
              :class="btn.class"
              @click="$emit('click', btn)"
            >
              {{ btn.label }}
            </t-button>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  import { computed } from 'vue';
  import { 
    scientificButtons, 
    functionButtons, 
    numberButtons 
  } from './constants';
  
  const props = defineProps({
    isScientific: {
      type: Boolean,
      default: true
    }
  });
  
  defineEmits(['click']);
  </script>
  
  <style scoped lang="less">
  .button-panel {
    .button-grid {
      display: flex;
      gap: 12px;
  
      &.scientific {
        .scientific-buttons {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 8px;
          min-width: 300px;
        }
      }
  
      .main-buttons {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 8px;
  
        .function-row {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 8px;
        }
  
        .number-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 8px;
          grid-template-areas:
            "n7 n8 n9 div"
            "n4 n5 n6 mul"
            "n1 n2 n3 sub"
            "n0 n0 dot add"
            "lparen rparen equals equals";
        }
      }
    }
  
    .calc-button {
      min-width: 60px;
      height: 56px;
      font-size: 16px;
      font-weight: 500;
      border-radius: 8px;
      transition: all 0.2s ease;
  
      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      }
  
      &:active {
        transform: translateY(0);
      }
  
      &.zero {
        grid-area: n0;
      }
  
      &.equals {
        grid-area: equals;
      }

      &.lparen { grid-area: lparen; }
      &.rparen { grid-area: rparen; }
    }
  }
  
  // 响应式设计
  @media (max-width: 768px) {
    .button-grid {
      flex-direction: column !important;
  
      .scientific-buttons {
        min-width: 100% !important;
        grid-template-columns: repeat(4, 1fr) !important;
      }
    }
  }
  </style>