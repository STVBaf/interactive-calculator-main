<template>
    <div class="navigation">
      <t-tabs 
        :value="activeValue" 
        theme="card" 
        size="large"
        @change="handleChange"
      >
        <t-tab-panel value="scientific" :label="renderLabel('🔬', '科学计算器')" />
        <t-tab-panel value="financial" :label="renderLabel('📊', '金融计算器')" />
      </t-tabs>
    </div>
  </template>
  
  <script setup>
  import { h, computed } from 'vue';
  
  const props = defineProps({
    active: {
      type: String,
      default: 'scientific'
    }
  });
  
  const emit = defineEmits(['update:active', 'change']);
  
  const activeValue = computed({
    get: () => props.active,
    set: (value) => emit('update:active', value)
  });
  
  const handleChange = (value) => {
    emit('update:active', value);
    emit('change', value);
  };
  
  const renderLabel = (icon, text) => {
    return h('div', { class: 'nav-label' }, [
      h('span', { class: 'nav-icon' }, icon),
      h('span', { class: 'nav-text' }, text)
    ]);
  };
  </script>
  
  <script>
  import { computed } from 'vue';
  
  export default {
    name: 'Navigation'
  };
  </script>
  
  <style scoped lang="less">
  .navigation {
    :deep(.t-tabs__nav-wrap) {
      border: none;
    }
  
    :deep(.t-tabs__nav) {
      background: transparent;
    }
  
    :deep(.t-tabs__nav-item) {
      font-weight: 500;
      padding: 8px 24px;
      transition: all 0.3s ease;
  
      &:hover {
        color: #667eea;
      }
    }
  
    :deep(.t-is-active) {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: #fff !important;
      border-radius: 8px;
  
      &:hover {
        color: #fff !important;
      }
    }
  
    .nav-label {
      display: flex;
      align-items: center;
      gap: 8px;
  
      .nav-icon {
        font-size: 18px;
      }
  
      .nav-text {
        font-size: 15px;
      }
    }
  }
  
  @media (max-width: 768px) {
    .navigation {
      width: 100%;
  
      :deep(.t-tabs__nav-item) {
        padding: 8px 16px;
      }
  
      .nav-label {
        .nav-text {
          font-size: 14px;
        }
      }
    }
  }
  </style>
  