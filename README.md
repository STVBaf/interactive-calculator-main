# 智能计算器平台

一个功能强大的Web计算器应用，集成了科学计算器、金融计算器和AI智能分析功能。

![Vue](https://img.shields.io/badge/Vue-3.5.22-4FC08D?style=flat-square&logo=vue.js)
![TDesign](https://img.shields.io/badge/TDesign-1.17.1-0052D9?style=flat-square)
![Vite](https://img.shields.io/badge/Vite-7.1.7-646CFF?style=flat-square&logo=vite)
![Math.js](https://img.shields.io/badge/Math.js-15.0.0-FF6B6B?style=flat-square)

## ✨ 功能特性

### 🔬 科学计算器
- **基本运算**：支持加、减、乘、除、幂运算、取模等
- **科学函数**：三角函数、对数函数、指数函数、根号、阶乘等
- **角度制切换**：支持角度制(DEG)和弧度制(RAD)切换
- **括号嵌套**：支持复杂的数学表达式计算
- **历史记录**：自动保存计算历史，支持查看和重新加载
- **键盘支持**：完整的键盘快捷键操作

### 📊 金融计算器
- **贷款计算器**：等额本息/等额本金还款计算
- **复利计算器**：投资复利收益计算，支持定投
- **投资回报率**：ROI、CAGR等投资指标分析
- **风险评估**：夏普比率、波动率、最大回撤等风险指标
- **NPV/IRR分析**：项目投资评估和可行性分析

### 🤖 AI智能分析
- **DeepSeek集成**：基于DeepSeek AI的专业分析
- **智能建议**：提供投资建议、风险评估、优化方向
- **Markdown渲染**：美观的分析报告展示
- **报告导出**：支持复制和导出分析结果

## 快速开始

### 环境要求
- Node.js >= 20.19.0 或 >= 22.12.0
- npm 或 yarn

### 安装依赖
```bash
npm install
```

### 开发环境
```bash
npm run dev
```

### 生产构建
```bash
npm run build
```

### 预览构建结果
```bash
npm run preview
```

## 🔧 配置说明

### AI功能配置
要使用AI智能分析功能，需要配置DeepSeek API：

1. 在项目根目录创建 `.env` 文件
2. 添加以下配置：
```env
VITE_DEEPSEEK_API_KEY=your_deepseek_api_key_here
VITE_DEEPSEEK_BASE_URL=https://api.deepseek.com
```
3. 获取API Key：访问 [DeepSeek官网](https://platform.deepseek.com)
4. 重启开发服务器

## 📖 使用指南

### 科学计算器操作

#### 基本操作
- **数字输入**：点击数字按钮或使用键盘输入
- **运算符**：支持 +、-、×、÷、^（幂运算）、%（取模）
- **括号**：使用 ( 和 ) 进行嵌套计算
- **清除**：C（全部清除）、CE（清除当前输入）、⌫（退格）

#### 科学函数
- **三角函数**：`sin(x)`、`cos(x)`、`tan(x)`、`asin(x)`、`acos(x)`、`atan(x)`
- **对数函数**：`ln(x)`、`log(x)`、`exp(x)`、`10^x`
- **其他函数**：`sqrt(x)`、`abs(x)`、`x!`、`x²`、`x³`

#### 角度制切换
- 点击右上角的 **DEG/RAD** 按钮切换角度制和弧度制
- **DEG模式**：三角函数使用角度（0-360°）
- **RAD模式**：三角函数使用弧度（0-2π）

#### 键盘快捷键
| 按键 | 功能 |
|------|------|
| `0-9` | 输入数字 |
| `+ - * /` | 基本运算 |
| `( )` | 括号 |
| `Enter` | 计算结果 |
| `Escape` | 清除全部 |
| `Backspace` | 退格 |

### 金融计算器操作

#### 贷款计算器
1. 输入贷款金额
2. 设置年利率（%）
3. 选择贷款期限（年）
4. 选择还款方式（等额本息/等额本金）
5. 点击计算查看结果

#### 复利计算器
1. 输入初始投资金额
2. 设置年化收益率（%）
3. 选择投资年限
4. 选择复利频率（年/半年/季度/月/日）
5. 可选：设置每月追加投资金额
6. 点击计算查看收益预测

#### 投资回报率计算
1. 输入投资成本
2. 输入投资收益
3. 设置投资时长
4. 可选：设置定投参数进行预测
5. 查看ROI、CAGR等指标

#### 风险评估
1. 输入历史收益率序列
2. 设置无风险利率
3. 系统自动计算风险指标
4. 查看夏普比率、波动率、最大回撤等

#### NPV/IRR分析
1. 设置折现率
2. 输入初始投资金额
3. 输入各年度现金流
4. 查看NPV、IRR、回收期等指标

### AI智能分析
1. 完成金融计算后，点击 **AI智能分析** 按钮
2. AI将基于计算结果提供专业分析
3. 包含风险评估、投资建议、优化方向等
4. 支持复制和导出分析报告

## 🛠️ 技术栈

- **前端框架**：Vue 3 + Composition API
- **UI组件库**：TDesign Vue Next
- **构建工具**：Vite
- **数学计算**：Math.js
- **图表库**：ECharts
- **HTTP客户端**：Axios
- **样式预处理**：Less

## 📁 项目结构

```
src/
├── components/           # 组件目录
│   ├── Layout/          # 布局组件
│   │   ├── AppLayout.vue
│   │   └── Navigation.vue
│   ├── ScientificCalculator/  # 科学计算器
│   │   ├── index.vue
│   │   ├── Display.vue
│   │   ├── ButtonPanel.vue
│   │   ├── History.vue
│   │   └── constants.js
│   └── FinancialCalculator/   # 金融计算器
│       ├── index.vue
│       ├── LoanCalculator.vue
│       ├── CompoundInterest.vue
│       ├── InvestmentROI.vue
│       ├── RiskAssessment.vue
│       └── NPVCalculator.vue
├── composables/         # 组合式函数
│   ├── useCalculator.js
│   └── useAIAnalysis.js
├── services/           # 服务层
│   └── deepseek.js
├── utils/              # 工具函数
│   ├── calculator.js
│   ├── financial.js
│   └── apiconfig.js
├── App.vue
└── main.js
```

## 🔧 开发说明

### 添加新的科学函数
1. 在 `src/components/ScientificCalculator/constants.js` 中添加按钮定义
2. 在 `src/composables/useCalculator.js` 的 `preprocessExpression` 函数中添加处理逻辑

### 添加新的金融计算器
1. 在 `src/components/FinancialCalculator/` 目录下创建新的Vue组件
2. 在 `src/components/FinancialCalculator/index.vue` 中添加标签页
3. 在 `src/services/deepseek.js` 中添加对应的AI分析方法

### 自定义主题
项目使用TDesign组件库，可以通过修改CSS变量来自定义主题色彩。

## 🐛 常见问题

### Q: AI分析按钮是灰色的？
A: 请检查是否已正确配置DeepSeek API Key，或确保已完成相关计算。

### Q: 角度制和弧度制有什么区别？
A: 角度制使用0-360度，弧度制使用0-2π。在DEG模式下，sin(30)表示30度；在RAD模式下，sin(30)表示30弧度。

### Q: 如何输入复杂的数学表达式？
A: 可以使用括号进行嵌套，如 sin(cos(30)) + sqrt(16)。系统会自动处理运算符优先级。

### Q: 金融计算的结果准确吗？
A: 本平台使用标准的金融计算公式，结果具有很高的准确性。但请注意，实际投资存在风险，计算结果仅供参考。


**注意**：本平台的计算结果仅供参考，不构成投资建议。实际投资存在风险，请谨慎决策。