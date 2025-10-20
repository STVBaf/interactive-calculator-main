<template>
    <div class="financial-calculator">
      <t-card :bordered="true" hover-shadow class="calculator-card">
        <template #header>
          <div class="calculator-header">
            <span class="title">📊 金融计算器</span>
          </div>
        </template>
  
        <t-tabs v-model="activeTab" theme="normal" size="large">
          <t-tab-panel value="loan" label="💳 贷款计算">
            <LoanCalculator />
          </t-tab-panel>
          
          <t-tab-panel value="compound" label="📈 复利计算">
            <CompoundInterest />
          </t-tab-panel>
          
          <t-tab-panel value="investment" label="💰 投资回报">
            <InvestmentROI />
          </t-tab-panel>
          
          <t-tab-panel value="risk" label="⚠️ 风险评估">
            <RiskAssessment />
          </t-tab-panel>
          
          <t-tab-panel value="npv" label="📊 NPV/IRR">
            <NPVCalculator />
          </t-tab-panel>
        </t-tabs>
      </t-card>
    </div>
  </template>
  
  <script setup>
  import { ref } from 'vue';
  import LoanCalculator from './LoanCalculator.vue';
  import CompoundInterest from './CompoundInterest.vue';
  import InvestmentROI from './InvestmentROI.vue';
  import RiskAssessment from './RiskAssessment.vue';
  import NPVCalculator from './NPVCalculator.vue';
  
  const activeTab = ref('loan');
  </script>
  
  <style scoped lang="less">
  .financial-calculator {
    max-width: 1200px;
    margin: 0 auto;
  
    .calculator-card {
      border-radius: 12px;
      overflow: hidden;
    }
  
    .calculator-header {
      .title {
        font-size: 24px;
        font-weight: 600;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }
    }
  
    :deep(.t-tabs__nav-item) {
      font-size: 16px;
      font-weight: 500;
      padding: 12px 24px;
    }
  
    :deep(.t-tabs__content) {
      padding: 24px 0;
    }
  }
  </style>