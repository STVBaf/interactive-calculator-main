<template>
  <div class="user-guide">
    <t-card :bordered="true" hover-shadow class="guide-card">
      <template #header>
        <div class="guide-header">
          <div class="header-left">
            <t-icon name="help-circle" size="24px" style="color: #667eea;" />
            <span class="title">使用指南</span>
          </div>
          <div class="header-right">
            <t-button
              theme="default"
              variant="text"
              @click="handleClose"
            >
              <template #icon>
                <t-icon name="close" />
              </template>
              关闭
            </t-button>
          </div>
        </div>
      </template>

      <div class="guide-content">
        <!-- 快速开始 -->
        <section class="guide-section">
          <h2>🚀 快速开始</h2>
          <p>欢迎使用智能计算平台！本平台提供科学计算器和金融计算器两大功能模块，支持AI智能分析。</p>
          
          <div class="feature-grid">
            <div class="feature-card">
              <div class="feature-icon">🔬</div>
              <h3>科学计算器</h3>
              <p>支持基本运算、科学函数、三角函数等高级计算功能</p>
            </div>
            <div class="feature-card">
              <div class="feature-icon">📊</div>
              <h3>金融计算器</h3>
              <p>提供贷款计算、复利计算、投资分析等专业金融工具</p>
            </div>
            <div class="feature-card">
              <div class="feature-icon">🤖</div>
              <h3>AI智能分析</h3>
              <p>基于DeepSeek AI提供专业的计算分析和投资建议</p>
            </div>
          </div>
        </section>

        <!-- 科学计算器指南 -->
        <section class="guide-section">
          <h2>🔬 科学计算器使用指南</h2>
          
          <h3>基本操作</h3>
          <ul>
            <li><strong>数字输入：</strong>点击数字按钮或使用键盘输入</li>
            <li><strong>运算符：</strong>支持 +、-、×、÷、^（幂运算）、%（取模）</li>
            <li><strong>括号：</strong>使用 ( 和 ) 进行嵌套计算</li>
            <li><strong>清除：</strong>C（全部清除）、CE（清除当前输入）、⌫（退格）</li>
          </ul>

          <h3>科学函数</h3>
          <div class="function-grid">
            <div class="function-group">
              <h4>三角函数</h4>
              <ul>
                <li><code>sin(x)</code> - 正弦函数</li>
                <li><code>cos(x)</code> - 余弦函数</li>
                <li><code>tan(x)</code> - 正切函数</li>
                <li><code>asin(x)</code> - 反正弦</li>
                <li><code>acos(x)</code> - 反余弦</li>
                <li><code>atan(x)</code> - 反正切</li>
              </ul>
            </div>
            <div class="function-group">
              <h4>对数和指数</h4>
              <ul>
                <li><code>ln(x)</code> - 自然对数</li>
                <li><code>log(x)</code> - 常用对数</li>
                <li><code>exp(x)</code> - e的x次方</li>
                <li><code>10^x</code> - 10的x次方</li>
              </ul>
            </div>
            <div class="function-group">
              <h4>其他函数</h4>
              <ul>
                <li><code>sqrt(x)</code> - 平方根</li>
                <li><code>abs(x)</code> - 绝对值</li>
                <li><code>x!</code> - 阶乘</li>
                <li><code>x²</code> - 平方</li>
                <li><code>x³</code> - 立方</li>
              </ul>
            </div>
          </div>

          <h3>角度制/弧度制切换</h3>
          <p>点击右上角的 <strong>DEG/RAD</strong> 按钮可以切换角度制和弧度制：</p>
          <ul>
            <li><strong>DEG模式：</strong>三角函数使用角度（0-360°）</li>
            <li><strong>RAD模式：</strong>三角函数使用弧度（0-2π）</li>
          </ul>

          <h3>键盘快捷键</h3>
          <div class="shortcut-grid">
            <div class="shortcut-item">
              <kbd>0-9</kbd>
              <span>输入数字</span>
            </div>
            <div class="shortcut-item">
              <kbd>+ - * /</kbd>
              <span>基本运算</span>
            </div>
            <div class="shortcut-item">
              <kbd>( )</kbd>
              <span>括号</span>
            </div>
            <div class="shortcut-item">
              <kbd>Enter</kbd>
              <span>计算结果</span>
            </div>
            <div class="shortcut-item">
              <kbd>Escape</kbd>
              <span>清除全部</span>
            </div>
            <div class="shortcut-item">
              <kbd>Backspace</kbd>
              <span>退格</span>
            </div>
          </div>
        </section>

        <!-- 金融计算器指南 -->
        <section class="guide-section">
          <h2>📊 金融计算器使用指南</h2>
          
          <h3>贷款计算器</h3>
          <p>计算房贷、车贷等贷款的月供、总利息等：</p>
          <ul>
            <li><strong>贷款金额：</strong>输入贷款总额</li>
            <li><strong>年利率：</strong>输入年化利率（%）</li>
            <li><strong>贷款期限：</strong>输入贷款年限</li>
            <li><strong>还款方式：</strong>选择等额本息或等额本金</li>
          </ul>

          <h3>复利计算器</h3>
          <p>计算投资复利收益：</p>
          <ul>
            <li><strong>初始投资：</strong>一次性投入金额</li>
            <li><strong>年化收益率：</strong>预期年化收益率</li>
            <li><strong>投资年限：</strong>投资时间长度</li>
            <li><strong>复利频率：</strong>年、半年、季度、月、日复利</li>
            <li><strong>每月追加：</strong>定投金额（可选）</li>
          </ul>

          <h3>投资回报率计算</h3>
          <p>分析投资表现：</p>
          <ul>
            <li><strong>投资成本：</strong>总投资金额</li>
            <li><strong>投资收益：</strong>获得的收益</li>
            <li><strong>投资时长：</strong>投资时间</li>
            <li><strong>定投预测：</strong>基于定投策略的未来收益预测</li>
          </ul>

          <h3>风险评估</h3>
          <p>评估投资组合风险：</p>
          <ul>
            <li><strong>收益率序列：</strong>输入历史收益率数据</li>
            <li><strong>无风险利率：</strong>基准利率（如国债利率）</li>
            <li>系统将计算夏普比率、波动率、最大回撤等风险指标</li>
          </ul>

          <h3>NPV/IRR分析</h3>
          <p>项目投资评估：</p>
          <ul>
            <li><strong>折现率：</strong>项目要求的回报率</li>
            <li><strong>初始投资：</strong>项目启动资金</li>
            <li><strong>现金流序列：</strong>各年度的现金流入/流出</li>
            <li>系统将计算净现值(NPV)、内部收益率(IRR)、回收期等指标</li>
          </ul>
        </section>

        <!-- AI智能分析指南 -->
        <section class="guide-section">
          <h2>🤖 AI智能分析使用指南</h2>
          
          <h3>配置API</h3>
          <p>要使用AI分析功能，需要先配置DeepSeek API：</p>
          <ol>
            <li>在项目根目录创建 <code>.env</code> 文件</li>
            <li>添加配置：<code>VITE_DEEPSEEK_API_KEY=your_api_key_here</code></li>
            <li>获取API Key：访问 <a href="https://platform.deepseek.com" target="_blank">DeepSeek官网</a></li>
            <li>重启开发服务器使配置生效</li>
          </ol>

          <h3>使用AI分析</h3>
          <p>完成金融计算后，点击 <strong>🤖 AI智能分析</strong> 按钮：</p>
          <ul>
            <li>AI将基于计算结果提供专业分析</li>
            <li>包含风险评估、投资建议、优化方向等</li>
            <li>支持复制和导出分析报告</li>
            <li>分析结果以Markdown格式呈现，便于阅读</li>
          </ul>

          <h3>分析类型</h3>
          <div class="analysis-types">
            <div class="analysis-type">
              <h4>💳 贷款分析</h4>
              <p>评估还款压力、利息负担、提前还款建议等</p>
            </div>
            <div class="analysis-type">
              <h4>📈 投资分析</h4>
              <p>分析投资回报、风险收益、资产配置建议等</p>
            </div>
            <div class="analysis-type">
              <h4>⚠️ 风险评估</h4>
              <p>评估投资组合风险、提供风险控制建议等</p>
            </div>
          </div>
        </section>

        <!-- 历史记录 -->
        <section class="guide-section">
          <h2>📚 历史记录功能</h2>
          <p>科学计算器支持历史记录功能：</p>
          <ul>
            <li>点击 <strong>历史记录</strong> 按钮查看计算历史</li>
            <li>支持点击历史记录重新加载到计算器</li>
            <li>可以删除单条记录或清空全部历史</li>
            <li>历史记录自动保存到本地存储</li>
          </ul>
        </section>

        <!-- 常见问题 -->
        <section class="guide-section">
          <h2>❓ 常见问题</h2>
          
          <div class="faq-item">
            <h4>Q: 为什么AI分析按钮是灰色的？</h4>
            <p>A: 请检查是否已正确配置DeepSeek API Key，或确保已完成相关计算。</p>
          </div>

          <div class="faq-item">
            <h4>Q: 角度制和弧度制有什么区别？</h4>
            <p>A: 角度制使用0-360度，弧度制使用0-2π。在DEG模式下，sin(30)表示30度；在RAD模式下，sin(30)表示30弧度。</p>
          </div>

          <div class="faq-item">
            <h4>Q: 如何输入复杂的数学表达式？</h4>
            <p>A: 可以使用括号进行嵌套，如 sin(cos(30)) + sqrt(16)。系统会自动处理运算符优先级。</p>
          </div>

          <div class="faq-item">
            <h4>Q: 金融计算的结果准确吗？</h4>
            <p>A: 本平台使用标准的金融计算公式，结果具有很高的准确性。但请注意，实际投资存在风险，计算结果仅供参考。</p>
          </div>
        </section>

        <!-- 技术支持 -->
        <section class="guide-section">
          <h2>🛠️ 技术支持</h2>
          <p>如果您在使用过程中遇到问题，可以：</p>
          <ul>
            <li>查看浏览器控制台的错误信息</li>
            <li>检查网络连接和API配置</li>
            <li>尝试刷新页面重新加载</li>
            <li>通过反馈建议联系我们</li>
          </ul>
        </section>
      </div>
    </t-card>
  </div>
