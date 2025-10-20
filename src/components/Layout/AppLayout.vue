<template>
    <t-layout class="app-layout">
      <!-- 顶部导航 -->
      <t-header class="app-header">
        <div class="header-content">
          <div class="logo">
            <span class="logo-icon">💰</span>
            <span class="logo-text">智能计算平台</span>
          </div>
          <Navigation v-model:active="activeTab" @change="handleTabChange" />
        </div>
      </t-header>
  
      <!-- 主内容区 -->
      <t-content class="app-content">
        <transition name="fade" mode="out-in">
          <component :is="currentComponent" :key="activeTab" @close="handleCloseGuide" />
        </transition>
      </t-content>
  
      <!-- 底部 -->
      <t-footer class="app-footer">
        <div class="footer-content">
          <p>© 2025 STVBaf和zzztrx的智能计算器平台 | Powered by TDesign & Vue 3</p>
          <t-space>
            <a href="#" class="footer-link" @click.prevent="handleShowGuide">使用指南</a>
            <a href="#" class="footer-link">反馈建议</a>
          </t-space>
        </div>
      </t-footer>
    </t-layout>
  </template>
  
  <script setup>
  import { ref, computed } from 'vue';
  import Navigation from './Navigation.vue';
  import ScientificCalculator from '../ScientificCalculator/index.vue';
  import FinancialCalculator from '../FinancialCalculator/index.vue';
  import UserGuide from '../Guide/UserGuide.vue';
  
  const activeTab = ref('scientific');
  const showGuide = ref(false);
  
  const currentComponent = computed(() => {
    if (showGuide.value) {
      return UserGuide;
    }
    
    switch (activeTab.value) {
      case 'scientific':
        return ScientificCalculator;
      case 'financial':
        return FinancialCalculator;
      default:
        return ScientificCalculator;
    }
  });
  
  const handleTabChange = (value) => {
    activeTab.value = value;
    showGuide.value = false;
  };

  const handleShowGuide = () => {
    showGuide.value = true;
  };

  const handleCloseGuide = () => {
    showGuide.value = false;
  };
  </script>
  
  <style scoped lang="less">
  .app-layout {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }
  
  .app-header {
    background: #fff;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    position: sticky;
    top: 0;
    z-index: 1000;
    padding: 0;
  
    .header-content {
      max-width: 1400px;
      margin: 0 auto;
      padding: 0 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      height: 64px;
  
      .logo {
        display: flex;
        align-items: center;
        gap: 12px;
        font-size: 20px;
        font-weight: 600;
        color: #333;
  
        .logo-icon {
          font-size: 28px;
        }
  
        .logo-text {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
      }
    }
  }
  
  .app-content {
    flex: 1;
    padding: 32px 24px;
    max-width: 1400px;
    margin: 0 auto;
    width: 100%;
  }
  
  .app-footer {
    background: #fff;
    border-top: 1px solid #e8e8e8;
    padding: 24px;
  
    .footer-content {
      max-width: 1400px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
      color: #999;
      font-size: 14px;
  
      .footer-link {
        color: #666;
        text-decoration: none;
        transition: color 0.3s;
  
        &:hover {
          color: #667eea;
        }
      }
    }
  }
  
  // 过渡动画
  .fade-enter-active,
  .fade-leave-active {
    transition: opacity 0.3s ease, transform 0.3s ease;
  }
  
  .fade-enter-from {
    opacity: 0;
    transform: translateY(10px);
  }
  
  .fade-leave-to {
    opacity: 0;
    transform: translateY(-10px);
  }
  
  // 响应式
  @media (max-width: 768px) {
    .app-header .header-content {
      flex-direction: column;
      height: auto;
      padding: 16px 24px;
      gap: 16px;
    }
  
    .app-footer .footer-content {
      flex-direction: column;
      gap: 12px;
      text-align: center;
    }
  }
  </style>