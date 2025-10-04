document.addEventListener('DOMContentLoaded', async () => {
  console.log('🔧 Popup loaded');
  
  const openSidebarBtn = document.getElementById('openSidebar');
  const status = document.getElementById('status');
  
  // 检查当前标签页是否为Google Docs
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  console.log('Current tab:', tab.url);
  
  if (tab.url && tab.url.includes('docs.google.com')) {
    console.log('✅ Google Docs page detected');
    status.textContent = '准备就绪';
    openSidebarBtn.disabled = false;
  } else {
    console.log('❌ Not a Google Docs page');
    status.textContent = '请在Google Docs中打开文档';
    openSidebarBtn.disabled = true;
  }
  
  openSidebarBtn.addEventListener('click', async () => {
    console.log('📂 Opening sidebar...');
    try {
      // 向content script发送消息打开侧边栏
      await chrome.tabs.sendMessage(tab.id, { action: 'openSidebar' });
      console.log('✅ Sidebar opened successfully');
      window.close(); // 关闭popup
    } catch (error) {
      console.error('❌ Failed to open sidebar:', error);
      status.textContent = '打开失败，请刷新页面重试';
    }
  });
});
