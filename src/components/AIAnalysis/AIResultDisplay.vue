<template>
    <t-card class="ai-result-display" hover-shadow>
      <template #header>
        <div class="result-header">
          <div class="header-left">
            <t-icon name="robot" size="24px" style="color: #667eea;" />
            <span class="title">AI 智能分析报告</span>
          </div>
          <div class="header-right">
            <t-space>
              <t-button
                theme="default"
                variant="text"
                size="small"
                @click="handleCopy"
              >
                <template #icon>
                  <t-icon name="copy" />
                </template>
                复制
              </t-button>
              <t-button
                theme="default"
                variant="text"
                size="small"
                @click="handleExport"
              >
                <template #icon>
                  <t-icon name="download" />
                </template>
                导出
              </t-button>
              <t-button
                theme="default"
                variant="text"
                size="small"
                @click="$emit('close')"
              >
                <template #icon>
                  <t-icon name="close" />
                </template>
              </t-button>
            </t-space>
          </div>
        </div>
      </template>
  
      <div class="result-content">
        <t-loading :loading="loading" text="AI 正在分析中...">
          <div class="markdown-body" v-html="formattedContent"></div>
        </t-loading>
      </div>
  
      <template #footer>
        <div class="result-footer">
          <t-space>
            <t-icon name="info-circle" size="14px" style="color: #999;" />
            <span class="footer-text">
              分析结果由 DeepSeek AI 生成，仅供参考，不构成投资建议
            </span>
          </t-space>
          <span class="timestamp">{{ timestamp }}</span>
        </div>
      </template>
    </t-card>
  </template>
  
  <script setup>
  import { computed, ref } from 'vue';
  import { MessagePlugin } from 'tdesign-vue-next';
  
  const props = defineProps({
    content: {
      type: String,
      required: true
    },
    loading: {
      type: Boolean,
      default: false
    }
  });
  
  const emit = defineEmits(['close']);
  
  const timestamp = ref(new Date().toLocaleString('zh-CN'));
  
  /**
   * 格式化 Markdown 内容为 HTML
   */
  const formattedContent = computed(() => {
    let html = props.content;

    // 转换标题
    html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>');
    html = html.replace(/^## (.*$)/gim, '<h2>$1</h2>');
    html = html.replace(/^# (.*$)/gim, '<h1>$1</h1>');

    // 转换粗体
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

    // 转换列表（数字、有序，无序）
    html = html.replace(/^\s*\d+\.\s+(.*)$/gim, '<li>$1</li>');
    html = html.replace(/^\s*[-\*]\s+(.*)$/gim, '<li>$1</li>');
    html = html.replace(/(<li>[\s\S]*?<\/li>)/g, '<ul>$1<\/ul>');

    // 转换换行
    html = html.replace(/\n\n/g, '<\/p><p>');
    html = html.replace(/\n/g, '<br/>');

    // 包装段落
    html = `<p>${html}<\/p>`;

    // 转换行内代码
    html = html.replace(/`([^`]+)`/g, '<code>$1<\/code>');

    return html;
  });
  
  /**
   * 复制内容到剪贴板
   */
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(props.content);
      MessagePlugin.success('已复制到剪贴板');
    } catch (err) {
      MessagePlugin.error('复制失败');
      console.error('Copy failed:', err);
    }
  };
  
  /**
   * 导出为文本文件
   */
  const handleExport = () => {
    try {
      const blob = new Blob([props.content], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `AI分析报告_${new Date().getTime()}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      MessagePlugin.success('导出成功');
    } catch (err) {
      MessagePlugin.error('导出失败');
      console.error('Export failed:', err);
    }
  };
  </script>
  
  <style scoped lang="less">
  .ai-result-display {
    margin-top: 24px;
    animation: slideIn 0.3s ease;
  
    .result-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
  
      .header-left {
        display: flex;
        align-items: center;
        gap: 12px;
  
        .title {
          font-size: 18px;
          font-weight: 600;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
      }
    }
    .result-content {
    min-height: 200px;
    max-height: 600px;
    overflow-y: auto;
    padding: 16px 0;

    :deep(.markdown-body) {
      line-height: 1.8;
      color: #333;
      font-size: 15px;

      h1, h2, h3 {
        margin-top: 24px;
        margin-bottom: 16px;
        font-weight: 600;
        line-height: 1.4;
        color: #667eea;

        &:first-child {
          margin-top: 0;
        }
      }

      h1 {
        font-size: 24px;
        border-bottom: 2px solid #667eea;
        padding-bottom: 8px;
      }

      h2 {
        font-size: 20px;
      }

      h3 {
        font-size: 17px;
      }

      p {
        margin: 12px 0;
      }

      ul {
        margin: 12px 0;
        padding-left: 0;
        list-style: none;

        li {
          position: relative;
          padding-left: 24px;
          margin: 8px 0;

          &::before {
            content: '•';
            position: absolute;
            left: 8px;
            color: #667eea;
            font-weight: bold;
            font-size: 18px;
          }
        }
      }

      strong {
        color: #667eea;
        font-weight: 600;
      }

      code {
        padding: 2px 6px;
        background: #f5f5f5;
        border-radius: 3px;
        font-family: 'JetBrains Mono', monospace;
        color: #e34d59;
        font-size: 14px;
      }

      br {
        line-height: 1.2;
      }
    }
  }

  .result-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 12px;
    border-top: 1px solid #f0f0f0;

    .footer-text {
      font-size: 13px;
      color: #999;
    }

    .timestamp {
      font-size: 12px;
      color: #ccc;
      font-family: 'JetBrains Mono', monospace;
    }
  }
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

// 滚动条美化
.result-content::-webkit-scrollbar {
  width: 6px;
}

.result-content::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 3px;
}

.result-content::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 3px;
}

.result-content::-webkit-scrollbar-thumb:hover {
  background: #555;
}
</style>