/**
 * 侧边栏主控制器 - 重构后的模块化版本
 */

import { StoryGenerator } from './modules/generation/StoryGenerator.js';
import { PlotAnalyzer } from './modules/analysis/PlotAnalyzer.js';
import { PlotRewriter } from './modules/rewriting/PlotRewriter.js';
import { TextProofreader } from './modules/proofreading/TextProofreader.js';
import { ClipboardUtils } from './modules/utils/ClipboardUtils.js';
import { APIChecker } from './modules/utils/APIChecker.js';
import { DocumentUtils } from './modules/utils/DocumentUtils.js';

class StoryAssistantSidebar {
  constructor() {
    this.debugMode = true; // 启用调试模式
    
    // 初始化各个模块
    this.generator = new StoryGenerator(this);
    this.analyzer = new PlotAnalyzer(this);
    this.rewriter = new PlotRewriter(this);
    this.proofreader = new TextProofreader(this);
    
    console.log('🎨 StoryAssistantSidebar initialized');
    this.init();
  }

  init() {
    this.setupEventListeners();
    this.checkAPIAvailability();
    this.testProofreaderAPI();
  }

  setupEventListeners() {
    // 标签切换
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        this.switchTab(e.target.dataset.tab);
      });
    });

    // 故事生成
    document.getElementById('generate-story-btn').addEventListener('click', () => {
      this.generator.generateStory();
    });

    // 情节分析
    document.getElementById('analyze-plot-btn').addEventListener('click', () => {
      this.analyzer.analyzePlot();
    });

    // 情节重写
    document.getElementById('rewrite-plot-btn').addEventListener('click', () => {
      this.rewriter.rewritePlot();
    });

    // 语法检查
    document.getElementById('proofread-btn').addEventListener('click', () => {
      this.proofreader.proofreadText();
    });

    // 情节选择变化
    document.getElementById('plot-select').addEventListener('change', (e) => {
      const rewriteBtn = document.getElementById('rewrite-plot-btn');
      rewriteBtn.disabled = !e.target.value;
    });

    // 复制故事到剪贴板
    document.getElementById('copy-story-btn').addEventListener('click', () => {
      this.copyStoryToClipboard();
    });
  }

  switchTab(tabName) {
    // 更新标签按钮状态
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });

    // 更新面板显示
    document.querySelectorAll('.panel').forEach(panel => {
      panel.classList.toggle('active', panel.id === `${tabName}-panel`);
    });
  }

  async checkAPIAvailability() {
    return APIChecker.displayAPIStatus(document.querySelector('.sidebar-container'));
  }

  async testProofreaderAPI() {
    return this.proofreader.testProofreaderAPI();
  }

  checkPermissionsPolicy() {
    return APIChecker.checkPermissionsPolicy();
  }

  showStatus(elementId, message, type) {
    const statusElement = document.getElementById(elementId);
    if (statusElement) {
      statusElement.textContent = message;
      statusElement.className = `status ${type}`;
    }
  }

  // 文档操作方法 - 委托给DocumentUtils
  async getDocumentContent() {
    return DocumentUtils.getDocumentContent();
  }

  async getSelectedText() {
    return DocumentUtils.getSelectedText();
  }

  async getCurrentParagraph() {
    return DocumentUtils.getCurrentParagraph();
  }

  // 复制方法 - 委托给ClipboardUtils
  async copyStoryToClipboard() {
    const story = this.generator.getCurrentStory();
    if (!story) {
      console.error('No story to copy');
      return;
    }
    
    await ClipboardUtils.copyToClipboard(
      story,
      'story-generation-status',
      '故事已复制到剪贴板！',
      'copy-story-btn',
      this.showStatus.bind(this)
    );
  }

  async copyRewrittenPlotToClipboard(rewrittenText) {
    await ClipboardUtils.copyToClipboard(
      rewrittenText,
      'rewrite-status',
      '重写内容已复制到剪贴板！',
      null,
      this.showStatus.bind(this)
    );
  }

  async copySummaryToClipboard(summary) {
    await ClipboardUtils.copyToClipboard(
      summary,
      'plot-analysis-panel',
      '摘要已复制到剪贴板！',
      null,
      this.showStatus.bind(this)
    );
  }

  // 清理资源
  destroy() {
    this.generator?.destroy();
    this.analyzer?.destroy();
    this.rewriter?.destroy();
    this.proofreader?.destroy();
  }
}

// 初始化侧边栏
document.addEventListener('DOMContentLoaded', () => {
  window.storyAssistantSidebar = new StoryAssistantSidebar();
});

// 添加全局函数供HTML调用
window.applyCorrections = function(correctedText) {
  const sidebar = window.storyAssistantSidebar;
  if (sidebar) {
    sidebar.proofreader.applyCorrections(correctedText);
  }
};
