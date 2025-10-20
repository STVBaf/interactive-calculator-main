<template>
    <div class="npv-calculator">
      <t-row :gutter="24">
        <!-- 左侧：输入表单 -->
        <t-col :xs="12" :lg="6">
          <t-card title="📝 现金流信息" :bordered="true">
            <t-form :data="formData" label-align="top">
              <t-form-item label="折现率（%）">
                <t-input-number
                  v-model="formData.discountRate"
                  :min="0"
                  :max="50"
                  :step="0.5"
                  :decimal-places="2"
                  placeholder="请输入折现率"
                />
                <template #help>
                  也称为必要报酬率或资本成本
                </template>
              </t-form-item>
  
              <t-form-item label="初始投资（元，为负数）">
                <t-input-number
                  v-model="formData.initialInvestment"
                  :max="0"
                  :step="10000"
                  placeholder="例如: -1000000"
                />
                <template #help>
                  初期投入的资金，输入负数
                </template>
              </t-form-item>
  
              <t-divider>未来现金流</t-divider>
  
              <div class="cash-flow-list">
                <t-form-item
                  v-for="(flow, index) in formData.cashFlows"
                  :key="index"
                  :label="`第 ${index + 1} 年现金流（元）`"
                >
                  <t-space>
                    <t-input-number
                      v-model="formData.cashFlows[index]"
                      :step="10000"
                      placeholder="请输入现金流"
                      style="width: 200px"
                    />
                    <t-button
                      v-if="formData.cashFlows.length > 1"
                      theme="danger"
                      variant="text"
                      @click="removeCashFlow(index)"
                    >
                      删除
                    </t-button>
                  </t-space>
                </t-form-item>
              </div>
  
              <t-button
                theme="primary"
                variant="outline"
                block
                @click="addCashFlow"
                style="margin-bottom: 16px"
              >
                + 添加年份
              </t-button>
  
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
          <t-card v-if="result" title="📊 评估结果" :bordered="true">
            <div class="result-section">
              <!-- NPV -->
              <div class="result-item highlight">
                <span class="label">净现值 (NPV)</span>
                <span class="value" :class="result.npv >= 0 ? 'profit' : 'loss'">
                  ¥{{ formatNumber(result.npv) }}
                </span>
              </div>
  
              <t-alert
                :theme="result.npv >= 0 ? 'success' : 'error'"
                style="margin-bottom: 16px"
              >
                <template #message>
                  <strong>{{ result.npv >= 0 ? '✅ 建议投资' : '❌ 不建议投资' }}</strong>
                </template>
                {{ getNPVComment() }}
              </t-alert>
  
              <t-divider />
  
              <!-- IRR -->
              <div class="result-item highlight">
                <span class="label">内部收益率 (IRR)</span>
                <span class="value" :class="result.irr >= formData.discountRate ? 'profit' : 'loss'">
                  {{ (result.irr * 100).toFixed(2) }}%
                </span>
              </div>
              <!-- 接上面的 IRR 部分 -->
            <t-alert
              :theme="result.irr >= formData.discountRate / 100 ? 'success' : 'warning'"
              style="margin-bottom: 16px"
            >
              <template #message>
                <strong>IRR vs 折现率</strong>
              </template>
              {{ getIRRComment() }}
            </t-alert>

            <t-divider />

            <!-- 其他指标 -->
            <h4 style="margin-bottom: 12px; color: #667eea;">📈 详细指标</h4>

            <div class="result-item">
              <span class="label">总现金流入</span>
              <span class="value profit">¥{{ formatNumber(result.totalInflow) }}</span>
            </div>

            <div class="result-item">
              <span class="label">初始投资</span>
              <span class="value">¥{{ formatNumber(Math.abs(formData.initialInvestment)) }}</span>
            </div>

            <div class="result-item">
              <span class="label">回收期</span>
              <span class="value">{{ result.paybackPeriod }} 年</span>
            </div>

            <div class="result-item">
              <span class="label">获利指数 (PI)</span>
              <span class="value">{{ result.profitabilityIndex.toFixed(4) }}</span>
            </div>

            <t-divider />

            <!-- 现金流明细 -->
            <t-collapse default-value="detail">
              <t-collapse-panel value="detail" header="💰 现金流明细">
                <t-table
                  :data="result.cashFlowDetails"
                  :columns="detailColumns"
                  size="small"
                  bordered
                  stripe
                >
                  <template #year="{ row }">
                    第 {{ row.year }} 年
                  </template>
                  <template #cashFlow="{ row }">
                    ¥{{ formatNumber(row.cashFlow) }}
                  </template>
                  <template #presentValue="{ row }">
                    ¥{{ formatNumber(row.presentValue) }}
                  </template>
                  <template #cumulative="{ row }">
                    ¥{{ formatNumber(row.cumulative) }}
                  </template>
                </t-table>
              </t-collapse-panel>
            </t-collapse>
          </div>
          <AIAnalysisPanel
            type="npv"
            :data="formData"
            :result="result"
          />
        </t-card>

        <t-card v-else title="💡 使用提示" :bordered="true">
          <t-space direction="vertical">
            <p><strong>什么是NPV？</strong></p>
            <p>净现值(Net Present Value)是未来现金流的现值总和减去初始投资。</p>
            <p>• NPV &gt; 0：项目可行，创造价值</p>
            <p>• NPV = 0：项目刚好达到预期收益</p>
            <p>• NPV &lt; 0：项目不可行，会损失价值</p>
            <t-divider />
            <p><strong>什么是IRR？</strong></p>
            <p>内部收益率(Internal Rate of Return)是使NPV等于0的折现率。</p>
            <p>• IRR &gt; 折现率：项目可行</p>
            <p>• IRR &lt; 折现率：项目不可行</p>
            <t-divider />
            <p><strong>使用步骤：</strong></p>
            <p>1. 输入折现率（如企业资本成本）</p>
            <p>2. 输入初始投资（负数）</p>
            <p>3. 添加未来各年现金流</p>
            <p>4. 点击计算查看评估结果</p>
          </t-space>
        </t-card>
      </t-col>
    </t-row>

    <!-- 图表展示 -->
    <t-row v-if="result" :gutter="24" style="margin-top: 24px">
      <t-col :span="12">
        <t-card title="📊 现金流分析" :bordered="true">
          <div ref="chartRef" style="width: 100%; height: 400px"></div>
        </t-card>
      </t-col>

      <t-col :span="12">
        <t-card title="📈 累计现金流" :bordered="true">
          <div ref="cumulativeChartRef" style="width: 100%; height: 400px"></div>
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
  discountRate: 10,
  initialInvestment: -1000000,
  cashFlows: [300000, 400000, 400000, 300000, 200000]
});

