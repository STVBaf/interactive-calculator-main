// utils/financial.js

/**
 * 金融计算工具类
 */
export class FinancialCalculator {
  
    /**
     * 复利计算
     * @param {number} principal - 本金
     * @param {number} rate - 年利率（小数形式，如 0.05 表示 5%）
     * @param {number} time - 时间（年）
     * @param {number} frequency - 复利频率（1=年，4=季度，12=月，365=日）
     * @returns {number} 最终金额
     */
    static compoundInterest(principal, rate, time, frequency = 1) {
      return principal * Math.pow(1 + rate / frequency, frequency * time);
    }
  
    /**
     * 等额本息月供计算
     * @param {number} principal - 贷款本金
     * @param {number} annualRate - 年利率（小数形式）
     * @param {number} months - 贷款月数
     * @returns {number} 月供金额
     */
    static equalPaymentMonthly(principal, annualRate, months) {
      const monthlyRate = annualRate / 12;
      if (monthlyRate === 0) return principal / months;
      
      return (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
             (Math.pow(1 + monthlyRate, months) - 1);
    }
  
    /**
     * 等额本金月供计算
     * @param {number} principal - 贷款本金
     * @param {number} annualRate - 年利率
     * @param {number} months - 贷款月数
     * @param {number} currentMonth - 当前月份
     * @returns {number} 当月月供
     */
    static equalPrincipalMonthly(principal, annualRate, months, currentMonth) {
      const monthlyRate = annualRate / 12;
      const monthlyPrincipal = principal / months;
      const remainingPrincipal = principal - monthlyPrincipal * (currentMonth - 1);
      const monthlyInterest = remainingPrincipal * monthlyRate;
      
      return monthlyPrincipal + monthlyInterest;
    }
  
    /**
     * 生成等额本息还款计划
     * @param {number} principal - 本金
     * @param {number} annualRate - 年利率
     * @param {number} months - 月数
     * @returns {Array} 还款计划
     */
    static generateEqualPaymentSchedule(principal, annualRate, months) {
      const monthlyPayment = this.equalPaymentMonthly(principal, annualRate, months);
      const monthlyRate = annualRate / 12;
      const schedule = [];
      let remainingPrincipal = principal;
  
      for (let i = 1; i <= months; i++) {
        const interest = remainingPrincipal * monthlyRate;
        const principalPayment = monthlyPayment - interest;
        remainingPrincipal -= principalPayment;
  
        schedule.push({
          month: i,
          payment: monthlyPayment,
          principal: principalPayment,
          interest: interest,
          remaining: Math.max(0, remainingPrincipal)
        });
      }
  
      return schedule;
    }
  
    /**
     * 生成等额本金还款计划
     * @param {number} principal - 本金
     * @param {number} annualRate - 年利率
     * @param {number} months - 月数
     * @returns {Array} 还款计划
     */
    static generateEqualPrincipalSchedule(principal, annualRate, months) {
      const monthlyRate = annualRate / 12;
      const monthlyPrincipal = principal / months;
      const schedule = [];
      let remainingPrincipal = principal;
  
      for (let i = 1; i <= months; i++) {
        const interest = remainingPrincipal * monthlyRate;
        const payment = monthlyPrincipal + interest;
        remainingPrincipal -= monthlyPrincipal;
  
        schedule.push({
          month: i,
          payment: payment,
          principal: monthlyPrincipal,
          interest: interest,
          remaining: Math.max(0, remainingPrincipal)
        });
      }
  
      return schedule;
    }
  
    /**
     * 净现值 NPV
     * @param {number} rate - 折现率
     * @param {Array<number>} cashFlows - 现金流数组
     * @returns {number} 净现值
     */
    static npv(rate, cashFlows) {
      return cashFlows.reduce((acc, cf, t) => {
        return acc + cf / Math.pow(1 + rate, t);
      }, 0);
    }
  
    /**
     * 内部收益率 IRR
     * @param {Array<number>} cashFlows - 现金流数组
     * @param {number} guess - 初始猜测值
     * @returns {number} 内部收益率
     */
    static irr(cashFlows, guess = 0.1) {
      const maxIterations = 100;
      const tolerance = 0.0001;
      
      for (let i = 0; i < maxIterations; i++) {
        const npvValue = this.npv(guess, cashFlows);
        const derivative = cashFlows.reduce((acc, cf, t) => {
          return acc - t * cf / Math.pow(1 + guess, t + 1);
        }, 0);
        
        if (Math.abs(derivative) < 1e-10) break;
        
        const newGuess = guess - npvValue / derivative;
        
        if (Math.abs(newGuess - guess) < tolerance) {
          return newGuess;
        }
        guess = newGuess;
      }
      return guess;
    }
  
    /**
     * 投资回报率 ROI
     * @param {number} gain - 收益
     * @param {number} cost - 成本
     * @returns {number} ROI 百分比
     */
    static roi(gain, cost) {
      return ((gain - cost) / cost) * 100;
    }
  
    /**
     * 年化收益率 CAGR
     * @param {number} beginValue - 初始值
     * @param {number} endValue - 最终值
     * @param {number} years - 年数
     * @returns {number} CAGR 百分比
     */
    static cagr(beginValue, endValue, years) {
      return (Math.pow(endValue / beginValue, 1 / years) - 1) * 100;
    }
  
    /**
     * 夏普比率
     * @param {Array<number>} returns - 收益率数组
     * @param {number} riskFreeRate - 无风险利率
     * @returns {number} 夏普比率
     */
    static sharpeRatio(returns, riskFreeRate = 0) {
      const avgReturn = returns.reduce((a, b) => a + b) / returns.length;
      const variance = returns.reduce((acc, r) => 
        acc + Math.pow(r - avgReturn, 2), 0) / returns.length;
      const stdDev = Math.sqrt(variance);
      
      if (stdDev === 0) return 0;
      return (avgReturn - riskFreeRate) / stdDev;
    }
  
    /**
     * 波动率（标准差）
     * @param {Array<number>} returns - 收益率数组
     * @returns {number} 波动率
     */
    static volatility(returns) {
      const mean = returns.reduce((a, b) => a + b) / returns.length;
      const variance = returns.reduce((acc, r) => 
        acc + Math.pow(r - mean, 2), 0) / returns.length;
      return Math.sqrt(variance);
    }
  
    /**
     * 最大回撤
     * @param {Array<number>} values - 价值序列
     * @returns {number} 最大回撤百分比
     */
    static maxDrawdown(values) {
      let maxDD = 0;
      let peak = values[0];
      
      for (let value of values) {
        if (value > peak) peak = value;
        const dd = (peak - value) / peak;
        if (dd > maxDD) maxDD = dd;
      }
      
      return maxDD * 100;
    }
  
    /**
     * 贝塔系数
     * @param {Array<number>} assetReturns - 资产收益率
     * @param {Array<number>} marketReturns - 市场收益率
     * @returns {number} Beta 值
     */
    static beta(assetReturns, marketReturns) {
      const n = Math.min(assetReturns.length, marketReturns.length);
      const assetMean = assetReturns.slice(0, n).reduce((a, b) => a + b) / n;
      const marketMean = marketReturns.slice(0, n).reduce((a, b) => a + b) / n;
      
      let covariance = 0;
      let marketVariance = 0;
      
      for (let i = 0; i < n; i++) {
        covariance += (assetReturns[i] - assetMean) * (marketReturns[i] - marketMean);
        marketVariance += Math.pow(marketReturns[i] - marketMean, 2);
      }
      
      covariance /= n;
      marketVariance /= n;
      
      return marketVariance === 0 ? 0 : covariance / marketVariance;
    }
  
    /**
     * 定投收益计算
     * @param {number} monthlyInvestment - 每月投资额
     * @param {number} annualReturn - 年化收益率
     * @param {number} years - 投资年限
     * @returns {Object} 投资结果
     */
    static fixedInvestment(monthlyInvestment, annualReturn, years) {
      const months = years * 12;
      const monthlyRate = annualReturn / 12;
      
      let totalInvested = 0;
      let finalValue = 0;
      
      for (let i = 0; i < months; i++) {
        totalInvested += monthlyInvestment;
        finalValue = (finalValue + monthlyInvestment) * (1 + monthlyRate);
      }
      
      return {
        totalInvested,
        finalValue,
        totalReturn: finalValue - totalInvested,
        returnRate: ((finalValue - totalInvested) / totalInvested) * 100
      };
    }
  }