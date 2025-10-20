<template>
    <div class="risk-assessment">
      <t-row :gutter="24">
        <!-- 左侧：输入表单 -->
        <t-col :xs="12" :lg="6">
          <t-card title="📝 投资数据" :bordered="true">
            <t-form :data="formData" label-align="top">
              <t-form-item label="历史收益率（%，用逗号分隔）">
                <t-textarea
                  v-model="formData.returnsInput"
                  placeholder="例如: 5, 8, -2, 12, 6, 9, 3, 11"
                  :autosize="{ minRows: 3, maxRows: 5 }"
                />
                <template #help>
                  输入历史月度或年度收益率，用逗号分隔
                </template>
              </t-form-item>
  
              <t-form-item label="无风险利率（%）">
                <t-input-number
                  v-model="formData.riskFreeRate"
                  :min="0"
                  :max="20"
                  :step="0.1"
                  :decimal-places="2"
                  placeholder="国债利率等"
                />
                <template #help>
                  通常为国债或银行定期存款利率
                </template>
              </t-form-item>
  
              <t-divider>市场对比分析（可选）</t-divider>
  
              <t-form-item label="市场收益率（%，用逗号分隔）">
                <t-textarea
                  v-model="formData.marketReturnsInput"
                  placeholder="例如: 4, 7, 1, 10, 5, 8, 2, 9"
                  :autosize="{ minRows: 3, maxRows: 5 }"
                />
                <template #help>
                  用于计算Beta系数，与资产收益率对应
                </template>
              </t-form-item>
  
              <t-divider>价值序列分析（可选）</t-divider>
  
              <t-form-item label="历史价值序列（元，用逗号分隔）">
                <t-textarea
                  v-model="formData.valuesInput"
                  placeholder="例如: 10000, 10500, 10200, 11000, 10800"
                  :autosize="{ minRows: 3, maxRows: 5 }"
                />
                <template #help>
                  用于计算最大回撤，输入资产历史价值
                </template>
              </t-form-item>
  
              <t-form-item>
                <t-space direction="vertical" style="width: 100%">
                  <t-button
                    theme="primary"
                    block
                    size="large"
                    @click="calculate"
                  >
                    开始评估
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
  
        <!-- 右侧：评估结果 -->
        <t-col :xs="12" :lg="6">
          <t-card v-if="result" title="📊 风险评估报告" :bordered="true">
            <div class="result-section">
              <!-- 基础指标 -->
              <div class="risk-level" :class="getRiskLevelClass()">
                <div class="risk-badge">
                  {{ getRiskLevel() }}
                </div>
                <p class="risk-desc">{{ getRiskDescription() }}</p>
              </div>
  
              <t-divider />
  
              <h4 style="margin-bottom: 12px; color: #667eea;">📈 收益指标</h4>
              
              <div class="result-item">
                <span class="label">平均收益率</span>
                <span class="value">{{ result.avgReturn.toFixed(2) }}%</span>
              </div>
  
              <div class="result-item">
                <span class="label">累计收益率</span>
                <span class="value">{{ result.cumulativeReturn.toFixed(2) }}%</span>
              </div>
  
              <t-divider />
  
              <h4 style="margin-bottom: 12px; color: #e34d59;">⚠️ 风险指标</h4>
  
              <div class="result-item highlight">
                <span class="label">夏普比率</span>
                <span class="value">{{ result.sharpeRatio.toFixed(4) }}</span>
              </div>
  
              <div class="result-item">
                <span class="label">波动率（标准差）</span>
                <span class="value">{{ result.volatility.toFixed(2) }}%</span>
              </div>
  
              <div v-if="result.maxDrawdown !== null" class="result-item">
                <span class="label">最大回撤</span>
                <span class="value danger">{{ result.maxDrawdown.toFixed(2) }}%</span>
              </div>
  
              <div v-if="result.beta !== null" class="result-item">
                <span class="label">Beta系数</span>
                <span class="value">{{ result.beta.toFixed(4) }}</span>
              </div>
  
              <t-divider />
  
              <!-- 风险提示 -->
              <t-alert :theme="getAlertTheme()" style="margin-top: 12px">
                <template #message>
                  <strong>{{ getAlertTitle() }}</strong>
                </template>
                {{ getAlertMessage() }}
              </t-alert>
            </div>
            <!-- 添加 AI 分析按钮 -->
            <AIAnalysisPanel
              type="risk"
              :data="formData"
              :result="result"
            />
          </t-card>
  
          <t-card v-else title="💡 使用提示" :bordered="true">
            <t-space direction="vertical">
              <p><strong>基础评估：</strong></p>
              <p>1. 输入历史收益率数据（至少3个数据点）</p>
              <p>2. 设置无风险利率（如国债利率）</p>
              <p>3. 系统将计算夏普比率、波动率等指标</p>
              <t-divider />
              <p><strong>高级分析：</strong></p>
              <p>• 输入市场收益率计算Beta系数</p>
              <p>• 输入价值序列计算最大回撤</p>
              <t-divider />
              <p><strong>指标说明：</strong></p>
              <p>• 夏普比率 &gt; 1.5：低风险</p>
              <p>• 夏普比率 0.8-1.5：中等风险</p>
              <p>• 夏普比率 &lt; 0.8：高风险</p>
            </t-space>
          </t-card>
        </t-col>
      </t-row>
  
      <!-- 图表展示 -->
      <t-row v-if="result" :gutter="24" style="margin-top: 24px">
        <t-col :span="12">
          <t-card title="📊 收益率分布" :bordered="true">
            <div ref="chartRef" style="width: 100%; height: 400px"></div>
          </t-card>
        </t-col>
  
        <t-col :span="12" v-if="result.maxDrawdown !== null">
          <t-card title="📉 回撤分析" :bordered="true">
            <div ref="drawdownChartRef" style="width: 100%; height: 400px"></div>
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
    returnsInput: '5, 8, -2, 12, 6, 9, 3, 11, 7, 4, -1, 10',
    riskFreeRate: 3,
    marketReturnsInput: '',
    valuesInput: ''
  });
  
  const result = ref(null);
  const chartRef = ref(null);
  const drawdownChartRef = ref(null);
  let chartInstance = null;
  let drawdownChartInstance = null;
  
  const calculate = () => {
    try {
      // 解析收益率数据
      const returns = formData.returnsInput
        .split(',')
        .map(r => parseFloat(r.trim()))
        .filter(r => !isNaN(r));
  
      if (returns.length < 3) {
        MessagePlugin.warning('请至少输入3个收益率数据');
        return;
      }
  
      // 计算基础指标
      const avgReturn = returns.reduce((a, b) => a + b) / returns.length;
      const cumulativeReturn = returns.reduce((acc, r) => acc * (1 + r / 100), 1) - 1;
      const sharpeRatio = FinancialCalculator.sharpeRatio(
        returns.map(r => r / 100),
        formData.riskFreeRate / 100
      );
      const volatility = FinancialCalculator.volatility(returns.map(r => r / 100)) * 100;
  
      const calculatedResult = {
        avgReturn,
        cumulativeReturn: cumulativeReturn * 100,
        sharpeRatio,
        volatility,
        returns,
        maxDrawdown: null,
        beta: null
      };
  
      // 计算最大回撤
      if (formData.valuesInput.trim()) {
        const values = formData.valuesInput
          .split(',')
          .map(v => parseFloat(v.trim()))
          .filter(v => !isNaN(v));
  
        if (values.length >= 2) {
          calculatedResult.maxDrawdown = FinancialCalculator.maxDrawdown(values);
          calculatedResult.values = values;
        }
      }
  
      // 计算Beta系数
      if (formData.marketReturnsInput.trim()) {
        const marketReturns = formData.marketReturnsInput
          .split(',')
          .map(r => parseFloat(r.trim()))
          .filter(r => !isNaN(r));
  
        if (marketReturns.length >= returns.length) {
          calculatedResult.beta = FinancialCalculator.beta(
            returns.map(r => r / 100),
            marketReturns.slice(0, returns.length).map(r => r / 100)
          );
        }
      }
  
      result.value = calculatedResult;
      MessagePlugin.success('风险评估完成！');
  
      nextTick(() => {
        renderCharts();
      });
    } catch (error) {
      MessagePlugin.error('计算失败，请检查输入数据');
      console.error(error);
    }
  };
  
  const reset = () => {
    formData.returnsInput = '5, 8, -2, 12, 6, 9, 3, 11, 7, 4, -1, 10';
    formData.riskFreeRate = 3;
    formData.marketReturnsInput = '';
    formData.valuesInput = '';
    result.value = null;
  };
  
  const getRiskLevel = () => {
    if (!result.value) return '';
    const { sharpeRatio } = result.value;
    if (sharpeRatio > 1.5) return '低风险';
    if (sharpeRatio > 0.8) return '中等风险';
    return '高风险';
  };

  // 接上面的 getRiskLevelClass 函数
