<template>
    <div class="investment-roi">
      <t-row :gutter="24">
        <!-- 左侧：输入表单 -->
        <t-col :xs="12" :lg="6">
          <t-card title="📝 投资信息" :bordered="true">
            <t-form :data="formData" label-align="top">
              <t-form-item label="投资成本（元）">
                <t-input-number
                  v-model="formData.cost"
                  :min="1000"
                  :max="100000000"
                  :step="1000"
                  placeholder="请输入投资成本"
                />
              </t-form-item>
  
              <t-form-item label="投资收益（元）">
                <t-input-number
                  v-model="formData.gain"
                  :min="0"
                  :max="100000000"
                  :step="1000"
                  placeholder="请输入投资收益"
                />
              </t-form-item>
  
              <t-form-item label="投资时长（年）">
                <t-input-number
                  v-model="formData.years"
                  :min="0.1"
                  :max="50"
                  :step="0.1"
                  :decimal-places="1"
                  placeholder="请输入投资时长"
                />
              </t-form-item>
  
              <t-divider>定投计算（可选）</t-divider>
  
              <t-form-item label="每月定投（元）">
                <t-input-number
                  v-model="formData.monthlyInvestment"
                  :min="0"
                  :step="100"
                  placeholder="每月定投金额"
                />
              </t-form-item>
  
              <t-form-item label="预期年化（%）">
                <t-input-number
                  v-model="formData.expectedReturn"
                  :min="0"
                  :max="100"
                  :step="0.5"
                  :decimal-places="2"
                  placeholder="预期年化收益率"
                />
              </t-form-item>
  
              <t-form-item label="定投年限（年）">
                <t-input-number
                  v-model="formData.investmentYears"
                  :min="1"
                  :max="50"
                  placeholder="定投年限"
                />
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
              <!-- ROI 计算结果 -->
              <div v-if="result.roi !== null">
                <h4 style="margin-bottom: 16px; color: #667eea;">💼 投资回报分析</h4>
                
                <div class="result-item highlight">
                  <span class="label">投资回报率 (ROI)</span>
                  <span class="value" :class="result.roi >= 0 ? 'profit' : 'loss'">
                    {{ result.roi.toFixed(2) }}%
                  </span>
                </div>
                
                <t-divider />
                
                <div class="result-item">
                  <span class="label">投资成本</span>
                  <span class="value">¥{{ formatNumber(formData.cost) }}</span>
                </div>
                
                <div class="result-item">
                  <span class="label">投资收益</span>
                  <span class="value">¥{{ formatNumber(formData.gain) }}</span>
                </div>
                
                <div class="result-item">
                  <span class="label">净利润</span>
                  <span class="value" :class="result.netProfit >= 0 ? 'profit' : 'loss'">
                    ¥{{ formatNumber(result.netProfit) }}
                  </span>
                </div>
                
                <div class="result-item">
                  <span class="label">年化收益率 (CAGR)</span>
                  <span class="value">{{ result.cagr.toFixed(2) }}%</span>
                </div>
  
                <t-divider />
  
                <t-alert :theme="getAlertTheme(result.roi)" style="margin-top: 12px">
                  {{ getRoiComment(result.roi) }}
                </t-alert>
              </div>
  
              <!-- 定投计算结果 -->
              <div v-if="result.fixedInvestment" style="margin-top: 24px">
                <h4 style="margin-bottom: 16px; color: #764ba2;">📅 定投收益预测</h4>
                
                <div class="result-item highlight">
                  <span class="label">预计最终金额</span>
                  <span class="value profit">
                    ¥{{ formatNumber(result.fixedInvestment.finalValue) }}
                  </span>
                </div>
                
                <t-divider />
                
                <div class="result-item">
                  <span class="label">累计投入</span>
                  <span class="value">¥{{ formatNumber(result.fixedInvestment.totalInvested) }}</span>
                </div>
                
                <div class="result-item">
                  <span class="label">投资收益</span>
                  <span class="value profit">
                    ¥{{ formatNumber(result.fixedInvestment.totalReturn) }}
                  </span>
                </div>
                
                <div class="result-item">
                  <span class="label">收益率</span>
                  <span class="value profit">
                    {{ result.fixedInvestment.returnRate.toFixed(2) }}%
                  </span>
                </div>
              </div>
            </div>
            <!-- 添加 AI 分析按钮 -->
           <AIAnalysisPanel
              type="roi"
              :data="formData"
              :result="result"
            />
          </t-card>
  
          <t-card v-else title="💡 使用提示" :bordered="true">
            <t-space direction="vertical">
              <p><strong>投资回报率计算：</strong></p>
              <p>1. 输入投资成本和收益金额</p>
              <p>2. 输入投资时长（用于计算年化收益）</p>
              <t-divider />
              <p><strong>定投收益预测：</strong></p>
              <p>1. 输入每月定投金额</p>
              <p>2. 设置预期年化收益率</p>
              <p>3. 选择定投年限</p>
              <t-divider />
              <p>💡 定投可以平摊成本，降低市场波动风险</p>
            </t-space>
          </t-card>
        </t-col>
      </t-row>
  
      <!-- 图表展示 -->
      <t-row v-if="result && result.fixedInvestment" :gutter="24" style="margin-top: 24px">
        <t-col :span="12">
          <t-card title="📈 定投增长趋势" :bordered="true">
            <div ref="chartRef" style="width: 100%; height: 400px"></div>
          </t-card>
        </t-col>
      </t-row>
    </div>
  </template>
  
  <script setup>
  import { ref, reactive, nextTick, onMounted } from 'vue';
  import { MessagePlugin } from 'tdesign-vue-next';
  import * as echarts from 'echarts';
  import { FinancialCalculator } from '@/utils/financial';
  import AIAnalysisPanel from '@/components/AIAnalysis/AIAnalysisPanel.vue';
  
  const formData = reactive({
    cost: 100000,
    gain: 150000,
    years: 3,
    monthlyInvestment: 0,
    expectedReturn: 8,
    investmentYears: 10
  });
  
  const result = ref(null);
  const chartRef = ref(null);
  let chartInstance = null;
  
  const calculate = () => {
    try {
      const calculatedResult = {};
  
      // 计算 ROI
      if (formData.cost > 0 && formData.gain >= 0) {
        const roi = FinancialCalculator.roi(formData.gain, formData.cost);
        const netProfit = formData.gain - formData.cost;
        const cagr = formData.years > 0 
          ? FinancialCalculator.cagr(formData.cost, formData.gain, formData.years)
          : 0;
  
        calculatedResult.roi = roi;
        calculatedResult.netProfit = netProfit;
        calculatedResult.cagr = cagr;
      }
  
      // 计算定投
      if (formData.monthlyInvestment > 0) {
        const fixedInvestment = FinancialCalculator.fixedInvestment(
          formData.monthlyInvestment,
          formData.expectedReturn / 100,
          formData.investmentYears
        );
        calculatedResult.fixedInvestment = fixedInvestment;
      }
  
      result.value = calculatedResult;
      MessagePlugin.success('计算完成！');
      
      nextTick(() => {
        if (result.value.fixedInvestment) {
          renderChart();
        }
      });
    } catch (error) {
      MessagePlugin.error('计算失败，请检查输入参数');
      console.error(error);
    }
  };
  
  const reset = () => {
    formData.cost = 100000;
    formData.gain = 150000;
    formData.years = 3;
    formData.monthlyInvestment = 0;
    formData.expectedReturn = 8;
    formData.investmentYears = 10;
    result.value = null;
  };
  
  const formatNumber = (num) => {
    return num.toLocaleString('zh-CN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };
  
  const getAlertTheme = (roi) => {
    if (roi >= 50) return 'success';
    if (roi >= 20) return 'info';
    if (roi >= 0) return 'warning';
    return 'error';
  };
  
  const getRoiComment = (roi) => {
    if (roi >= 100) return '🎉 优秀！投资回报率超过100%，投资表现非常出色！';
    if (roi >= 50) return '👍 很好！投资回报率达到50%以上，表现优异！';
    if (roi >= 20) return '✅ 良好！投资回报率在20%-50%之间，表现不错！';
    if (roi >= 0) return '⚠️ 一般。投资有正收益，但回报率较低，建议优化投资策略。';
    return '❌ 亏损。投资出现负收益，需要重新评估投资决策。';
  };
  
  const renderChart = () => {
    if (!chartRef.value || !result.value.fixedInvestment) return;
  
    if (!chartInstance) {
      chartInstance = echarts.init(chartRef.value);
    }
  
    const years = formData.investmentYears;
    const yearlyData = [];
    const investedData = [];
    const valueData = [];
  
    for (let year = 0; year <= years; year++) {
      const investmentResult = FinancialCalculator.fixedInvestment(
        formData.monthlyInvestment,
        formData.expectedReturn / 100,
        year
      );
      
      yearlyData.push(year);
      investedData.push(investmentResult.totalInvested);
      valueData.push(investmentResult.finalValue);
    }
  
    const option = {
      title: {
        text: '定投财富增长',
        left: 'center'
      },
      tooltip: {
        trigger: 'axis',
        formatter: function(params) {
          let result = `第 ${params[0].name} 年<br/>`;
          params.forEach(item => {
            result += `${item.seriesName}: ¥${formatNumber(item.value)}<br/>`;
          });
          return result;
        }
      },
      legend: {
        data: ['累计投入', '账户价值'],
        bottom: 10
      },
// 接上面的 grid 配置
    grid: {
      left: '3%',
      right: '4%',
      bottom: '15%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: yearlyData,
      name: '年份'
    },
    yAxis: {
      type: 'value',
      name: '金额',
      axisLabel: {
        formatter: (value) => `¥${(value / 10000).toFixed(0)}万`
      }
    },
    series: [
      {
        name: '累计投入',
        type: 'line',
        data: investedData,
        itemStyle: {
          color: '#667eea'
        },
        smooth: true
      },
      {
        name: '账户价值',
        type: 'line',
        data: valueData,
        itemStyle: {
          color: '#f093fb'
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(240, 147, 251, 0.3)' },
            { offset: 1, color: 'rgba(240, 147, 251, 0.05)' }
          ])
        },
        smooth: true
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
.investment-roi {
  .result-section {
    h4 {
      font-weight: 600;
    }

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

        &.profit {
          color: #52c41a;
        }

        &.loss {
          color: #e34d59;
        }
      }
    }
  }
}
</style>
     