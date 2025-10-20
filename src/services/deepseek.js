import axios from 'axios';

/**
 * DeepSeek API 服务类
 */
class DeepSeekService {
  constructor() {
    this.apiKey = import.meta.env.VITE_DEEPSEEK_API_KEY;
    this.baseURL = import.meta.env.VITE_DEEPSEEK_BASE_URL || 'https://api.deepseek.com';

    // 创建 axios 实例
    this.client = axios.create({
      baseURL: this.baseURL,
      timeout: 60000,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`
      }
    });

    // 请求拦截器
    this.client.interceptors.request.use(
      (config) => {
        console.log('DeepSeek API Request:', config.url);
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // 响应拦截器
    this.client.interceptors.response.use(
      (response) => {
        return response;
      },
      (error) => {
        console.error('DeepSeek API Error:', error.response?.data || error.message);
        return Promise.reject(error);
      }
    );
  }

  /**
   * 检查 API 配置是否有效
   */
  isConfigured() {
    return !!this.apiKey && this.apiKey !== 'your_deepseek_api_key_here';
  }

  /**
   * 通用聊天接口
   */
  async chat(messages, options = {}) {
    if (!this.isConfigured()) {
      throw new Error('DeepSeek API key 未配置，请在 .env 文件中设置 VITE_DEEPSEEK_API_KEY');
    }

    try {
      const response = await this.client.post('/v1/chat/completions', {
        model: options.model || 'deepseek-chat',
        messages: messages,
        temperature: options.temperature || 0.7,
        max_tokens: options.maxTokens || 2000,
        stream: false
      });

      return response.data.choices[0].message.content;
    } catch (error) {
      if (error.response?.status === 401) {
        throw new Error('API Key 无效，请检查配置');
      } else if (error.response?.status === 429) {
        throw new Error('API 调用频率超限，请稍后重试');
      } else if (error.code === 'ECONNABORTED') {
        throw new Error('请求超时，请检查网络连接');
      }
      throw new Error(error.message || '分析失败，请重试');
    }
  }

  /**
   * 分析贷款计算结果
   */
  async analyzeLoan(loanData, calculationResult) {
    const loanPrompt = `作为一位专业的金融顾问，请分析以下贷款方案：

**贷款信息：**
- 贷款金额：¥${loanData.principal.toLocaleString()}
- 年利率：${loanData.rate}%
- 贷款期限：${loanData.years}年
- 还款方式：${loanData.type === 'equal-payment' ? '等额本息' : '等额本金'}

**计算结果：**
- 月供金额：¥${calculationResult.monthlyPayment.toLocaleString()}
- 支付总额：¥${calculationResult.totalPayment.toLocaleString()}
- 支付利息：¥${calculationResult.totalInterest.toLocaleString()}
${calculationResult.firstMonthPayment ? `- 首月月供：¥${calculationResult.firstMonthPayment.toLocaleString()}` : ''}
${calculationResult.lastMonthPayment ? `- 末月月供：¥${calculationResult.lastMonthPayment.toLocaleString()}` : ''}

请提供：
1. 还款压力评估（月供占收入比例建议不超过30-40%）
2. 利息负担分析
3. 等额本息 vs 等额本金的优劣对比（针对当前情况）
4. 提前还款建议
5. 风险提示和注意事项

请用简洁专业的语言，分点说明，便于理解。`;

    // --- 错误修正 ---
    const messages = [
      {
        role: 'system',
        content: '你是一位专业的金融顾问，擅长贷款规划和债务管理。请用简洁、专业且易懂的语言提供建议，并使用Markdown格式输出（使用标题、列表、加粗、必要时的代码块）。'
      },
      {
        role: 'user',
        content: loanPrompt
      }
    ];

    return await this.chat(messages);
  }

  /**
   * 分析复利投资结果
   */
  async analyzeCompoundInterest(investmentData, calculationResult) {
    const compoundPrompt = `作为一位资深投资顾问，请分析以下复利投资方案：

**投资信息：**
- 初始投资：¥${investmentData.principal.toLocaleString()}
- 年化收益率：${investmentData.rate}%
- 投资年限：${investmentData.years}年
- 复利频率：${this.getFrequencyText(investmentData.frequency)}
${investmentData.monthlyAdd > 0 ? `- 每月追加：¥${investmentData.monthlyAdd.toLocaleString()}` : ''}

**预测结果：**
- 最终金额：¥${calculationResult.finalAmount.toLocaleString()}
- 总投入：¥${calculationResult.totalInvested.toLocaleString()}
- 投资收益：¥${calculationResult.profit.toLocaleString()}
- 收益率：${calculationResult.returnRate.toFixed(2)}%
- 实际年化：${calculationResult.effectiveRate.toFixed(2)}%

请提供：
1. 投资回报评估（是否达到预期目标）
2. 复利效果分析（时间价值的体现）
3. ${investmentData.monthlyAdd > 0 ? '定投策略优势' : '一次性投资的考量'}
4. 风险提示（收益率假设的合理性）
5. 投资建议和优化方向

请用数据支撑观点，语言通俗易懂。`;

    // --- 错误修正 ---
    const messages = [
      {
        role: 'system',
        content: '你是一位资深投资顾问，精通复利投资和财富积累策略。请提供专业且实用的投资建议，并使用Markdown格式输出（使用标题、列表、加粗、必要时的代码块）。'
      },
      {
        role: 'user',
        content: compoundPrompt
      }
    ];

    return await this.chat(messages);
  }

  /**
   * 分析投资回报率
   */
  async analyzeROI(investmentData, calculationResult) {
    const roiPrompt = `作为投资分析专家，请评估以下投资表现：

**投资数据：**
- 投资成本：¥${investmentData.cost.toLocaleString()}
- 投资收益：¥${investmentData.gain.toLocaleString()}
- 投资时长：${investmentData.years}年

**计算结果：**
${calculationResult.roi !== null ? `- 投资回报率(ROI)：${calculationResult.roi.toFixed(2)}%
- 净利润：¥${calculationResult.netProfit.toLocaleString()}
- 年化收益率(CAGR)：${calculationResult.cagr.toFixed(2)}%` : ''}

${calculationResult.fixedInvestment ? `
**定投预测：**
- 每月定投：¥${investmentData.monthlyInvestment.toLocaleString()}
- 预期年化：${investmentData.expectedReturn}%
- 定投年限：${investmentData.investmentYears}年
- 预计最终：¥${calculationResult.fixedInvestment.finalValue.toLocaleString()}
- 累计投入：¥${calculationResult.fixedInvestment.totalInvested.toLocaleString()}
- 投资收益：¥${calculationResult.fixedInvestment.totalReturn.toLocaleString()}` : ''}

请提供：
1. 投资表现评价（与市场平均水平对比）
2. ROI 和 CAGR 的解读
3. 投资效率分析
4. ${calculationResult.fixedInvestment ? '定投策略评估和优化建议' : '投资决策建议'}
5. 改进建议和风险提示

请结合实际市场情况，给出可操作的建议。`;

    // --- 错误修正 ---
    const messages = [
      {
        role: 'system',
        content: '你是一位专业的投资分析师，善于评估投资表现和提供优化建议。请使用Markdown格式输出（使用标题、列表、加粗、必要时的代码块）。'
      },
      {
        role: 'user',
        content: roiPrompt
      }
    ];

    return await this.chat(messages);
  }

  /**
   * 分析风险评估结果
   */
  async analyzeRisk(riskData, calculationResult) {
    const riskPrompt = `作为风险管理专家，请全面评估以下投资组合的风险：

**风险指标：**
- 平均收益率：${calculationResult.avgReturn.toFixed(2)}%
- 累计收益率：${calculationResult.cumulativeReturn.toFixed(2)}%
- 夏普比率：${calculationResult.sharpeRatio.toFixed(4)}
- 波动率：${calculationResult.volatility.toFixed(2)}%
- 无风险利率：${riskData.riskFreeRate}%
${calculationResult.maxDrawdown !== null ? `- 最大回撤：${calculationResult.maxDrawdown.toFixed(2)}%` : ''}
${calculationResult.beta !== null ? `- Beta系数：${calculationResult.beta.toFixed(4)}` : ''}

**历史收益率序列：**
${calculationResult.returns.map((r, i) => `期${i + 1}: ${r.toFixed(2)}%`).join(', ')}

请提供：
1. 综合风险等级评估（基于夏普比率、波动率等指标）
2. 收益稳定性分析
3. ${calculationResult.maxDrawdown !== null ? '回撤风险警示和应对策略' : '风险控制建议'}
4. ${calculationResult.beta !== null ? 'Beta系数解读（系统性风险）' : '市场相关性分析'}
5. 投资者适配性建议（适合哪类投资者）
6. 风险控制建议和资产配置优化方向

请用专业术语解释清楚，同时确保普通投资者能够理解。`;

    // --- 错误修正 ---
    const messages = [
      {
        role: 'system',
        content: '你是一位经验丰富的风险管理专家，精通投资组合风险评估和资产配置。请使用Markdown格式输出（使用标题、列表、加粗、必要时的代码块）。'
      },
      {
        role: 'user',
        content: riskPrompt
      }
    ];

    return await this.chat(messages);
  }

  /**
   * 分析 NPV/IRR 结果
   */
  async analyzeNPV(projectData, calculationResult) {
    const allCashFlows = [projectData.initialInvestment, ...projectData.cashFlows];

    const npvPrompt = `作为项目投资评估专家，请分析以下投资项目：

**项目信息：**
- 折现率：${projectData.discountRate}%
- 初始投资：¥${Math.abs(projectData.initialInvestment).toLocaleString()}
- 项目周期：${projectData.cashFlows.length}年

**现金流序列：**
${allCashFlows.map((cf, i) => `第${i}年: ¥${cf.toLocaleString()}`).join('\n')}

**评估结果：**
- 净现值(NPV)：¥${calculationResult.npv.toLocaleString()}
- 内部收益率(IRR)：${(calculationResult.irr * 100).toFixed(2)}%
- 获利指数(PI)：${calculationResult.profitabilityIndex.toFixed(4)}
- 回收期：${calculationResult.paybackPeriod}年
- 总现金流入：¥${calculationResult.totalInflow.toLocaleString()}

请提供：
1. 项目可行性判断（NPV和IRR双重验证）
2. 投资回报速度分析（基于回收期）
3. 获利指数解读（每单位投资的价值创造）
4. 现金流结构评估（是否合理）
5. 风险因素识别（敏感性分析建议）
6. 投资决策建议（接受/拒绝/谨慎考虑）

请结合财务理论，给出专业且易于理解的分析报告。`;

    // --- 错误修正 ---
    const messages = [
      {
        role: 'system',
        content: '你是一位专业的项目投资评估专家，精通NPV、IRR等财务分析方法。请使用Markdown格式输出（使用标题、列表、加粗、必要时的代码块）。'
      },
      {
        role: 'user',
        content: npvPrompt
      }
    ];

    return await this.chat(messages);
  }
  
  /**
   * 通用金融分析（用于自定义场景）
   */
  async analyzeCustom(userQuery, contextData) {
    const customPrompt = `${userQuery}

  ${contextData ? `\n**相关数据：**\n${JSON.stringify(contextData, null, 2)}` : ''}

  请提供专业的金融分析和建议。`;

    // --- 错误修正 ---
    const messages = [
      {
        role: 'system',
        content: '你是一位全能的金融分析师，能够处理各种金融问题并提供专业建议。请使用Markdown格式输出（使用标题、列表、加粗、必要时的代码块）。'
      },
      {
        role: 'user',
        content: customPrompt
      }
    ];

    return await this.chat(messages);
  }

  /**
   * 获取复利频率的文本描述
   */
  getFrequencyText(frequency) {
    const frequencyMap = {
      1: '年复利',
      2: '半年复利',
      4: '季度复利',
      12: '月复利',
      365: '日复利'
    };
    return frequencyMap[frequency] || `每年${frequency}次复利`;
  }
}

// 导出单例
export default new DeepSeekService();