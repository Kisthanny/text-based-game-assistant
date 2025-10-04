# 📚 文字游戏故事助手 - 安装指南

## 🎯 快速开始

### 第一步：检查系统要求
- ✅ Chrome浏览器（最新版本）
- ✅ 已加入Chrome AI Early Preview Program
- ✅ 可以访问Google Docs

### 第二步：安装扩展
1. 下载项目文件到本地
2. 打开Chrome浏览器
3. 地址栏输入：`chrome://extensions/`
4. 开启右上角的"开发者模式"
5. 点击"加载已解压的扩展程序"
6. 选择项目文件夹
7. 确认扩展已安装并启用

### 第三步：开始使用
1. 访问 [Google Docs](https://docs.google.com)
2. 打开或创建一个文档
3. 点击浏览器工具栏中的📚图标
4. 或点击文档工具栏中的📚按钮
5. 开始使用AI故事助手！

## 🔧 故障排除

### 问题：扩展图标显示灰色
**解决方案**：
- 确保在Google Docs页面中使用
- 刷新页面重试
- 检查扩展是否已启用

### 问题：AI功能不可用
**解决方案**：
- 确认已加入Chrome AI Early Preview Program
- 检查浏览器版本是否为最新
- 重启浏览器

### 问题：Writer/Rewriter API错误
**常见错误**：`Failed to execute 'create' on 'Writer': Failed to read the 'tone' property`
**解决方案**：
- 确保tone参数只使用：`neutral`、`formal`、`casual`
- 不要使用`dramatic`、`humorous`等无效值
- 参考[官方文档](https://developer.chrome.com/docs/ai/writer-api?hl=zh-cn#api_functions)

### 问题：权限策略错误
**常见错误**：`Access denied because the Permission Policy is not enabled`
**解决方案**：
1. 重新加载扩展（在chrome://extensions/页面点击"重新加载"）
2. 确保在Google Docs页面中使用扩展
3. 检查Chrome版本是否支持Chrome AI
4. 确认已加入Chrome AI Early Preview Program
5. 如果问题持续，尝试重启Chrome浏览器

### 问题：Proofreader API不可用
**常见错误**：`proofreader allowed: false`
**解决方案**：
Proofreader API需要单独注册Chrome源试用，请按照以下步骤操作：
1. 访问 [Chrome源试用页面](https://developer.chrome.com/origintrials)
2. 注册Proofreader API试用
3. 获取令牌并更新manifest.json
4. 在sidebar.html中添加源试用令牌
5. 重新加载扩展
6. 详细步骤请参考 `PROOFREADER_SETUP.md` 文件

### 问题：侧边栏无法打开
**解决方案**：
- 确保文档完全加载
- 尝试刷新页面
- 检查是否有其他扩展冲突

### 问题：API参数错误
**解决方案**：
- 使用`api-test.html`文件测试API功能
- 检查控制台错误信息
- 确认API参数符合官方规范

## 📞 获取帮助

如果遇到问题，请：
1. 查看浏览器控制台错误信息
2. 检查扩展权限设置
3. 参考README.md中的详细说明

## 🎉 享受创作！

现在您可以开始使用AI辅助进行故事创作了！
