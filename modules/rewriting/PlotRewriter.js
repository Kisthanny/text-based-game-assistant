/**
 * 情节重写模块 - 使用Rewriter API
 */

export class PlotRewriter {
  constructor(sidebar) {
    this.sidebar = sidebar;
    this.rewriter = null;
  }

  /**
   * 重写情节
   */
  async rewritePlot() {
    const selectedPlotId = document.getElementById('plot-select').value;
    if (!selectedPlotId) {
      this.sidebar.showStatus('rewrite-status', '请选择要重写的情节', 'error');
      return;
    }

    const plot = this.sidebar.analyzer?.getPlotById(selectedPlotId);
    if (!plot) {
      this.sidebar.showStatus('rewrite-status', '未找到选中的情节', 'error');
      return;
    }

    this.sidebar.showStatus('rewrite-status', '正在重写情节...', 'loading');

    try {
      // 创建Rewriter实例，使用正确的参数
      const tone = document.getElementById('rewrite-tone').value;
      
      console.log('Creating Rewriter with options:', { tone, format: 'plain-text', outputLanguage: 'en' });
      
      this.rewriter = await Rewriter.create({
        tone: tone,
        format: 'plain-text',
        outputLanguage: 'en'  // 使用英文
      });

      console.log('Rewriter created successfully, starting streaming...');

      // 使用流式输出重写情节
      const stream = this.rewriter.rewriteStreaming(plot.content);
      let fullResponse = '';
      
      // 显示流式输出状态
      this.sidebar.showStatus('rewrite-status', '正在流式重写情节...', 'loading');
      
      // 开始重写流式显示
      this.startRewriteStreamingDisplay(plot.content);
      
      for await (const chunk of stream) {
        // 在Chrome稳定版中，rewriter总是返回完整文本
        // 在Chrome Canary中，只返回新生成的内容
        fullResponse = 'Rewriter' in self ? fullResponse + chunk : chunk;
        console.log('Received rewrite chunk:', chunk.length, 'characters');
        
        // 实时更新重写内容
        this.updateRewriteStreamingContent(fullResponse);
      }

      console.log('Plot rewrite completed, new length:', fullResponse.length);

      // 更新情节内容
      this.sidebar.analyzer?.updatePlotContent(selectedPlotId, fullResponse);
      
      this.sidebar.showStatus('rewrite-status', '情节重写完成！', 'success');
      
      // 结束重写流式显示
      this.endRewriteStreamingDisplay();
      
      // 重新渲染情节树
      this.sidebar.analyzer?.renderPlotTree();
      
      // 自动复制重写后的内容到剪贴板
      this.sidebar.copyRewrittenPlotToClipboard(fullResponse);
      
    } catch (error) {
      console.error('情节重写失败:', error);
      this.sidebar.showStatus('rewrite-status', `重写失败: ${error.message}`, 'error');
    }
  }

  /**
   * 开始重写流式显示
   */
  startRewriteStreamingDisplay(originalContent) {
    // 在情节树中显示流式重写效果
    const plotTree = document.querySelector('.plot-tree');
    if (plotTree) {
      plotTree.classList.add('rewriting');
    }
    
    console.log('Rewrite streaming display started');
  }

  /**
   * 更新重写流式内容
   */
  updateRewriteStreamingContent(rewrittenText) {
    // 在情节树中显示重写进度
    const plotTree = document.querySelector('.plot-tree');
    if (plotTree) {
      // 创建一个临时的进度显示元素
      let progressElement = plotTree.querySelector('.rewrite-progress');
      if (!progressElement) {
        progressElement = document.createElement('div');
        progressElement.className = 'rewrite-progress';
        progressElement.style.cssText = `
          background: rgba(251, 188, 4, 0.1);
          border: 1px solid #fbbc04;
          border-radius: 4px;
          padding: 8px;
          margin: 8px 0;
          font-size: 13px;
          color: #fbbc04;
          max-height: 100px;
          overflow-y: auto;
          white-space: pre-wrap;
        `;
        plotTree.appendChild(progressElement);
      }
      
      // 更新进度内容
      progressElement.textContent = rewrittenText;
      
      // 滚动到底部
      progressElement.scrollTop = progressElement.scrollHeight;
    }
    
    console.log('Rewrite progress:', rewrittenText.substring(0, 50) + '...');
  }

  /**
   * 结束重写流式显示
   */
  endRewriteStreamingDisplay() {
    const plotTree = document.querySelector('.plot-tree');
    if (plotTree) {
      plotTree.classList.remove('rewriting');
      
      // 移除进度显示元素
      const progressElement = plotTree.querySelector('.rewrite-progress');
      if (progressElement) {
        progressElement.remove();
      }
    }
    
    console.log('Rewrite streaming display ended');
  }

  /**
   * 清理资源
   */
  destroy() {
    if (this.rewriter) {
      this.rewriter.destroy();
      this.rewriter = null;
    }
  }
}
