// composables/useCalculator.js
import { ref, computed } from 'vue';
import { create, all } from 'mathjs';

const math = create(all);

// 注册角度转换函数供表达式使用
math.import({
  degToRad: (x) => x * Math.PI / 180,
  radToDeg: (x) => x * 180 / Math.PI,
}, { override: true });

export function useCalculator() {
  const expression = ref('');
  const result = ref('');
  const error = ref('');
  const history = ref([]);
  const memory = ref(0);
  const angleMode = ref('deg'); // 'deg' | 'rad'

  // 自动添加括号
  const smartBrackets = () => {
    const openCount = (expression.value.match(/\(/g) || []).length;
    const closeCount = (expression.value.match(/\)/g) || []).length;
    
    if (openCount > closeCount) {
      return ')';
    }
    return '(';
  };

  // 平衡括号：为 degToRad 和 radToDeg 添加对应的右括号
  const balanceParentheses = (expr) => {
    let result = expr;
    let openCount = 0;
    let i = 0;
    
    while (i < result.length) {
      if (result.substr(i, 9) === 'degToRad(') {
        // 找到 degToRad(，需要找到对应的右括号
        openCount = 1;
        let j = i + 9; // 跳过 'degToRad('
        
        while (j < result.length && openCount > 0) {
          if (result[j] === '(') openCount++;
          else if (result[j] === ')') openCount--;
          j++;
        }
        
        if (openCount === 0) {
          // 找到了匹配的右括号，在它后面添加一个右括号来闭合 degToRad
          result = result.slice(0, j) + ')' + result.slice(j);
          i = j + 1; // 跳过新添加的右括号
        } else {
          i++;
        }
      } else if (result.substr(i, 9) === 'radToDeg(') {
        // 同样的逻辑处理 radToDeg
        openCount = 1;
        let j = i + 9;
        
        while (j < result.length && openCount > 0) {
          if (result[j] === '(') openCount++;
          else if (result[j] === ')') openCount--;
          j++;
        }
        
        if (openCount === 0) {
          result = result.slice(0, j) + ')' + result.slice(j);
          i = j + 1;
        } else {
          i++;
        }
      } else {
        i++;
      }
    }
    
    return result;
  };

  // 追加到表达式
  const appendToExpression = (value) => {
    error.value = '';
    
    // 特殊处理括号
    if (value === '') {
      value = smartBrackets();
    }
    
    // 处理连续运算符
    const lastChar = expression.value.slice(-1);
    const operators = ['+', '-', '*', '/', '^', '%'];
    
    if (operators.includes(lastChar) && operators.includes(value)) {
      expression.value = expression.value.slice(0, -1) + value;
      return;
    }
    
    expression.value += value;
  };

  // 计算
  const calculate = () => {
    if (!expression.value.trim()) {
      return;
    }

    try {
      error.value = '';
      
      // 预处理表达式
      let processedExpr = preprocessExpression(expression.value);
      
      // 使用 math.js 计算
      const calcResult = math.evaluate(processedExpr);
      
      result.value = calcResult;
      
      // 添加到历史记录
      addToHistory({
        expression: expression.value,
        result: calcResult,
        timestamp: new Date().toISOString()
      });
      
      // 将结果设为新表达式
      expression.value = calcResult.toString();
      
    } catch (err) {
      error.value = '计算错误';
      console.error('Calculation error:', err);
    }
  };

  // 预处理表达式
  const preprocessExpression = (expr) => {
    let processed = expr;
    
    // 替换常数
    processed = processed.replace(/pi/g, 'pi');
    processed = processed.replace(/e(?!xp)/g, 'e');
    
    // 处理隐式乘法: 2π -> 2*π (在角度处理之前)
    processed = processed.replace(/(\d)(pi|e|sin|cos|tan|log|sqrt|abs)/g, '$1*$2');
    processed = processed.replace(/(\))([\d\(])/g, '$1*$2');
    processed = processed.replace(/([\d\)])\(/g, '$1*(');
    
    // 角度/弧度处理
    if (angleMode.value === 'deg') {
      // 先处理反三角函数输出转为角度
      processed = processed.replace(/asin\s*\(/g, 'radToDeg(asin(');
      processed = processed.replace(/acos\s*\(/g, 'radToDeg(acos(');
      processed = processed.replace(/atan\s*\(/g, 'radToDeg(atan(');
      
      // 再处理三角函数输入按角度转弧度
      // 使用更简单的方法，避免负向后查找
      processed = processed.replace(/\bsin\s*\(/g, 'sin(degToRad(');
      processed = processed.replace(/\bcos\s*\(/g, 'cos(degToRad(');
      processed = processed.replace(/\btan\s*\(/g, 'tan(degToRad(');
      
      // 修复括号匹配问题：为每个 degToRad 添加对应的右括号
      // 这需要在表达式计算前进行括号平衡处理
      processed = balanceParentheses(processed);
    }
    
    // 处理阶乘
    processed = processed.replace(/(\d+)!/g, 'factorial($1)');
    
    // 处理幂运算
    processed = processed.replace(/\^/g, '^');
    
    return processed;
  };

  // 清除
  const clear = () => {
    expression.value = '';
    result.value = '';
    error.value = '';
  };

  // 清除当前输入
  const clearEntry = () => {
    expression.value = '';
    error.value = '';
  };

  // 退格
  const backspace = () => {
    if (expression.value) {
      expression.value = expression.value.slice(0, -1);
      error.value = '';
    }
  };

  // 添加到历史
  const addToHistory = (item) => {
    history.value.unshift(item);
    
    // 最多保存50条记录
    if (history.value.length > 50) {
      history.value = history.value.slice(0, 50);
    }
    
    // 保存到 localStorage
    saveHistory();
  };

  // 删除单个历史记录
  const removeHistoryItem = (index) => {
    history.value.splice(index, 1);
    saveHistory();
  };

  // 清除历史
  const clearHistory = () => {
    history.value = [];
    localStorage.removeItem('calculator_history');
  };

  // 保存历史到 localStorage
  const saveHistory = () => {
    try {
      localStorage.setItem('calculator_history', JSON.stringify(history.value));
    } catch (err) {
      console.error('Failed to save history:', err);
    }
  };

  // 从 localStorage 加载历史
  const loadHistory = () => {
    try {
      const saved = localStorage.getItem('calculator_history');
      if (saved) {
        history.value = JSON.parse(saved);
      }
    } catch (err) {
      console.error('Failed to load history:', err);
    }
  };

  // 内存操作
  const memoryStore = () => {
    if (result.value) {
      memory.value = parseFloat(result.value);
    }
  };

  const memoryRecall = () => {
    if (memory.value !== 0) {
      expression.value += memory.value.toString();
    }
  };

  const memoryClear = () => {
    memory.value = 0;
  };

  const memoryAdd = () => {
    if (result.value) {
      memory.value += parseFloat(result.value);
    }
  };

  const memorySubtract = () => {
    if (result.value) {
      memory.value -= parseFloat(result.value);
    }
  };

  // 角度模式切换
  const setAngleMode = (mode) => {
    if (mode === 'deg' || mode === 'rad') {
      angleMode.value = mode;
    }
  };

  const toggleAngleMode = () => {
    angleMode.value = angleMode.value === 'deg' ? 'rad' : 'deg';
  };

  // 初始化时加载历史
  loadHistory();

  return {
    expression,
    result,
    error,
    history,
    memory: computed(() => memory.value),
    angleMode,
    appendToExpression,
    calculate,
    clear,
    clearEntry,
    backspace,
    addToHistory,
    clearHistory,
    removeHistoryItem,
    memoryStore,
    memoryRecall,
    memoryClear,
    memoryAdd,
    memorySubtract,
    setAngleMode,
    toggleAngleMode,
  };
}