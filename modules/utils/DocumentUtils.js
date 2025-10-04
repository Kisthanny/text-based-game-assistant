/**
 * 文档操作工具模块
 */

export class DocumentUtils {
  /**
   * 获取文档内容
   */
  static async getDocumentContent() {
    // 通过postMessage与content script通信获取文档内容
    return new Promise((resolve) => {
      window.parent.postMessage({ action: 'getDocumentContent' }, '*');
      
      const handleMessage = (event) => {
        if (event.data.action === 'documentContent') {
          window.removeEventListener('message', handleMessage);
          resolve(event.data.content);
        }
      };
      
      window.addEventListener('message', handleMessage);
    });
  }

  /**
   * 获取选中的文本
   */
  static async getSelectedText() {
    return new Promise((resolve) => {
      window.parent.postMessage({ action: 'getSelectedText' }, '*');
      
      const handleMessage = (event) => {
        if (event.data.action === 'selectedText') {
          window.removeEventListener('message', handleMessage);
          resolve(event.data.text);
        }
      };
      
      window.addEventListener('message', handleMessage);
    });
  }

  /**
   * 获取当前段落
   */
  static async getCurrentParagraph() {
    return new Promise((resolve) => {
      window.parent.postMessage({ action: 'getCurrentParagraph' }, '*');
      
      const handleMessage = (event) => {
        if (event.data.action === 'currentParagraph') {
          window.removeEventListener('message', handleMessage);
          resolve(event.data.text);
        }
      };
      
      window.addEventListener('message', handleMessage);
    });
  }

  /**
   * 高亮显示错误
   */
  static highlightErrors(corrections) {
    window.parent.postMessage({ 
      action: 'highlightErrors', 
      corrections: corrections 
    }, '*');
  }

  /**
   * 替换文档内容
   */
  static replaceDocumentContent(text) {
    window.parent.postMessage({ 
      action: 'replaceText', 
      text: text 
    }, '*');
  }
}
