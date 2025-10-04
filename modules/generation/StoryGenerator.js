/**
 * 故事生成模块 - 使用Writer API
 */

export class StoryGenerator {
  constructor(sidebar) {
    this.sidebar = sidebar;
    this.writer = null;
    this.currentStory = '';
  }

  /**
   * 生成故事
   */
  async generateStory() {
    const prompt = document.getElementById('story-prompt').value.trim();
    if (!prompt) {
      this.sidebar.showStatus('story-generation-status', '请输入故事提示', 'error');
      return;
    }

    // 检查权限策略
    if (!this.sidebar.checkPermissionsPolicy()) {
      this.sidebar.showStatus('story-generation-status', '权限策略未正确配置，请检查扩展设置', 'error');
      return;
    }

    this.sidebar.showStatus('story-generation-status', '正在生成故事...', 'loading');
    
    try {
      // 创建Writer实例，使用正确的参数
      const tone = document.getElementById('story-tone').value;
      const length = document.getElementById('story-length').value;
      const outputLanguage = document.getElementById('story-language').value;
      
      console.log('Creating Writer with options:', { tone, length, format: 'plain-text', outputLanguage });
      
      this.writer = await Writer.create({
        tone: tone,
        length: length,
        format: 'plain-text',
        outputLanguage: outputLanguage  // 使用用户选择的语言
      });

      console.log('Writer created successfully, starting streaming...');

      // 使用流式输出生成故事
      const stream = this.writer.writeStreaming(prompt);
      let fullResponse = '';
      
      // 显示流式输出状态
      this.sidebar.showStatus('story-generation-status', '正在流式生成故事...', 'loading');
      
      // 显示预览区域并开始流式显示
      this.startStreamingDisplay();
      
      for await (const chunk of stream) {
        // 在Chrome稳定版中，writer总是返回完整文本
        // 在Chrome Canary中，只返回新生成的内容
        fullResponse = 'Writer' in self ? fullResponse + chunk : chunk;
        console.log('Received chunk:', chunk.length, 'characters');
        console.log('Current full response:', fullResponse.substring(0, 100) + '...');
        
        // 实时更新预览内容
        this.updateStreamingContent(fullResponse);
      }

      console.log('Story generation completed, total length:', fullResponse.length);
      console.log('Generated story content:', fullResponse);
      
      this.currentStory = fullResponse;
      this.sidebar.showStatus('story-generation-status', '故事生成完成！', 'success');
      
      // 结束流式显示
      this.endStreamingDisplay();
      
      // 自动复制到剪贴板
      this.sidebar.copyStoryToClipboard();
      
    } catch (error) {
      console.error('故事生成失败:', error);
      let errorMessage = error.message;
      
      if (error.message.includes('Permission Policy')) {
        errorMessage = '权限策略错误：请确保已正确配置Chrome AI权限';
      } else if (error.message.includes('not supported')) {
        errorMessage = 'API不支持：请确保已加入Chrome AI Early Preview Program';
      }
      
      this.sidebar.showStatus('story-generation-status', `生成失败: ${errorMessage}`, 'error');
    }
  }

  /**
   * 开始流式显示
   */
  startStreamingDisplay() {
    const preview = document.getElementById('story-preview');
    const content = document.querySelector('.preview-content');
    
    // 显示预览区域
    preview.style.display = 'block';
    
    // 清空内容并添加光标效果
    content.innerHTML = '<span class="streaming-cursor">|</span>';
    
    // 添加流式显示样式
    content.classList.add('streaming');
    
    console.log('Streaming display started');
  }

  /**
   * 更新流式内容 - 直接显示
   */
  updateStreamingContent(text) {
    const content = document.querySelector('.preview-content');
    
    // 移除光标
    const cursor = content.querySelector('.streaming-cursor');
    if (cursor) {
      cursor.remove();
    }
    
    // 直接显示所有内容
    content.textContent = text;
    
    // 添加光标效果
    content.innerHTML += '<span class="streaming-cursor">|</span>';
    
    // 滚动到底部
    content.scrollTop = content.scrollHeight;
  }

  /**
   * 结束流式显示
   */
  endStreamingDisplay() {
    const content = document.querySelector('.preview-content');
    
    // 移除流式样式和光标
    content.classList.remove('streaming');
    const cursor = content.querySelector('.streaming-cursor');
    if (cursor) {
      cursor.remove();
    }
    
    console.log('Streaming display ended');
  }

  /**
   * 获取当前故事
   */
  getCurrentStory() {
    return this.currentStory;
  }

  /**
   * 设置当前故事
   */
  setCurrentStory(story) {
    this.currentStory = story;
  }

  /**
   * 清理资源
   */
  destroy() {
    if (this.writer) {
      this.writer.destroy();
      this.writer = null;
    }
  }
}