const getRiskLevelClass = () => {
  if (!result.value) return '';
  const { sharpeRatio } = result.value;
  if (sharpeRatio > 1.5) return 'low-risk';
  if (sharpeRatio > 0.8) return 'medium-risk';
  return 'high-risk';
};

const getRiskDescription = () => {
  if (!result.value) return '';
  const { sharpeRatio, volatility } = result.value;
  
  if (sharpeRatio > 1.5) {
    return '该投资组合风险收益比优秀，适合稳健型投资者';
  } else if (sharpeRatio > 0.8) {
    return '该投资组合风险收益比适中，适合平衡型投资者';
  } else {
    return '该投资组合风险较高，仅适合激进型投资者';
  }
};

const getAlertTheme = () => {
  if (!result.value) return 'info';
  const { sharpeRatio } = result.value;
  if (sharpeRatio > 1.5) return 'success';
  if (sharpeRatio > 0.8) return 'warning';
  return 'error';
};

const getAlertTitle = () => {
  if (!result.value) return '';
  const { sharpeRatio } = result.value;
  if (sharpeRatio > 1.5) return '✅ 风险可控';
  if (sharpeRatio > 0.8) return '⚠️ 需要关注';
  return '❌ 风险较高';
};

const getAlertMessage = () => {
  if (!result.value) return '';
  const { sharpeRatio, volatility, maxDrawdown } = result.value;
  
  let message = `夏普比率为 ${sharpeRatio.toFixed(2)}，`;
  
  if (sharpeRatio > 1.5) {
    message += '说明在承担相同风险的情况下，该投资能获得较高的超额收益。';
  } else if (sharpeRatio > 0.8) {
    message += '风险收益比处于合理水平，但仍需密切关注市场变化。';
  } else {
    message += '风险收益比偏低，建议重新评估投资策略或降低风险敞口。';
  }

  if (volatility > 20) {
    message += ` 波动率为 ${volatility.toFixed(2)}%，波动较大。`;
  }

  if (maxDrawdown !== null && maxDrawdown > 20) {
    message += ` 最大回撤达到 ${maxDrawdown.toFixed(2)}%，需要做好心理准备。`;
  }

  return message;
};

