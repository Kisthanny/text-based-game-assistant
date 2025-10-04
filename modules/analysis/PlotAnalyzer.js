/**
 * 情节分析模块 - 使用Summarizer API
 */

export class PlotAnalyzer {
  constructor(sidebar) {
    this.sidebar = sidebar;
    this.summarizer = null;
    this.plotNodes = [];
  }

  /**
   * 分析情节
   */
  async analyzePlot() {
    const currentStory = this.sidebar.generator?.getCurrentStory() || '';
    
    if (!currentStory.trim()) {
      // 尝试从文档获取内容
      const documentContent = await this.sidebar.getDocumentContent();
      if (!documentContent.trim()) {
        this.sidebar.showStatus('plot-analysis-panel', '请先生成故事或确保文档中有内容', 'error');
        return;
      }
      this.sidebar.generator?.setCurrentStory(documentContent);
    }

    this.sidebar.showStatus('plot-analysis-panel', '正在分析情节...', 'loading');

    try {
      // 创建Summarizer实例
      this.summarizer = await Summarizer.create({
        type: 'tldr',
        format: 'plain-text',
        length: 'medium'
      });

      // 分析故事并提取情节
      const summary = await this.summarizer.summarize(this.sidebar.generator.getCurrentStory());
      
      // 将故事分解为情节对象
      this.plotNodes = this.parseStoryToPlots(this.sidebar.generator.getCurrentStory(), summary);
      
      // 渲染情节树
      this.renderPlotTree();
      
      this.sidebar.showStatus('plot-analysis-panel', '情节分析完成！', 'success');
      
      // 更新情节选择下拉框
      this.updatePlotSelect();
      
      // 自动复制摘要到剪贴板
      this.sidebar.copySummaryToClipboard(summary);
      
    } catch (error) {
      console.error('情节分析失败:', error);
      this.sidebar.showStatus('plot-analysis-panel', `分析失败: ${error.message}`, 'error');
    } finally {
      if (this.summarizer) {
        this.summarizer.destroy();
      }
    }
  }

  /**
   * 将故事解析为情节节点
   */
  parseStoryToPlots(story, summary) {
    // 将故事分解为情节对象
    const paragraphs = story.split('\n').filter(p => p.trim());
    const plots = [];
    
    paragraphs.forEach((paragraph, index) => {
      if (paragraph.trim()) {
        plots.push({
          id: `plot-${index}`,
          title: `情节 ${index + 1}`,
          content: paragraph.trim(),
          rewritten: false,
          children: []
        });
      }
    });

    // 如果有摘要，创建主要情节节点
    if (summary && summary.trim()) {
      const mainPlot = {
        id: 'main-plot',
        title: '主要情节',
        content: summary.trim(),
        rewritten: false,
        children: plots
      };
      return [mainPlot];
    }

    return plots;
  }

  /**
   * 渲染情节树
   */
  renderPlotTree() {
    const treeContainer = document.getElementById('plot-tree');
    
    if (this.plotNodes.length === 0) {
      treeContainer.innerHTML = '<div class="status">暂无情节数据</div>';
      return;
    }

    treeContainer.innerHTML = '';
    
    const renderNode = (node, level = 0) => {
      const nodeDiv = document.createElement('div');
      nodeDiv.className = 'plot-node';
      nodeDiv.style.marginLeft = `${level * 20}px`;
      
      nodeDiv.innerHTML = `
        <div class="plot-node-title">
          ${node.title}
          ${node.rewritten ? ' <span style="color: #137333;">✓</span>' : ''}
        </div>
        <div class="plot-node-content">${node.content.substring(0, 100)}${node.content.length > 100 ? '...' : ''}</div>
      `;
      
      treeContainer.appendChild(nodeDiv);
      
      // 渲染子节点
      if (node.children && node.children.length > 0) {
        const childrenContainer = document.createElement('div');
        childrenContainer.className = 'plot-node-children';
        
        node.children.forEach(child => {
          renderNode(child, level + 1);
        });
      }
    };

    this.plotNodes.forEach(node => {
      renderNode(node);
    });
  }

  /**
   * 更新情节选择下拉框
   */
  updatePlotSelect() {
    const select = document.getElementById('plot-select');
    select.innerHTML = '<option value="">请选择情节</option>';
    
    const addOptions = (nodes, prefix = '') => {
      nodes.forEach(node => {
        const option = document.createElement('option');
        option.value = node.id;
        option.textContent = `${prefix}${node.title}`;
        select.appendChild(option);
        
        if (node.children && node.children.length > 0) {
          addOptions(node.children, `${prefix}  └─ `);
        }
      });
    };

    addOptions(this.plotNodes);
  }

  /**
   * 获取情节节点
   */
  getPlotNodes() {
    return this.plotNodes;
  }

  /**
   * 获取指定ID的情节节点
   */
  getPlotById(id) {
    const findPlot = (nodes) => {
      for (const node of nodes) {
        if (node.id === id) {
          return node;
        }
        if (node.children && node.children.length > 0) {
          const found = findPlot(node.children);
          if (found) return found;
        }
      }
      return null;
    };
    
    return findPlot(this.plotNodes);
  }

  /**
   * 更新情节内容
   */
  updatePlotContent(id, newContent) {
    const plot = this.getPlotById(id);
    if (plot) {
      plot.content = newContent;
      plot.rewritten = true;
      return true;
    }
    return false;
  }

  /**
   * 清理资源
   */
  destroy() {
    if (this.summarizer) {
      this.summarizer.destroy();
      this.summarizer = null;
    }
  }
}