const result = ref(null);
const chartRef = ref(null);
const cumulativeChartRef = ref(null);
let chartInstance = null;
let cumulativeChartInstance = null;

const detailColumns = [
  { colKey: 'year', title: '年份', width: 100 },
  { colKey: 'cashFlow', title: '现金流', width: 150 },
  { colKey: 'presentValue', title: '现值', width: 150 },
  { colKey: 'cumulative', title: '累计现值', width: 150 }
];

const addCashFlow = () => {
  formData.cashFlows.push(0);
};

const removeCashFlow = (index) => {
  formData.cashFlows.splice(index, 1);
};

const calculate = () => {
  try {
    const allCashFlows = [formData.initialInvestment, ...formData.cashFlows];
    const rate = formData.discountRate / 100;

    // 计算 NPV
    const npv = FinancialCalculator.npv(rate, allCashFlows);

    // 计算 IRR
    const irr = FinancialCalculator.irr(allCashFlows);

    // 计算总现金流入
    const totalInflow = formData.cashFlows.reduce((sum, cf) => sum + cf, 0);

    // 计算回收期
    let paybackPeriod = 0;
    let cumulativeCF = formData.initialInvestment;
    for (let i = 0; i < formData.cashFlows.length; i++) {
      cumulativeCF += formData.cashFlows[i];
      if (cumulativeCF >= 0) {
        paybackPeriod = i + 1;
        break;
      }
    }
    if (paybackPeriod === 0) {
      paybackPeriod = formData.cashFlows.length;
    }

    // 计算获利指数 (Profitability Index)
    const pvOfFutureCF = formData.cashFlows.reduce((sum, cf, i) => {
      return sum + cf / Math.pow(1 + rate, i + 1);
    }, 0);
    const profitabilityIndex = pvOfFutureCF / Math.abs(formData.initialInvestment);

    // 现金流明细
    const cashFlowDetails = [];
    let cumulativePV = 0;

    allCashFlows.forEach((cf, index) => {
      const pv = cf / Math.pow(1 + rate, index);
      cumulativePV += pv;

      cashFlowDetails.push({
        year: index,
        cashFlow: cf,
        presentValue: pv,
        cumulative: cumulativePV
      });
    });

    result.value = {
      npv,
      irr,
      totalInflow,
      paybackPeriod,
      profitabilityIndex,
      cashFlowDetails
    };

    MessagePlugin.success('计算完成！');
    nextTick(() => {
      renderCharts();
    });
  } catch (error) {
    MessagePlugin.error('计算失败，请检查输入数据');
    console.error(error);
  }
};