const renderCharts = () => {
  renderReturnDistribution();
  if (result.value.values) {
    renderDrawdownChart();
  }
};

const renderReturnDistribution = () => {
  if (!chartRef.value || !result.value) return;

  if (!chartInstance) {
    chartInstance = echarts.init(chartRef.value);
  }

  const returns = result.value.returns;
  
  // 计算收益率区间分布
  const bins = [-Infinity, -10, -5, 0, 5, 10, 15, Infinity];
  const labels = ['<-10%', '-10%~-5%', '-5%~0%', '0%~5%', '5%~10%', '10%~15%', '>15%'];
  const distribution = new Array(labels.length).fill(0);

  returns.forEach(r => {
    for (let i = 0; i < bins.length - 1; i++) {
      if (r > bins[i] && r <= bins[i + 1]) {
        distribution[i]++;
        break;
      }
    }
  });

  const option = {
    title: {
      text: '收益率频数分布',
      left: 'center'
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      },
      formatter: function(params) {
        return `${params[0].name}<br/>出现次数: ${params[0].value}`;
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '10%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: labels,
      axisLabel: {
        rotate: 45
      }
    },
    yAxis: {
      type: 'value',
      name: '次数'
    },
    series: [
      {
        type: 'bar',
        data: distribution,
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#667eea' },
            { offset: 1, color: '#764ba2' }
          ])
        },
        label: {
          show: true,
          position: 'top'
        }
      }
    ]
  };

  chartInstance.setOption(option);
};

