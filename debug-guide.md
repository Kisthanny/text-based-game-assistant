# 🔧 Chrome扩展调试指南

## 📋 调试环境准备

### 1. 启用调试模式
```javascript
// 在content.js开头添加
console.log('Story Assistant Content Script loaded');
console.log('Document ready state:', document.readyState);
```

### 2. 扩展页面调试
1. 打开 `chrome://extensions/`
2. 开启"开发者模式"
3. 找到扩展，点击"检查视图"
4. 查看Console输出和错误信息

## 🎯 各组件调试方法

### Content Script调试
**位置：** Google Docs页面开发者工具
**快捷键：** F12

```javascript
// 添加调试代码到content.js
class StoryAssistant {
  constructor() {
    console.log('🚀 StoryAssistant initialized');
    this.init();
  }

  init() {
    console.log('📝 Setting up Google Docs integration');
    // 原有代码...
  }

  openSidebar() {
    console.log('📂 Opening sidebar');
    // 添加调试信息
    console.log('Sidebar element:', this.sidebar);
    // 原有代码...
  }
}
```

### 侧边栏调试
**位置：** iframe内容调试
**方法：** 右键点击侧边栏 → "检查"

```javascript
// 在sidebar.js中添加
class StoryAssistantSidebar {
  constructor() {
    console.log('🎨 Sidebar initialized');
    this.debugMode = true;
    this.init();
  }

  async generateStory() {
    console.log('📖 Starting story generation');
    console.log('Prompt:', document.getElementById('story-prompt').value);
    
    try {
      // 原有代码...
      console.log('✅ Story generated successfully');
    } catch (error) {
      console.error('❌ Story generation failed:', error);
    }
  }
}
```

### Popup调试
**位置：** 扩展弹窗右键 → "检查"

```javascript
// 在popup.js中添加
document.addEventListener('DOMContentLoaded', async () => {
  console.log('🔧 Popup loaded');
  
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  console.log('Current tab:', tab.url);
  
  // 原有代码...
});
```

## 🐛 常见问题调试

### 1. AI API不可用
```javascript
// 在sidebar.js中添加API检查
async checkAPIAvailability() {
  const apis = ['Writer', 'Rewriter', 'Summarizer', 'Proofreader'];
  const results = {};
  
  for (const api of apis) {
    results[api] = api in self;
    console.log(`${api} available:`, results[api]);
  }
  
  console.table(results);
  return Object.values(results).every(Boolean);
}
```

### 2. 消息通信问题
```javascript
// 在content.js中添加消息调试
handleSidebarMessage(data) {
  console.log('📨 Received message:', data);
  
  const iframe = this.sidebar.querySelector('iframe');
  if (!iframe) {
    console.error('❌ iframe not found');
    return;
  }
  
  console.log('📤 Sending response for action:', data.action);
  // 原有代码...
}
```

### 3. Google Docs元素选择问题
```javascript
// 添加元素查找调试
waitForDocsEditor() {
  const checkEditor = () => {
    const editor = document.querySelector('[contenteditable="true"]') || 
                  document.querySelector('.kix-appview-editor');
    
    console.log('🔍 Looking for editor element...');
    console.log('Found editor:', editor);
    
    if (editor) {
      console.log('✅ Editor found, injecting button');
      this.injectSidebarButton();
    } else {
      console.log('⏳ Editor not found, retrying...');
      setTimeout(checkEditor, 1000);
    }
  };
  
  checkEditor();
}
```

## 🔍 调试技巧

### 1. 使用断点调试
```javascript
// 在关键位置添加断点
async generateStory() {
  debugger; // 浏览器会在此处暂停
  const prompt = document.getElementById('story-prompt').value.trim();
  // 继续执行...
}
```

### 2. 网络请求调试
```javascript
// 监控API调用
const originalFetch = window.fetch;
window.fetch = function(...args) {
  console.log('🌐 API Call:', args[0]);
  return originalFetch.apply(this, args);
};
```

### 3. 性能监控
```javascript
// 添加性能计时
async generateStory() {
  const startTime = performance.now();
  console.time('Story Generation');
  
  try {
    // 原有代码...
  } finally {
    const endTime = performance.now();
    console.timeEnd('Story Generation');
    console.log(`⏱️ Generation took ${endTime - startTime}ms`);
  }
}
```

## 📊 调试工具推荐

### 1. Chrome DevTools
- **Elements**: 检查DOM结构
- **Console**: 查看日志和错误
- **Sources**: 设置断点和调试代码
- **Network**: 监控网络请求
- **Application**: 查看存储和权限

### 2. 扩展专用调试
- **chrome://extensions/**: 扩展管理
- **chrome://extensions-internals/**: 扩展详细信息
- **chrome://settings/content**: 权限设置

### 3. 第三方工具
```bash
# 使用Chrome扩展开发工具
npm install -g chrome-extension-cli
```

## 🚨 调试清单

### 安装前检查
- [ ] Chrome版本支持Chrome AI
- [ ] 已加入Chrome AI Early Preview Program
- [ ] 扩展权限配置正确

### 运行时检查
- [ ] 扩展已启用
- [ ] 在Google Docs页面中
- [ ] 控制台无错误信息
- [ ] AI API可用性检查

### 功能测试
- [ ] 侧边栏可以打开
- [ ] 故事生成功能正常
- [ ] 情节分析可以执行
- [ ] 语法检查工作正常

## 💡 调试最佳实践

1. **分层调试**: 从popup → content script → sidebar逐层调试
2. **日志记录**: 使用console.log记录关键步骤
3. **错误处理**: 添加try-catch捕获所有异常
4. **用户反馈**: 提供清晰的错误提示信息
5. **版本控制**: 记录每次调试的修改

## 🔧 快速调试命令

```javascript
// 在控制台中快速测试
// 检查扩展状态
console.log('Extension loaded:', !!window.storyAssistant);

// 检查AI API
console.log('APIs available:', {
  Writer: 'Writer' in self,
  Rewriter: 'Rewriter' in self,
  Summarizer: 'Summarizer' in self,
  Proofreader: 'Proofreader' in self
});

// 检查Google Docs编辑器
console.log('Editor found:', !!document.querySelector('[contenteditable="true"]'));
```
