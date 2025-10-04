/**
 * 剪贴板工具模块
 */

export class ClipboardUtils {
  /**
   * 通用复制到剪贴板函数
   */
  static async copyToClipboard(text, statusElementId, successMessage, buttonId = null, showStatus = null) {
    console.log('Copying to clipboard:', text.substring(0, 50) + '...');
    
    try {
      // 方法1：使用现代Clipboard API
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        console.log('Text copied to clipboard successfully via Clipboard API');
      } else {
        await this.copyToClipboardFallback(text);
        console.log('Text copied to clipboard successfully via fallback method');
      }
      
      // 更新状态显示
      if (showStatus) {
        showStatus(statusElementId, successMessage, 'success');
      }
      
      // 更新按钮文本（如果提供了按钮ID）
      if (buttonId) {
        this.updateCopyButton(buttonId);
      }
      
    } catch (error) {
      console.error('All copy methods failed:', error);
      if (showStatus) {
        showStatus(statusElementId, '复制失败，请手动复制', 'error');
      }
    }
  }

  /**
   * 备用复制方法
   */
  static async copyToClipboardFallback(text) {
    return new Promise((resolve, reject) => {
      // 创建一个临时的textarea元素
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.left = '-999999px';
      textarea.style.top = '-999999px';
      document.body.appendChild(textarea);
      
      // 选中文本
      textarea.focus();
      textarea.select();
      
      try {
        // 使用execCommand复制
        const successful = document.execCommand('copy');
        document.body.removeChild(textarea);
        
        if (successful) {
          resolve();
        } else {
          reject(new Error('execCommand copy failed'));
        }
      } catch (error) {
        document.body.removeChild(textarea);
        reject(error);
      }
    });
  }

  /**
   * 更新复制按钮状态
   */
  static updateCopyButton(buttonId) {
    const copyBtn = document.getElementById(buttonId);
    if (copyBtn) {
      const originalText = copyBtn.textContent;
      copyBtn.textContent = '已复制！';
      copyBtn.style.background = '#137333';
      
      // 2秒后恢复按钮
      setTimeout(() => {
        copyBtn.textContent = originalText;
        copyBtn.style.background = '#1a73e8';
      }, 2000);
    }
  }
}