const renderDrawdownChart = () => {
  if (!drawdownChartRef.value || !result.value.values) return;

  if (!drawdownChartInstance) {
    drawdownChartInstance = echarts.init(drawdownChartRef.value);
  }

  const values = result.value.values;
  const drawdowns = [];
  let peak = values[0];

  values.forEach((value, index) => {
    if (value > peak) peak = value;
    const dd = ((peak - value) / peak) * 100;
    drawdowns.push(dd);
  });

  const option = {
    title: {
      text: '回撤曲线',
      left: 'center'
    },
    tooltip: {
      trigger: 'axis',
      formatter: function(params) {
        return `期数 ${params[0].dataIndex + 1}<br/>回撤: ${params[0].value.toFixed(2)}%`;
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '10%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: values.map((_, i) => i + 1),
      name: '期数'
    },
    yAxis: {
      type: 'value',
      name: '回撤 (%)',
      inverse: true,
      axisLabel: {
        formatter: '{value}%'
      }
    },
    series: [
      {
        type: 'line',
        data: drawdowns,
        itemStyle: {
          color: '#e34d59'
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(227, 77, 89, 0.3)' },
            { offset: 1, color: 'rgba(227, 77, 89, 0.05)' }
          ])
        },
        smooth: true,
        markLine: {
          data: [
            {
              type: 'max',
              name: '最大回撤',
              label: {
                formatter: '最大回撤: {c}%'
              }
            }
          ],
          lineStyle: {
            color: '#e34d59',
            type: 'dashed'
          }
        }
      }
    ]
  };

  drawdownChartInstance.setOption(option);
};

onMounted(() => {
  window.addEventListener('resize', () => {
    chartInstance?.resize();
    drawdownChartInstance?.resize();
  });
});
</script>

<style scoped lang="less">
.risk-assessment {
  .result-section {
    h4 {
      font-weight: 600;
    }

    .risk-level {
      padding: 20px;
      border-radius: 12px;
      text-align: center;
      margin-bottom: 16px;

      &.low-risk {
        background: linear-gradient(135deg, #52c41a15 0%, #52c41a25 100%);

        .risk-badge {
          color: #52c41a;
          border-color: #52c41a;
        }
      }

      &.medium-risk {
        background: linear-gradient(135deg, #faad1415 0%, #faad1425 100%);

        .risk-badge {
          color: #faad14;
          border-color: #faad14;
        }
      }

      &.high-risk {
        background: linear-gradient(135deg, #e34d5915 0%, #e34d5925 100%);

        .risk-badge {
          color: #e34d59;
          border-color: #e34d59;
        }
      }

      .risk-badge {
        display: inline-block;
        font-size: 28px;
        font-weight: 700;
        padding: 8px 24px;
        border: 3px solid;
        border-radius: 8px;
        margin-bottom: 12px;
      }

      .risk-desc {
        font-size: 14px;
        color: #666;
        margin: 0;
      }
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
          font-size: 24px;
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