</template>

<script setup>
const emit = defineEmits(['close']);

const handleClose = () => {
  emit('close');
};
</script>

<style scoped lang="less">
.user-guide {
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px;

  .guide-card {
    border-radius: 12px;
    overflow: hidden;
  }

  .guide-header {
    display: flex;
    justify-content: space-between;
    align-items: center;

    .header-left {
      display: flex;
      align-items: center;
      gap: 12px;

      .title {
        font-size: 24px;
        font-weight: 600;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }
    }
  }

  .guide-content {
    padding: 32px 0;
    line-height: 1.8;
    color: #333;

    .guide-section {
      margin-bottom: 48px;

      h2 {
        font-size: 28px;
        font-weight: 600;
        color: #667eea;
        margin-bottom: 24px;
        padding-bottom: 12px;
        border-bottom: 2px solid #f0f0f0;
      }

      h3 {
        font-size: 22px;
        font-weight: 600;
        color: #333;
        margin: 32px 0 16px 0;
      }

      h4 {
        font-size: 18px;
        font-weight: 600;
        color: #555;
        margin: 24px 0 12px 0;
      }

      p {
        margin: 16px 0;
        font-size: 16px;
        color: #666;
      }

      ul, ol {
        margin: 16px 0;
        padding-left: 24px;

        li {
          margin: 8px 0;
          font-size: 15px;
          color: #666;

          strong {
            color: #333;
            font-weight: 600;
          }
        }
      }

      code {
        padding: 2px 6px;
        background: #f5f5f5;
        border-radius: 4px;
        font-family: 'JetBrains Mono', monospace;
        color: #e34d59;
        font-size: 14px;
      }

      a {
        color: #667eea;
        text-decoration: none;
        font-weight: 500;

        &:hover {
          text-decoration: underline;
        }
      }
    }

    .feature-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 24px;
      margin: 32px 0;

      .feature-card {
        padding: 24px;
        background: linear-gradient(135deg, #f8f9ff 0%, #f0f4ff 100%);
        border-radius: 12px;
        text-align: center;
        border: 1px solid #e8ecff;

        .feature-icon {
          font-size: 48px;
          margin-bottom: 16px;
        }

        h3 {
          font-size: 20px;
          font-weight: 600;
          color: #333;
          margin: 0 0 12px 0;
        }

        p {
          color: #666;
          margin: 0;
          font-size: 14px;
        }
      }
    }

    .function-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 24px;
      margin: 24px 0;

      .function-group {
        padding: 20px;
        background: #fafafa;
        border-radius: 8px;
        border-left: 4px solid #667eea;

        h4 {
          margin: 0 0 16px 0;
          color: #333;
        }

        ul {
          margin: 0;
          padding-left: 20px;

          li {
            margin: 6px 0;
            font-size: 14px;
          }
        }
      }
    }

    .shortcut-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 16px;
      margin: 24px 0;

      .shortcut-item {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px 16px;
        background: #f8f9fa;
        border-radius: 6px;

        kbd {
          padding: 4px 8px;
          background: #333;
          color: #fff;
          border-radius: 4px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px;
          font-weight: 600;
        }

        span {
          font-size: 14px;
          color: #666;
        }
      }
    }

    .analysis-types {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
      margin: 24px 0;

      .analysis-type {
        padding: 20px;
        background: linear-gradient(135deg, #fff5f5 0%, #ffe8e8 100%);
        border-radius: 8px;
        border-left: 4px solid #ff6b6b;

        h4 {
          margin: 0 0 12px 0;
          color: #333;
        }

        p {
          margin: 0;
          font-size: 14px;
          color: #666;
        }
      }
    }

    .faq-item {
      margin: 24px 0;
      padding: 20px;
      background: #f8f9fa;
      border-radius: 8px;
      border-left: 4px solid #28a745;

      h4 {
        margin: 0 0 12px 0;
        color: #333;
        font-size: 16px;
      }

      p {
        margin: 0;
        font-size: 14px;
        color: #666;
      }
    }
  }
}

// 响应式设计
@media (max-width: 768px) {
  .user-guide {
    padding: 16px;

    .guide-content {
      padding: 24px 0;

      .guide-section h2 {
        font-size: 24px;
      }

      .feature-grid,
      .function-grid,
      .analysis-types {
        grid-template-columns: 1fr;
      }

      .shortcut-grid {
        grid-template-columns: 1fr;
      }
    }
  }
}
</style>