const reset = () => {
  formData.discountRate = 10;
  formData.initialInvestment = -1000000;
  formData.cashFlows = [300000, 400000, 400000, 300000, 200000];
  result.value = null;
};

const formatNumber = (num) => {
  return num.toLocaleString('zh-CN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
};

const getNPVComment = () => {
  if (!result.value) return '';
  const { npv } = result.value;

  if (npv > 500000) {
    return `NPV为 ¥${formatNumber(npv)}，远大于0，该项目预期能创造显著的价值，强烈建议投资。`;
  } else if (npv > 100000) {
    return `NPV为 ¥${formatNumber(npv)}，大于0，该项目可行，建议投资。`;
  } else if (npv > 0) {
    return `NPV为 ¥${formatNumber(npv)}，略大于0，项目刚好可行，需谨慎评估。`;
  } else if (npv > -100000) {
    return `NPV为 ¥${formatNumber(npv)}，略小于0，项目不太可行，不建议投资。`;
  } else {
    return `NPV为 ¥${formatNumber(npv)}，远小于0，项目将造成较大损失，强烈不建议投资。`;
  }
};

const getIRRComment = () => {
  if (!result.value) return '';
  const { irr } = result.value;
  const discountRate = formData.discountRate / 100;

  const diff = (irr - discountRate) * 100;

  if (irr >= discountRate) {
    return `IRR (${(irr * 100).toFixed(2)}%) 高于折现率 (${formData.discountRate}%)，高出 ${diff.toFixed(2)}个百分点，项目回报超过预期，建议投资。`;
  } else {
    return `IRR (${(irr * 100).toFixed(2)}%) 低于折现率 (${formData.discountRate}%)，低了 ${Math.abs(diff).toFixed(2)}个百分点，项目回报不达预期，不建议投资。`;
  }
};

const renderCharts = () => {
  renderCashFlowChart();
  renderCumulativeChart();
};

const renderCashFlowChart = () => {
  if (!chartRef.value || !result.value) return;

  if (!chartInstance) {
    chartInstance = echarts.init(chartRef.value);
  }

  const cashFlowData = result.value.cashFlowDetails.map(item => ({
    year: item.year,
    cashFlow: item.cashFlow,
    presentValue: item.presentValue
  }));

  const option = {
    title: {
      text: '现金流与现值对比',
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
      data: ['现金流', '现值'],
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
      data: cashFlowData.map(item => item.year),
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
        name: '现金流',
        type: 'bar',
        data: cashFlowData.map(item => item.cashFlow),
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#667eea' },
            { offset: 1, color: '#764ba2' }
          ])
        }
      },
      {
        name: '现值',
        type: 'line',
        data: cashFlowData.map(item => item.presentValue),
        itemStyle: {
          color: '#f093fb'
        },
        smooth: true
      }
    ]
  };

  chartInstance.setOption(option);
};

const renderCumulativeChart = () => {
  if (!cumulativeChartRef.value || !result.value) return;

  if (!cumulativeChartInstance) {
    cumulativeChartInstance = echarts.init(cumulativeChartRef.value);
  }

  const cumulativeData = result.value.cashFlowDetails.map(item => ({
    year: item.year,
    cumulative: item.cumulative
  }));

  const option = {
    title: {
      text: '累计现值趋势',
      left: 'center'
    },
    tooltip: {
      trigger: 'axis',
      formatter: function(params) {
        return `第 ${params[0].name} 年<br/>累计现值: ¥${formatNumber(params[0].value)}`;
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
      data: cumulativeData.map(item => item.year),
      name: '年份'
    },
    yAxis: {
      type: 'value',
      name: '累计现值',
      axisLabel: {
        formatter: (value) => `¥${(value / 10000).toFixed(0)}万`
      }
    },
    series: [
      {
        type: 'line',
        data: cumulativeData.map(item => item.cumulative),
        itemStyle: {
          color: '#667eea'
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(102, 126, 234, 0.3)' },
            { offset: 1, color: 'rgba(102, 126, 234, 0.05)' }
          ])
        },
        smooth: true,
        markLine: {
          data: [
            {
              yAxis: 0,
              name: '盈亏平衡线',
              lineStyle: {
                color: '#e34d59',
                type: 'dashed'
              },
              label: {
                formatter: '盈亏平衡'
              }
            }
          ]
        }
      }
    ]
  };

  cumulativeChartInstance.setOption(option);
};

onMounted(() => {
  window.addEventListener('resize', () => {
    chartInstance?.resize();
    cumulativeChartInstance?.resize();
  });
});
</script>

<style scoped lang="less">
.npv-calculator {
  .cash-flow-list {
    max-height: 300px;
    overflow-y: auto;
    margin-bottom: 16px;
  }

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