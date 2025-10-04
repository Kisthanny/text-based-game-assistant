/**
 * 文本检查模块 - 使用Proofreader API
 */

export class TextProofreader {
  constructor(sidebar) {
    this.sidebar = sidebar;
    this.proofreader = null;
  }

  /**
   * 检查文本语法
   */
  async proofreadText() {
    // 首先检查Proofreader API是否可用
    if (!('Proofreader' in self)) {
      this.sidebar.showStatus('proofread-status', 'Proofreader API不可用，需要单独注册源试用', 'error');
      return;
    }
    
    console.log('🔍 Starting proofreading with Proofreader API...');

    const scope = document.querySelector('input[name="proofread-scope"]:checked').value;
    const includeTypes = document.getElementById('include-corrections').checked;
    const includeExplanations = document.getElementById('include-explanations').checked;
    
    this.sidebar.showStatus('proofread-status', '正在检查语法...', 'loading');

    try {
      // 获取要检查的文本
      let textToCheck = '';
      
      switch (scope) {
        case 'full':
          textToCheck = await this.sidebar.getDocumentContent();
          break;
        case 'selection':
          textToCheck = await this.sidebar.getSelectedText();
          break;
        case 'paragraph':
          textToCheck = await this.sidebar.getCurrentParagraph();
          break;
      }

      if (!textToCheck.trim()) {
        this.sidebar.showStatus('proofread-status', '没有找到要检查的文本', 'error');
        return;
      }

      console.log('Creating Proofreader with options:', {
        includeCorrectionTypes: includeTypes,
        includeCorrectionExplanations: includeExplanations,
        expectedInputLanguagues: ['en'],
        correctionExplanationLanguage: 'en'
      });

      // 创建Proofreader实例
      this.proofreader = await Proofreader.create({
        includeCorrectionTypes: includeTypes,
        includeCorrectionExplanations: includeExplanations,
        expectedInputLanguagues: ['en'],
        correctionExplanationLanguage: 'en'
      });

      console.log('Proofreader created successfully, starting proofreading...');

      // 执行语法检查
      const { correctedInput, corrections } = await this.proofreader.proofread(textToCheck);
      
      console.log('Proofreading completed, corrections found:', corrections ? corrections.length : 0);
      
      if (corrections && corrections.length > 0) {
        this.sidebar.showStatus('proofread-status', `发现 ${corrections.length} 个问题`, 'error');
        this.highlightErrors(corrections);
        
        // 显示修正建议
        this.showCorrectionSuggestions(corrections, correctedInput);
      } else {
        this.sidebar.showStatus('proofread-status', '未发现语法错误', 'success');
      }
      
    } catch (error) {
      console.error('语法检查失败:', error);
      let errorMessage = error.message;
      
      if (error.message.includes('Permission Policy')) {
        errorMessage = '权限策略错误：Proofreader API需要单独注册源试用';
      } else if (error.message.includes('not supported')) {
        errorMessage = 'Proofreader API不支持：请注册Chrome源试用';
      } else if (error.message.includes('Access denied')) {
        errorMessage = '访问被拒绝：需要注册Proofreader API源试用令牌';
      }
      
      this.sidebar.showStatus('proofread-status', `检查失败: ${errorMessage}`, 'error');
    }
  }

  /**
   * 高亮显示错误
   */
  highlightErrors(corrections) {
    window.parent.postMessage({ 
      action: 'highlightErrors', 
      corrections: corrections 
    }, '*');
  }

  /**
   * 显示修正建议
   */
  showCorrectionSuggestions(corrections, correctedText) {
    // 创建修正建议面板
    const suggestionsDiv = document.createElement('div');
    suggestionsDiv.className = 'correction-suggestions';
    suggestionsDiv.innerHTML = `
      <h5>修正建议:</h5>
      <div class="suggestions-list">
        ${corrections.map((correction, index) => `
          <div class="suggestion-item">
            <strong>${correction.type || '其他'}:</strong>
            ${correction.explanation || ''}
            <br>
            <small>建议: ${correction.correction || '[删除此词]'}</small>
          </div>
        `).join('')}
      </div>
      <button class="primary-btn" onclick="window.applyCorrections('${correctedText.replace(/'/g, "\\'")}')">应用修正</button>
    `;

    const proofreadPanel = document.getElementById('proofread-panel');
    const existingSuggestions = proofreadPanel.querySelector('.correction-suggestions');
    if (existingSuggestions) {
      existingSuggestions.remove();
    }
    
    proofreadPanel.appendChild(suggestionsDiv);
  }

  /**
   * 应用修正
   */
  applyCorrections(correctedText) {
    window.parent.postMessage({ 
      action: 'replaceText', 
      text: correctedText 
    }, '*');
    
    // 移除建议面板
    const suggestions = document.querySelector('.correction-suggestions');
    if (suggestions) {
      suggestions.remove();
    }
    
    this.sidebar.showStatus('proofread-status', '修正已应用', 'success');
  }

  /**
   * 测试Proofreader API
   */
  async testProofreaderAPI() {
    if (!('Proofreader' in self)) {
      console.log('❌ Proofreader API not available');
      return false;
    }

    try {
      console.log('🧪 Testing Proofreader API...');
      
      // 尝试创建一个简单的Proofreader实例
      const testProofreader = await Proofreader.create({
        includeCorrectionTypes: false,
        includeCorrectionExplanations: false,
        expectedInputLanguagues: ['en'],
        correctionExplanationLanguage: 'en'
      });

      console.log('✅ Proofreader API test successful - instance created');
      
      // 测试简单的proofread调用
      const testResult = await testProofreader.proofread("This is a test sentence.");
      console.log('✅ Proofreader API test successful - proofread method works');
      
      testProofreader.destroy();
      return true;
      
    } catch (error) {
      console.error('❌ Proofreader API test failed:', error);
      return false;
    }
  }

  /**
   * 清理资源
   */
  destroy() {
    if (this.proofreader) {
      this.proofreader.destroy();
      this.proofreader = null;
    }
  }
}
