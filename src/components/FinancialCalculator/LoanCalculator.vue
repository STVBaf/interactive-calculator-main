<template>
    <div class="loan-calculator">
      <t-row :gutter="24">
        <!-- 左侧：输入表单 -->
        <t-col :xs="12" :lg="6">
          <t-card title="📝 贷款信息" :bordered="true">
            <t-form :data="formData" label-align="top">
              <t-form-item label="贷款金额（元）">
                <t-input-number
                  v-model="formData.principal"
                  :min="10000"
                  :max="100000000"
                  :step="10000"
                  placeholder="请输入贷款金额"
                />
              </t-form-item>
  
              <t-form-item label="年利率（%）">
                <t-input-number
                  v-model="formData.rate"
                  :min="0.1"
                  :max="30"
                  :step="0.1"
                  :decimal-places="2"
                  placeholder="请输入年利率"
                />
              </t-form-item>
  
              <t-form-item label="贷款期限（年）">
                <t-input-number
                  v-model="formData.years"
                  :min="1"
                  :max="30"
                  placeholder="请输入贷款年限"
                />
              </t-form-item>
  
              <t-form-item label="还款方式">
                <t-radio-group v-model="formData.type">
                  <t-radio value="equal-payment">等额本息</t-radio>
                  <t-radio value="equal-principal">等额本金</t-radio>
                </t-radio-group>
              </t-form-item>
  
              <t-form-item>
                <t-space direction="vertical" style="width: 100%">
                  <t-button
                    theme="primary"
                    block
                    size="large"
                    @click="calculate"
                  >
                    开始计算
                  </t-button>
                  <t-button
                    theme="default"
                    variant="outline"
                    block
                    @click="reset"
                  >
                    重置
                  </t-button>
                </t-space>
              </t-form-item>
            </t-form>
          </t-card>
        </t-col>
  
        <!-- 右侧：计算结果 -->
        <t-col :xs="12" :lg="6">
          <t-card v-if="result" title="📊 计算结果" :bordered="true">
            <div class="result-section">
              <div class="result-item highlight">
                <span class="label">月供金额</span>
                <span class="value">¥{{ formatNumber(result.monthlyPayment) }}</span>
              </div>
              
              <t-divider />
              
              <div class="result-item">
                <span class="label">贷款总额</span>
                <span class="value">¥{{ formatNumber(formData.principal) }}</span>
              </div>
              
              <div class="result-item">
                <span class="label">支付总额</span>
                <span class="value">¥{{ formatNumber(result.totalPayment) }}</span>
              </div>
              
              <div class="result-item">
                <span class="label">支付利息</span>
                <span class="value danger">¥{{ formatNumber(result.totalInterest) }}</span>
              </div>
              
              <div class="result-item">
                <span class="label">利息占比</span>
                <span class="value">{{ ((result.totalInterest / result.totalPayment) * 100).toFixed(2) }}%</span>
              </div>
  
              <t-divider />
  
              <div v-if="formData.type === 'equal-principal'" class="result-item">
                <span class="label">首月月供</span>
                <span class="value">¥{{ formatNumber(result.firstMonthPayment) }}</span>
              </div>
              
              <div v-if="formData.type === 'equal-principal'" class="result-item">
                <span class="label">末月月供</span>
                <span class="value">¥{{ formatNumber(result.lastMonthPayment) }}</span>
              </div>
            </div>
  
            <t-button
              theme="primary"
              variant="outline"
              block
              style="margin-top: 16px"
              @click="showSchedule = true"
            >
              查看还款计划
            </t-button>
            <!-- 添加 AI 分析按钮 -->
            <AIAnalysisPanel
              type="loan"
              :data="formData"
              :result="result"
              @analyzed="handleAIAnalyzed"
            />
          </t-card>
  
          <t-card v-else title="💡 使用提示" :bordered="true">
            <t-space direction="vertical">
              <p>1. 输入贷款金额、年利率和贷款期限</p>
              <p>2. 选择还款方式（等额本息或等额本金）</p>
              <p>3. 点击"开始计算"查看结果</p>
              <t-divider />
              <p><strong>等额本息：</strong>每月还款金额固定</p>
              <p><strong>等额本金：</strong>每月还款本金固定，利息递减</p>
            </t-space>
          </t-card>
        </t-col>
      </t-row>
  
      <!-- 图表展示 -->
      <t-row v-if="result" :gutter="24" style="margin-top: 24px">
        <t-col :span="12">
          <t-card title="📉 还款趋势图" :bordered="true">
            <div ref="chartRef" style="width: 100%; height: 400px"></div>
          </t-card>
        </t-col>
      </t-row>
  
      <!-- 还款计划表抽屉 -->
      <t-drawer
        v-model:visible="showSchedule"
        header="📅 还款计划明细"
        size="80%"
        :footer="false"
      >
        <t-table
          :data="schedule"
          :columns="scheduleColumns"
          row-key="month"
          :pagination="{ defaultPageSize: 12 }"
          stripe
          bordered
        >
          <template #month="{ row }">
            第 {{ row.month }} 期
          </template>
          <template #payment="{ row }">
            ¥{{ formatNumber(row.payment) }}
          </template>
          <template #principal="{ row }">
            ¥{{ formatNumber(row.principal) }}
          </template>
          <template #interest="{ row }">
            ¥{{ formatNumber(row.interest) }}
          </template>
          <template #remaining="{ row }">
            ¥{{ formatNumber(row.remaining) }}
          </template>
        </t-table>
      </t-drawer>
    </div>
  </template>
  
  <script setup>
  import { ref, reactive, watch, onMounted, nextTick } from 'vue';
  import { MessagePlugin } from 'tdesign-vue-next';
  import * as echarts from 'echarts';
  import { FinancialCalculator } from '@/utils/financial';
  import AIAnalysisPanel from '@/components/AIAnalysis/AIAnalysisPanel.vue';

  
  const formData = reactive({
    principal: 1000000,
    rate: 4.9,
    years: 30,
    type: 'equal-payment'
  });
  
  // 添加 AI 分析处理函数
  /*const handleAIAnalyzed = (analysisContent) => {
    console.log('AI 分析完成:', analysisContent);
    // 可以在这里添加额外的处理逻辑
  };*/

  const result = ref(null);
  const schedule = ref([]);
  const showSchedule = ref(false);
  const chartRef = ref(null);
  let chartInstance = null;
  
  const scheduleColumns = [
    { colKey: 'month', title: '期数', width: 100 },
    { colKey: 'payment', title: '月供', width: 150 },
    { colKey: 'principal', title: '本金', width: 150 },
    { colKey: 'interest', title: '利息', width: 150 },
    { colKey: 'remaining', title: '剩余本金', width: 150 }
  ];
  
  const calculate = () => {
    const { principal, rate, years, type } = formData;
    const months = years * 12;
    const annualRate = rate / 100;
  
    try {
      if (type === 'equal-payment') {
        // 等额本息
        const monthlyPayment = FinancialCalculator.equalPaymentMonthly(
          principal,
          annualRate,
          months
        );
        const totalPayment = monthlyPayment * months;
        const totalInterest = totalPayment - principal;
  
        result.value = {
          monthlyPayment,
          totalPayment,
          totalInterest
        };
  
        schedule.value = FinancialCalculator.generateEqualPaymentSchedule(
          principal,
          annualRate,
          months
        );
      } else {
        // 等额本金
        const firstMonthPayment = FinancialCalculator.equalPrincipalMonthly(
          principal,
          annualRate,
          months,
          1
        );
        const lastMonthPayment = FinancialCalculator.equalPrincipalMonthly(
          principal,
          annualRate,
          months,
          months
        );
  
        schedule.value = FinancialCalculator.generateEqualPrincipalSchedule(
          principal,
          annualRate,
          months
        );
  
        const totalPayment = schedule.value.reduce((sum, item) => sum + item.payment, 0);
        const totalInterest = totalPayment - principal;
  
        result.value = {
          monthlyPayment: firstMonthPayment,
          firstMonthPayment,
          lastMonthPayment,
          totalPayment,
          totalInterest
        };
      }
  
      MessagePlugin.success('计算完成！');
      nextTick(() => {
        renderChart();
      });
    } catch (error) {
      MessagePlugin.error('计算失败，请检查输入参数');
      console.error(error);
    }
  };
  
  const reset = () => {
    formData.principal = 1000000;
    formData.rate = 4.9;
    formData.years = 30;
    formData.type = 'equal-payment';
    result.value = null;
    schedule.value = [];
  };
  
  const formatNumber = (num) => {
    return num.toLocaleString('zh-CN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };
  
  const renderChart = () => {
    if (!chartRef.value || !schedule.value.length) return;
  
    if (!chartInstance) {
      chartInstance = echarts.init(chartRef.value);
    }
  
    const option = {
      title: {
        text: '还款构成趋势',
        left: 'center'
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'shadow'
        },
        formatter: function(params) {
          let result = `第 ${params[0].name} 期<br/>`;
          params.forEach(item => {
            result += `${item.seriesName}: ¥${formatNumber(item.value)}<br/>`;
          });
          return result;
        }
      },
      legend: {
        data: ['本金', '利息'],
        bottom: 10
      },
      grid: {
        left: '3%',
        right: '4%',
        bottom: '15%',
        containLabel: true
      },
      xAxis: {
        type: 'category',
        data: schedule.value.map(item => item.month),
        axisLabel: {
          interval: Math.floor(schedule.value.length / 10)
        }
      },
      yAxis: {
        type: 'value',
        axisLabel: {
          formatter: (value) => `¥${(value / 10000).toFixed(1)}万`
        }
      },
      series: [
        {
          name: '本金',
          type: 'bar',
          stack: 'total',
          data: schedule.value.map(item => item.principal),
          itemStyle: {
            color: '#667eea'
          }
        },
        {
          name: '利息',
          type: 'bar',
          stack: 'total',
          data: schedule.value.map(item => item.interest),
          itemStyle: {
            color: '#f093fb'
          }
        }
      ]
    };
  
    chartInstance.setOption(option);
  };
  
  onMounted(() => {
    window.addEventListener('resize', () => {
      chartInstance?.resize();
    });
  });
  </script>
  
  <style scoped lang="less">
  .loan-calculator {
    .result-section {
      .result-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 12px 0;
        font-size: 15px;
  
        &.highlight {
          padding: 16px;
          background: linear-gradient(135deg, #667eea15 0%, #764ba215 100%);
          border-radius: 8px;
          margin-bottom: 16px;
  
          .label {
            font-size: 16px;
            font-weight: 600;
            color: #667eea;
          }
  
          .value {
            font-size: 28px;
            font-weight: 700;
            color: #667eea;
            font-family: 'JetBrains Mono', monospace;
          }
        }
  
        .label {
          color: #666;
        }
  
        .value {
          font-weight: 600;
          color: #333;
          font-family: 'JetBrains Mono', monospace;
  
          &.danger {
            color: #e34d59;
          }
        }
      }
    }
  }
  </style>