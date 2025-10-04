# 🔍 Proofreader API 注册指南

## 问题说明

根据您的控制台输出，Proofreader API需要单独注册Chrome源试用才能使用：

```
proofreader allowed: false
All permissions allowed: false
```

## 🚀 注册步骤

### 第一步：访问Chrome源试用页面

1. 打开浏览器，访问：https://developer.chrome.com/origintrials
2. 登录您的Google账户

### 第二步：注册Proofreader API

1. 在源试用页面找到"Proofreader API"
2. 点击"注册"按钮
3. 填写注册表单：

**表单填写说明：**
- **Web来源**: 输入 `chrome-extension://YOUR_EXTENSION_ID`
  - 获取扩展ID：访问 `chrome://extensions/`，找到您的扩展，复制ID
  - 或者使用 `https://docs.google.com` (如果要在Google Docs中使用)
- **联系人邮箱**: 您的邮箱地址
- **用例说明**: "文字游戏故事助手 - 语法检查和写作辅助"

### 第三步：获取令牌

1. 提交表单后，系统会生成一个令牌
2. 复制这个令牌（格式类似：`Ap2oLuhOYoApXgh7fMN2iOjjCZxoVjGbYqb2XiN7Y/kRvjl0SYTSNR87dWDtWqe6L32Bn4iRz+lK8xoQcIc/SA0AAABPeyJvcmlnaW4iOiJodHRwczovL2Nocm9tZS5kZXY6NDQzIiwiZmVhdHVyZSI6IkFJV3JpdGVyQVBJIiwiZXhwaXJ5IjoxNzY5NDcyMDAwfQ==`）

### 第四步：更新manifest.json

将获取的令牌添加到manifest.json中：

```json
{
  "manifest_version": 3,
  "name": "文字游戏故事助手",
  "version": "1.0.0",
  "description": "为文字游戏作者提供的AI辅助工具，支持故事生成、情节总结、重写和语法检查",
  "permissions": [
    "activeTab",
    "storage"
  ],
  "host_permissions": [
    "https://docs.google.com/*"
  ],
  "content_scripts": [
    {
      "matches": ["https://docs.google.com/*"],
      "js": ["content.js"],
      "css": ["content.css"],
      "run_at": "document_end"
    }
  ],
  "action": {
    "default_popup": "popup.html",
    "default_title": "文字游戏故事助手"
  },
  "web_accessible_resources": [
    {
      "resources": ["sidebar.html", "sidebar.css", "sidebar.js"],
      "matches": ["https://docs.google.com/*"]
    }
  ],
  "content_security_policy": {
    "extension_pages": "script-src 'self'; object-src 'self'"
  },
  "origin_trial_tokens": [
    {
      "origin": "https://docs.google.com",
      "token": "YOUR_ACTUAL_TOKEN_HERE"
    }
  ]
}
```

### 第五步：更新HTML文件

在sidebar.html中添加源试用令牌：

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>故事助手</title>
  <link rel="stylesheet" href="sidebar.css">
  <!-- 权限策略配置，允许使用Chrome AI API -->
  <meta http-equiv="Permissions-Policy" content="writer=*, rewriter=*, summarizer=*, proofreader=*">
  <!-- Proofreader API 源试用令牌 -->
  <meta http-equiv="origin-trial" content="YOUR_ACTUAL_TOKEN_HERE">
</head>
<body>
  <!-- 页面内容 -->
</body>
</html>
```

### 第六步：重新加载扩展

1. 访问 `chrome://extensions/`
2. 找到"文字游戏故事助手"扩展
3. 点击"重新加载"按钮
4. 刷新Google Docs页面

## 🔧 替代方案

如果无法立即获得Proofreader API令牌，您可以：

### 方案1：使用其他语法检查服务

修改sidebar.js，添加备用语法检查功能：

```javascript
async proofreadText() {
  // 如果Proofreader API不可用，使用备用方案
  if (!('Proofreader' in self)) {
    this.showStatus('proofread-status', 'Proofreader API不可用，使用基础检查...', 'loading');
    
    // 基础语法检查逻辑
    const text = await this.getDocumentContent();
    const issues = this.basicGrammarCheck(text);
    
    if (issues.length > 0) {
      this.showStatus('proofread-status', `发现 ${issues.length} 个潜在问题`, 'error');
      this.showBasicCorrections(issues);
    } else {
      this.showStatus('proofread-status', '基础检查未发现明显问题', 'success');
    }
    return;
  }
  
  // 原有的Proofreader API逻辑...
}
```

### 方案2：暂时禁用语法检查功能

在sidebar.html中隐藏语法检查面板：

```html
<!-- 语法检查面板 -->
<div class="panel" id="proofread-panel" style="display: none;">
  <h4>🔍 语法检查</h4>
  <p>Proofreader API需要单独注册源试用，暂时不可用。</p>
  <p>请按照PROOFREADER_SETUP.md指南注册后重新加载扩展。</p>
</div>
```

## 📞 获取帮助

如果注册过程中遇到问题：

1. **查看官方文档**: https://developer.chrome.com/docs/ai/proofreader-api
2. **Chrome开发者社区**: https://groups.google.com/a/chromium.org/g/blink-dev
3. **提交问题**: 在Chrome扩展开发论坛寻求帮助

## ⏰ 重要提醒

- 源试用令牌通常有有效期限制（通常为几个月）
- 令牌过期后需要重新申请
- 确保在正确的域名/扩展ID下注册令牌
- 重新加载扩展后需要刷新使用页面

## 🎉 验证成功

注册完成后，您应该看到：

```
proofreader allowed: true
All permissions allowed: true
```

此时Proofreader API就可以正常使用了！
