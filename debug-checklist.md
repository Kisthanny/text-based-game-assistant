# 🔧 调试检查清单

## 📋 安装前检查

### 浏览器环境
- [ ] Chrome浏览器版本 ≥ 120
- [ ] 已加入Chrome AI Early Preview Program
- [ ] 开发者模式已启用
- [ ] 扩展权限配置正确

### 扩展安装
- [ ] manifest.json语法正确
- [ ] 所有文件路径正确
- [ ] 扩展成功加载无错误
- [ ] 扩展图标显示正常

## 🔍 运行时检查

### 基础环境
```javascript
// 在控制台中运行
debugHelper.fullSystemCheck();
```

### 页面环境
- [ ] 在Google Docs页面中
- [ ] 文档编辑器已加载
- [ ] 控制台无JavaScript错误
- [ ] 网络连接正常

### 扩展状态
- [ ] Content script已注入
- [ ] 工具栏按钮显示
- [ ] 侧边栏可以打开
- [ ] 消息通信正常

## 🤖 AI API检查

### API可用性
```javascript
// 检查所有AI API
debugHelper.checkAIAPIs();
```

- [ ] Writer API可用
- [ ] Rewriter API可用
- [ ] Summarizer API可用
- [ ] Proofreader API可用

### API功能测试
- [ ] 故事生成功能正常
- [ ] 情节分析可以执行
- [ ] 情节重写工作正常
- [ ] 语法检查功能正常

## 🐛 常见问题排查

### 扩展无法加载
1. 检查manifest.json语法
2. 确认所有文件存在
3. 重新加载扩展
4. 检查Chrome版本

### AI功能不可用
1. 确认Chrome AI Early Preview Program
2. 检查浏览器版本
3. 重启浏览器
4. 清除浏览器缓存

### 侧边栏无法打开
1. 检查Google Docs页面加载状态
2. 刷新页面重试
3. 检查扩展权限
4. 查看控制台错误

### 消息通信失败
1. 检查content script注入
2. 确认iframe加载
3. 验证消息格式
4. 检查跨域设置

## 🔧 调试步骤

### 第一步：基础检查
```bash
# 1. 打开Chrome开发者工具
F12

# 2. 检查Console错误
# 3. 检查Network请求
# 4. 检查Application权限
```

### 第二步：扩展调试
```bash
# 1. 访问 chrome://extensions/
# 2. 点击"检查视图"
# 3. 查看扩展控制台
# 4. 检查权限状态
```

### 第三步：功能测试
```javascript
// 在Google Docs页面控制台运行
debugHelper.fullSystemCheck();

// 测试具体功能
window.storyAssistant.openSidebar();
```

### 第四步：问题修复
```javascript
// 如果发现问题，尝试快速修复
debugHelper.quickFix();

// 重新加载扩展
chrome.runtime.reload();
```

## 📊 调试输出示例

### 正常状态输出
```
🚀 StoryAssistant initialized
📝 Setting up event listeners
🔍 Looking for Google Docs editor...
✅ Editor found, injecting sidebar button
🎨 StoryAssistantSidebar initialized
🔍 Checking AI API availability...
✅ All APIs available: {Writer: true, Rewriter: true, Summarizer: true, Proofreader: true}
```

### 错误状态输出
```
❌ Writer not available
❌ Failed to open sidebar: Error: Could not establish connection
❌ Editor not found, retrying in 1s...
⚠️ Writer API 不可用，请确保使用支持Chrome AI的浏览器
```

## 🚨 紧急修复

### 扩展完全无法工作
1. 卸载并重新安装扩展
2. 清除浏览器缓存和Cookie
3. 重启Chrome浏览器
4. 检查系统权限设置

### AI功能全部失效
1. 重新加入Chrome AI Early Preview Program
2. 更新Chrome到最新版本
3. 检查网络连接
4. 联系Chrome AI支持

### 侧边栏无法显示
1. 检查CSS样式冲突
2. 确认iframe加载正常
3. 验证HTML结构
4. 检查JavaScript错误

## 💡 调试技巧

1. **分层调试**: 从popup → content → sidebar逐层检查
2. **日志记录**: 使用console.log记录关键步骤
3. **断点调试**: 在关键位置设置断点
4. **性能监控**: 使用performance.now()计时
5. **错误捕获**: 添加try-catch处理异常

## 📞 获取帮助

如果问题无法解决：
1. 收集完整的错误日志
2. 记录复现步骤
3. 检查Chrome版本和系统环境
4. 查看Chrome AI官方文档
5. 提交Issue到项目仓库
