<template>
    <div class="calculator-history">
      <div v-if="history.length === 0" class="empty-state">
        <t-icon name="inbox" size="48px" style="color: var(--td-text-color-placeholder)" />
        <p>暂无计算历史</p>
      </div>
  
      <div v-else class="history-list">
        <t-list :split="true">
          <t-list-item
            v-for="(item, index) in history"
            :key="index"
            class="history-item"
            @click="$emit('select', item)"
          >
            <template #content>
              <div class="history-content">
                <div class="expression">{{ item.expression }}</div>
                <div class="result">= {{ formatNumber(item.result) }}</div>
              </div>
            </template>
            <template #action>
              <t-space>
                <span class="timestamp">{{ formatTime(item.timestamp) }}</span>
                <t-button
                  theme="danger"
                  variant="text"
                  size="small"
                  @click.stop="removeItem(index)"
                >
                  删除
                </t-button>
              </t-space>
            </template>
          </t-list-item>
        </t-list>
  
        <div class="history-footer">
          <t-button theme="danger" variant="outline" block @click="$emit('clear')">
            清空历史
          </t-button>
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  import { computed } from 'vue';
  
  const props = defineProps({
    history: {
      type: Array,
      default: () => []
    }
  });
  
  const emit = defineEmits(['select', 'clear', 'remove']);
  
  const formatNumber = (num) => {
    if (typeof num !== 'number') return num;
    
    if (Math.abs(num) > 1e10 || (Math.abs(num) < 1e-6 && num !== 0)) {
      return num.toExponential(6);
    }
    
    return num.toLocaleString('en-US', {
      maximumFractionDigits: 10
    });
  };
  
  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now - date;
    
    // 小于1分钟
    if (diff < 60000) {
      return '刚刚';
    }
    
    // 小于1小时
    if (diff < 3600000) {
      return `${Math.floor(diff / 60000)}分钟前`;
    }
    
    // 小于1天
    if (diff < 86400000) {
      return `${Math.floor(diff / 3600000)}小时前`;
    }
    
    // 显示日期
    return date.toLocaleDateString('zh-CN', {
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };
  
  const removeItem = (index) => {
    emit('remove', index);
  };
  </script>
  
  <style scoped lang="less">
  .calculator-history {
    height: 100%;
    display: flex;
    flex-direction: column;
  
    .empty-state {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      color: var(--td-text-color-placeholder);
  
      p {
        margin-top: 16px;
        font-size: 14px;
      }
    }
  
    .history-list {
      flex: 1;
      overflow-y: auto;
  
      .history-item {
        cursor: pointer;
        transition: background-color 0.2s;
  
        &:hover {
          background-color: var(--td-bg-color-container-hover);
        }
  
        .history-content {
          .expression {
            font-size: 14px;
            color: var(--td-text-color-secondary);
            margin-bottom: 4px;
          }
  
          .result {
            font-size: 18px;
            font-weight: 600;
            color: var(--td-text-color-primary);
            font-family: 'Monaco', monospace;
          }
        }
  
        .timestamp {
          font-size: 12px;
          color: var(--td-text-color-placeholder);
        }
      }
  
      .history-footer {
        padding: 16px;
        border-top: 1px solid var(--td-component-border);
      }
    }
  }
  </style>