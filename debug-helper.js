/**
 * 调试助手脚本 - 在控制台中运行以检查扩展状态
 * 使用方法：在Google Docs页面控制台中粘贴并运行此代码
 */

// 检查扩展是否已加载
function checkExtensionStatus() {
  console.log('🔍 检查扩展状态...');
  
  const status = {
    '扩展已加载': !!window.storyAssistant,
    '当前页面': window.location.href,
    '是否Google Docs': window.location.href.includes('docs.google.com'),
    '文档状态': document.readyState,
    '编辑器元素': !!document.querySelector('[contenteditable="true"]')
  };
  
  console.table(status);
  return status;
}

// 检查Chrome AI API可用性
function checkAIAPIs() {
  console.log('🤖 检查Chrome AI API...');
  
  const apis = {
    'Writer API': 'Writer' in self,
    'Rewriter API': 'Rewriter' in self,
    'Summarizer API': 'Summarizer' in self,
    'Proofreader API': 'Proofreader' in self
  };
  
  console.table(apis);
  
  const allAvailable = Object.values(apis).every(Boolean);
  console.log(allAvailable ? '✅ 所有API可用' : '❌ 部分API不可用');
  
  return apis;
}

// 检查扩展元素
function checkExtensionElements() {
  console.log('🎨 检查扩展元素...');
  
  const elements = {
    '侧边栏': !!document.getElementById('story-assistant-sidebar'),
    '工具栏按钮': !!document.getElementById('story-assistant-btn'),
    'iframe': !!document.querySelector('#story-assistant-sidebar iframe')
  };
  
  console.table(elements);
  return elements;
}

// 测试消息通信
function testMessageCommunication() {
  console.log('📨 测试消息通信...');
  
  if (window.storyAssistant) {
    console.log('✅ Content script已加载');
    
    // 测试获取文档内容
    const content = window.storyAssistant.getDocumentContent();
    console.log('文档内容长度:', content.length);
    console.log('文档内容预览:', content.substring(0, 100) + '...');
    
    return {
      '通信正常': true,
      '文档内容长度': content.length
    };
  } else {
    console.log('❌ Content script未加载');
    return { '通信正常': false };
  }
}

// 完整的系统检查
function fullSystemCheck() {
  console.log('🚀 开始完整系统检查...');
  console.log('='.repeat(50));
  
  const results = {
    extension: checkExtensionStatus(),
    apis: checkAIAPIs(),
    elements: checkExtensionElements(),
    communication: testMessageCommunication()
  };
  
  console.log('='.repeat(50));
  console.log('📊 检查完成');
  
  return results;
}

// 快速修复常见问题
function quickFix() {
  console.log('🔧 尝试快速修复...');
  
  // 重新初始化扩展
  if (window.storyAssistant) {
    console.log('重新初始化扩展...');
    window.storyAssistant.init();
  }
  
  // 检查并重新注入按钮
  if (window.storyAssistant && !document.getElementById('story-assistant-btn')) {
    console.log('重新注入工具栏按钮...');
    window.storyAssistant.injectSidebarButton();
  }
  
  console.log('✅ 快速修复完成');
}

// 导出到全局作用域
window.debugHelper = {
  checkExtensionStatus,
  checkAIAPIs,
  checkExtensionElements,
  testMessageCommunication,
  fullSystemCheck,
  quickFix
};

console.log('🛠️ 调试助手已加载！');
console.log('使用方法：');
console.log('- debugHelper.fullSystemCheck() - 完整系统检查');
console.log('- debugHelper.checkExtensionStatus() - 检查扩展状态');
console.log('- debugHelper.checkAIAPIs() - 检查AI API');
console.log('- debugHelper.quickFix() - 快速修复');

// 自动运行完整检查
console.log('🚀 自动运行系统检查...');
fullSystemCheck();
