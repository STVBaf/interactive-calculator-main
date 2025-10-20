<template>
    <div class="compound-interest">
      <t-row :gutter="24">
        <!-- 左侧：输入表单 -->
        <t-col :xs="12" :lg="6">
          <t-card title="📝 投资信息" :bordered="true">
            <t-form :data="formData" label-align="top">
              <t-form-item label="初始投资（元）">
                <t-input-number
                  v-model="formData.principal"
                  :min="1000"
                  :max="100000000"
                  :step="1000"
                  placeholder="请输入初始投资金额"
                />
              </t-form-item>
  
              <t-form-item label="年化收益率（%）">
                <t-input-number
                  v-model="formData.rate"
                  :min="0"
                  :max="100"
                  :step="0.1"
                  :decimal-places="2"
                  placeholder="请输入年化收益率"
                />
              </t-form-item>
  
              <t-form-item label="投资年限（年）">
                <t-input-number
                  v-model="formData.years"
                  :min="1"
                  :max="50"
                  placeholder="请输入投资年限"
                />
              </t-form-item>
  
              <t-form-item label="复利频率">
                <t-select v-model="formData.frequency" placeholder="选择复利频率">
                  <t-option :value="1" label="年复利（每年1次）" />
                  <t-option :value="2" label="半年复利（每年2次）" />
                  <t-option :value="4" label="季度复利（每年4次）" />
                  <t-option :value="12" label="月复利（每年12次）" />
                  <t-option :value="365" label="日复利（每年365次）" />
                </t-select>
              </t-form-item>
  
              <t-form-item label="定期追加投资（元/月）">
                <t-input-number
                  v-model="formData.monthlyAdd"
                  :min="0"
                  :step="100"
                  placeholder="每月追加金额（可选）"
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
              <div class="result-item highlight">
                <span class="label">最终金额</span>
                <span class="value">¥{{ formatNumber(result.finalAmount) }}</span>
              </div>
              
              <t-divider />
              
              <div class="result-item">
                <span class="label">初始投资</span>
                <span class="value">¥{{ formatNumber(formData.principal) }}</span>
              </div>
              
              <div class="result-item" v-if="formData.monthlyAdd > 0">
                <span class="label">累计追加</span>
                <span class="value">¥{{ formatNumber(result.totalAdded) }}</span>
              </div>
              
              <div class="result-item">
                <span class="label">总投入</span>
                <span class="value">¥{{ formatNumber(result.totalInvested) }}</span>
              </div>
              
              <div class="result-item">
                <span class="label">投资收益</span>
                <span class="value profit">¥{{ formatNumber(result.profit) }}</span>
              </div>
              
              <div class="result-item">
                <span class="label">收益率</span>
                <span class="value profit">{{ result.returnRate.toFixed(2) }}%</span>
              </div>
  
              <t-divider />
  
              <div class="result-item">
                <span class="label">实际年化</span>
                <span class="value">{{ result.effectiveRate.toFixed(2) }}%</span>
              </div>
              
              <div class="result-item">
                <span class="label">年均增长</span>
                <span class="value">¥{{ formatNumber(result.averageYearlyGrowth) }}</span>
              </div>
            </div>
  
            <t-alert theme="info" message="提示" style="margin-top: 16px">
              复利的力量在于时间积累，投资时间越长，收益增长越明显。
            </t-alert>
            <!-- 添加 AI 分析按钮 -->
            <AIAnalysisPanel
              type="compound"
              :data="formData"
              :result="result"
            />
          </t-card>
  
          <t-card v-else title="💡 使用提示" :bordered="true">
            <t-space direction="vertical">
              <p>1. 输入初始投资金额和年化收益率</p>
              <p>2. 选择投资年限和复利计算频率</p>
              <p>3. 可选择性输入每月追加投资金额</p>
              <p>4. 点击"开始计算"查看收益预测</p>
              <t-divider />
              <p><strong>复利计算：</strong>利息会加入本金继续产生收益</p>
              <p><strong>频率影响：</strong>复利频率越高，最终收益越高</p>
            </t-space>
          </t-card>
        </t-col>
      </t-row>
  
      <!-- 图表展示 -->
      <t-row v-if="result" :gutter="24" style="margin-top: 24px">
        <t-col :span="12">
          <t-card title="📈 财富增长曲线" :bordered="true">
            <div ref="chartRef" style="width: 100%; height: 400px"></div>
          </t-card>
        </t-col>
  
        <t-col :span="12">
          <t-card title="🥧 收益构成分析" :bordered="true">
            <div ref="pieChartRef" style="width: 100%; height: 400px"></div>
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
    principal: 100000,
    rate: 8,
    years: 10,
    frequency: 12,
    monthlyAdd: 0
  });
  
  const result = ref(null);
  const chartRef = ref(null);
  const pieChartRef = ref(null);
  let chartInstance = null;
  let pieChartInstance = null;
  
  const calculate = () => {
    const { principal, rate, years, frequency, monthlyAdd } = formData;
    const annualRate = rate / 100;
  
    try {
      let finalAmount;
      let totalInvested = principal;
      let totalAdded = 0;
  
      if (monthlyAdd > 0) {
        // 有定期追加的情况
        finalAmount = FinancialCalculator.compoundInterest(principal, annualRate, years, frequency);
        
        // 计算定投部分
        const months = years * 12;
        const monthlyRate = annualRate / 12;
        
        for (let i = 1; i <= months; i++) {
          const remainingMonths = months - i;
          const remainingYears = remainingMonths / 12;
          const addedAmount = FinancialCalculator.compoundInterest(
            monthlyAdd,
            annualRate,
            remainingYears,
            frequency
          );
          finalAmount += addedAmount;
          totalAdded += monthlyAdd;
        }
        
        totalInvested = principal + totalAdded;
      } else {
        // 仅初始投资
        finalAmount = FinancialCalculator.compoundInterest(principal, annualRate, years, frequency);
      }
  
      const profit = finalAmount - totalInvested;
      const returnRate = (profit / totalInvested) * 100;
      const effectiveRate = (Math.pow(finalAmount / principal, 1 / years) - 1) * 100;
      const averageYearlyGrowth = profit / years;
  
      result.value = {
        finalAmount,
        totalInvested,
        totalAdded,
        profit,
        returnRate,
        effectiveRate,
        averageYearlyGrowth
      };
  
      MessagePlugin.success('计算完成！');
      nextTick(() => {
        renderCharts();
      });
    } catch (error) {
      MessagePlugin.error('计算失败，请检查输入参数');
      console.error(error);
    }
  };
  
  const reset = () => {
    formData.principal = 100000;
    formData.rate = 8;
    formData.years = 10;
    formData.frequency = 12;
    formData.monthlyAdd = 0;
    result.value = null;
  };
  
  const formatNumber = (num) => {
    return num.toLocaleString('zh-CN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };
  
  const renderCharts = () => {
    renderLineChart();
    renderPieChart();
  };
  
  const renderLineChart = () => {
    if (!chartRef.value) return;
  
    if (!chartInstance) {
      chartInstance = echarts.init(chartRef.value);
    }
  
    const { principal, rate, years, frequency, monthlyAdd } = formData;
    const annualRate = rate / 100;
    
    const yearlyData = [];
    const principalData = [];
    const interestData = [];
  
    for (let year = 0; year <= years; year++) {
      let amount = FinancialCalculator.compoundInterest(principal, annualRate, year, frequency);
      let invested = principal;
  
      if (monthlyAdd > 0) {
        const months = year * 12;
        for (let i = 1; i <= months; i++) {
          const remainingMonths = months - i;
          const remainingYears = remainingMonths / 12;
          amount += FinancialCalculator.compoundInterest(monthlyAdd, annualRate, remainingYears, frequency);
          invested += monthlyAdd;
        }
      }
  
      yearlyData.push(year);
      principalData.push(invested);
      interestData.push(amount);
    }
  
    const option = {
      title: {
        text: '投资增长趋势',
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
        data: ['投入本金', '账户总额'],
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
          name: '投入本金',
          type: 'line',
          data: principalData,
          itemStyle: {
            color: '#667eea'
          },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(102, 126, 234, 0.3)' },
              { offset: 1, color: 'rgba(102, 126, 234, 0.05)' }
            ])
          },
          smooth: true
        },
        {
          name: '账户总额',
          type: 'line',
          data: interestData,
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
  
  const renderPieChart = () => {
    if (!pieChartRef.value || !result.value) return;
  
    if (!pieChartInstance) {
      pieChartInstance = echarts.init(pieChartRef.value);
    }
  
    const option = {
      title: {
        text: '收益构成',
        left: 'center'
      },
      tooltip: {
        trigger: 'item',
        formatter: function(params) {
          return `${params.name}<br/>金额: ¥${formatNumber(params.value)}<br/>占比: ${params.percent}%`;
        }
      },
      legend: {
        orient: 'vertical',
        left: 'left',
        top: 'middle'
      },
      series: [
        {
          type: 'pie',
          radius: ['40%', '70%'],
          avoidLabelOverlap: false,
          itemStyle: {
            borderRadius: 10,
            borderColor: '#fff',
            borderWidth: 2
          },
          label: {
            show: true,
            formatter: '{b}\n¥{c}'
          },
          emphasis: {
            label: {
              show: true,
              fontSize: 18,
              fontWeight: 'bold'
            }
          },
          data: [
          {
            value: formData.principal,
            name: '初始投资',
            itemStyle: { color: '#667eea' }
          },
          {
            value: result.value.totalAdded,
            name: '追加投资',
            itemStyle: { color: '#764ba2' }
          },
          {
            value: result.value.profit,
            name: '投资收益',
            itemStyle: { color: '#f093fb' }
          }
        ]
      }
    ]
  };

  pieChartInstance.setOption(option);
};

onMounted(() => {
  window.addEventListener('resize', () => {
    chartInstance?.resize();
    pieChartInstance?.resize();
  });
});
</script>

<style scoped lang="less">
.compound-interest {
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

        &.profit {
          color: #52c41a;
        }
      }
    }
  }
}
</style>