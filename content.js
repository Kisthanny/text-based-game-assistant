/**
 * Content Script - 在Google Docs页面中注入功能
 */

class StoryAssistant {
  constructor() {
    this.sidebar = null;
    this.isSidebarOpen = false;
    this.debugMode = true; // 启用调试模式
    console.log('🚀 StoryAssistant initialized');
    this.init();
  }

  init() {
    console.log('📝 Setting up event listeners');
    
    // 监听来自popup的消息
    chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
      console.log('📨 Received message:', request);
      if (request.action === 'openSidebar') {
        this.openSidebar();
        sendResponse({ success: true });
      }
    });

    // 等待页面加载完成
    if (document.readyState === 'loading') {
      console.log('⏳ Document still loading, waiting for DOMContentLoaded');
      document.addEventListener('DOMContentLoaded', () => this.setupGoogleDocs());
    } else {
      console.log('✅ Document already loaded');
      this.setupGoogleDocs();
    }
  }

  setupGoogleDocs() {
    // 检查是否为Google Docs页面
    if (!window.location.href.includes('docs.google.com')) {
      return;
    }

    // 等待Google Docs编辑器加载
    this.waitForDocsEditor();
  }

  waitForDocsEditor() {
    console.log('🔍 Looking for Google Docs editor...');
    const checkEditor = () => {
      const editor = document.querySelector('[contenteditable="true"]') || 
                    document.querySelector('.kix-appview-editor');
      
      console.log('Editor found:', !!editor);
      if (editor) {
        console.log('✅ Editor found, injecting sidebar button');
        this.injectSidebarButton();
      } else {
        console.log('⏳ Editor not found, retrying in 1s...');
        setTimeout(checkEditor, 1000);
      }
    };
    
    checkEditor();
  }

  injectSidebarButton() {
    // 在Google Docs工具栏中添加侧边栏按钮
    const toolbar = document.querySelector('[role="toolbar"]') || 
                   document.querySelector('.docs-toolbar');
    
    if (toolbar && !document.getElementById('story-assistant-btn')) {
      const button = document.createElement('div');
      button.id = 'story-assistant-btn';
      button.innerHTML = `
        <div class="story-assistant-toolbar-btn" title="文字游戏故事助手">
          📚
        </div>
      `;
      button.addEventListener('click', () => this.toggleSidebar());
      
      toolbar.appendChild(button);
    }
  }

  openSidebar() {
    if (this.isSidebarOpen) {
      return;
    }

    this.createSidebar();
    this.injectSidebarHTML();
    this.isSidebarOpen = true;
  }

  closeSidebar() {
    if (this.sidebar) {
      this.sidebar.remove();
      this.sidebar = null;
      this.isSidebarOpen = false;
    }
  }

  toggleSidebar() {
    if (this.isSidebarOpen) {
      this.closeSidebar();
    } else {
      this.openSidebar();
    }
  }

  createSidebar() {
    this.sidebar = document.createElement('div');
    this.sidebar.id = 'story-assistant-sidebar';
    this.sidebar.innerHTML = `
      <div class="story-assistant-header">
        <h3>📚 文字游戏故事助手</h3>
        <button class="close-btn" id="close-sidebar">×</button>
      </div>
      <div class="story-assistant-content" id="sidebar-content">
        <div class="loading">加载中...</div>
      </div>
    `;

    document.body.appendChild(this.sidebar);

    // 绑定关闭按钮事件
    document.getElementById('close-sidebar').addEventListener('click', () => {
      this.closeSidebar();
    });

    // 监听来自iframe的消息
    window.addEventListener('message', (event) => {
      if (event.source !== this.sidebar.querySelector('iframe').contentWindow) {
        return;
      }

      this.handleSidebarMessage(event.data);
    });
  }

  injectSidebarHTML() {
    // 创建iframe来加载侧边栏内容
    const iframe = document.createElement('iframe');
    iframe.src = chrome.runtime.getURL('sidebar.html');
    iframe.style.cssText = `
      width: 100%;
      height: calc(100% - 60px);
      border: none;
      background: white;
    `;
    
    // 设置权限策略，允许Chrome AI API
      iframe.setAttribute('allow', 'writer; rewriter; summarizer; proofreader; clipboard-write');
    
    // 等待iframe加载完成
    iframe.onload = () => {
      console.log('✅ Sidebar iframe loaded successfully');
      try {
        // 测试iframe中的API访问
        const iframeWindow = iframe.contentWindow;
        if (iframeWindow && iframeWindow.Writer) {
          console.log('✅ Chrome AI APIs accessible in iframe');
        } else {
          console.warn('⚠️ Chrome AI APIs may not be accessible in iframe');
        }
      } catch (error) {
        console.error('❌ Error accessing iframe:', error);
      }
    };

    const content = document.getElementById('sidebar-content');
    content.innerHTML = '';
    content.appendChild(iframe);
  }

  // 获取当前文档内容
  getDocumentContent() {
    const editor = document.querySelector('[contenteditable="true"]') || 
                  document.querySelector('.kix-appview-editor');
    
    if (editor) {
      return editor.innerText || editor.textContent || '';
    }
    return '';
  }

  // 获取选中的文本
  getSelectedText() {
    const selection = window.getSelection();
    return selection.toString().trim();
  }

  // 替换文档内容
  replaceDocumentContent(newContent) {
    const editor = document.querySelector('[contenteditable="true"]') || 
                  document.querySelector('.kix-appview-editor');
    
    if (editor) {
      editor.innerHTML = newContent;
    }
  }



  // 处理来自侧边栏的消息
  handleSidebarMessage(data) {
    const iframe = this.sidebar.querySelector('iframe');
    if (!iframe) return;

    switch (data.action) {
      case 'getDocumentContent':
        const content = this.getDocumentContent();
        iframe.contentWindow.postMessage({
          action: 'documentContent',
          content: content
        }, '*');
        break;

      case 'getSelectedText':
        const selectedText = this.getSelectedText();
        iframe.contentWindow.postMessage({
          action: 'selectedText',
          text: selectedText
        }, '*');
        break;

      case 'getCurrentParagraph':
        const paragraph = this.getCurrentParagraph();
        iframe.contentWindow.postMessage({
          action: 'currentParagraph',
          text: paragraph
        }, '*');
        break;


      case 'highlightErrors':
        this.highlightErrors(data.corrections);
        break;
    }
  }

  // 获取当前段落
  getCurrentParagraph() {
    const selection = window.getSelection();
    if (selection.rangeCount > 0) {
      const range = selection.getRangeAt(0);
      const paragraph = range.commonAncestorContainer;
      
      // 向上查找段落元素
      let element = paragraph.nodeType === Node.TEXT_NODE ? paragraph.parentElement : paragraph;
      while (element && !['P', 'DIV'].includes(element.tagName)) {
        element = element.parentElement;
      }
      
      if (element) {
        return element.innerText || element.textContent || '';
      }
    }
    
    return '';
  }

  // 高亮错误
  highlightErrors(corrections) {
    // 移除之前的高亮
    document.querySelectorAll('.story-assistant-highlight').forEach(el => {
      el.classList.remove('story-assistant-highlight');
    });

    // 添加新的高亮
    corrections.forEach(correction => {
      const editor = document.querySelector('[contenteditable="true"]') || 
                    document.querySelector('.kix-appview-editor');
      
      if (editor && correction.startIndex !== undefined && correction.endIndex !== undefined) {
        const textNode = editor.firstChild;
        if (textNode && textNode.nodeType === Node.TEXT_NODE) {
          const range = new Range();
          range.setStart(textNode, correction.startIndex);
          range.setEnd(textNode, correction.endIndex);
          
          const span = document.createElement('span');
          span.className = `story-assistant-highlight story-assistant-${correction.type || 'other'}`;
          span.style.backgroundColor = this.getErrorColor(correction.type);
          span.style.padding = '1px 2px';
          span.style.borderRadius = '2px';
          
          try {
            range.surroundContents(span);
          } catch (e) {
            // 如果无法包围内容，则替换内容
            range.deleteContents();
            span.textContent = range.toString();
            range.insertNode(span);
          }
        }
      }
    });
  }

  // 获取错误类型的颜色
  getErrorColor(errorType) {
    const colors = {
      spelling: '#ffeb3b',
      grammar: '#ff9800',
      punctuation: '#f44336',
      capitalization: '#e91e63',
      preposition: '#9c27b0',
      'missing-words': '#673ab7',
      other: '#607d8b'
    };
    
    return colors[errorType] || colors.other;
  }
}

// 初始化故事助手
const storyAssistant = new StoryAssistant();

// 导出到全局作用域，供iframe中的脚本使用
window.storyAssistant = storyAssistant;
