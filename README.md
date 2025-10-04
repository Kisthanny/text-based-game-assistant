# 📚 文字游戏故事助手 Chrome 扩展

这是一个专为文字游戏作者设计的Google Docs Chrome扩展，集成了Chrome内置的AI功能，提供智能故事创作辅助。

## ✨ 功能特性

### 1. 🤖 AI故事生成
- 使用Chrome内置Writer API根据用户提示生成完整故事
- 支持多种故事风格：正式、随意、幽默、戏剧性
- 支持不同长度：短篇、中篇、长篇
- 流式生成，实时显示创作过程

### 2. 🌳 智能情节分析
- 使用Chrome内置Summarization API分析故事结构
- 将故事自动分解为情节对象
- 树状结构展示情节分支和层次关系
- 支持情节的增删改查

### 3. ✏️ 情节重写功能
- 使用Chrome内置Rewriter API单独重写选定情节
- 保持故事整体连贯性
- 支持不同重写风格
- 实时预览重写效果

### 4. 🔍 智能语法检查
- 使用Chrome内置Proofreader API检查写作错误
- 支持全篇检查、选中文本检查、当前段落检查
- 错误类型分类：拼写、语法、标点、大小写等
- 提供修正建议和解释
- 可视化错误高亮显示

## 🚀 安装和使用

### 系统要求
- Chrome浏览器（支持Chrome AI功能的版本）
- 需要加入Chrome AI Early Preview Program

### 权限设置

在使用扩展之前，需要启用以下Chrome标志：

1. 访问Chrome设置页面：`chrome://flags/`

2. 启用以下四个标志（设置为Enabled）：
   - `chrome://flags/#prompt-api-for-gemini-nano-multimodal-input`
   - `chrome://flags/#writer-api-for-gemini-nano`
   - `chrome://flags/#rewriter-api-for-gemini-nano`
   - `chrome://flags/#proofreader-api-for-gemini-nano`

3. 启用设备内部页面：
   - `chrome://on-device-internals`

4. 重启Chrome浏览器使设置生效

### 安装步骤
1. 下载或克隆此项目到本地
2. 打开Chrome浏览器，访问 `chrome://extensions/`
3. 开启"开发者模式"
4. 点击"加载已解压的扩展程序"
5. 选择项目文件夹

### 使用方法
1. 在Google Docs中打开或创建文档
2. 点击浏览器工具栏中的扩展图标，或点击文档工具栏中的📚按钮
3. 在右侧面板中选择相应功能：
   - **生成标签**：输入故事提示，选择风格和长度，点击生成
   - **分析标签**：分析当前文档内容，生成情节树
   - **重写标签**：选择要重写的情节，应用不同风格
   - **检查标签**：选择检查范围，执行语法检查

## 🛠️ 技术实现

### 架构设计
```
Chrome Extension
├── manifest.json          # 扩展配置文件
├── popup.html/js          # 扩展弹窗界面
├── content.js/css         # 内容脚本，注入到Google Docs
├── sidebar.html/css/js    # 侧边栏功能界面
├── modules/               # 模块化功能代码
│   ├── generation/        # 故事生成模块
│   ├── analysis/          # 情节分析模块
│   ├── rewriting/         # 情节重写模块
│   ├── proofreading/      # 语法检查模块
│   └── utils/             # 工具模块
├── api-test.html          # API测试页面
├── debug-*.md            # 调试指南
└── README.md              # 说明文档
```

### Chrome AI API集成
- **Writer API**: 故事生成和创作
- **Rewriter API**: 内容重写和优化
- **Summarization API**: 情节分析和总结
- **Proofreader API**: 语法检查和错误修正

### 关键技术
- Chrome Extension Manifest V3
- Content Script与页面通信
- iframe跨域通信
- Google Docs DOM操作
- CSS高亮和样式注入

## 📁 文件结构
```
chrom-built-in-ai/
├── manifest.json          # 扩展配置
├── popup.html             # 弹窗页面
├── popup.js               # 弹窗逻辑
├── content.js             # 内容脚本
├── content.css            # 内容样式
├── sidebar.html           # 侧边栏页面
├── sidebar.css            # 侧边栏样式
├── sidebar.js             # 侧边栏主控制器
├── api-test.html          # API测试页面
├── permissions-check.js   # 权限检查脚本
├── debug-helper.js        # 调试辅助脚本
├── debug-guide.md         # 调试指南
├── debug-checklist.md     # 调试检查清单
├── INSTALL.md             # 安装指南
├── PROOFREADER_SETUP.md   # Proofreader API设置指南
├── README.md              # 项目说明
└── modules/               # 模块化代码
    ├── generation/        # 故事生成模块
    │   └── StoryGenerator.js
    ├── analysis/          # 情节分析模块
    │   └── PlotAnalyzer.js
    ├── rewriting/         # 情节重写模块
    │   └── PlotRewriter.js
    ├── proofreading/      # 语法检查模块
    │   └── TextProofreader.js
    ├── utils/             # 工具模块
    │   ├── ClipboardUtils.js
    │   ├── APIChecker.js
    │   └── DocumentUtils.js
    └── README.md          # 模块说明
```

## 🔧 开发说明

### 开发环境
- 现代Chrome浏览器
- 支持Chrome AI Early Preview Program
- 基本的HTML/CSS/JavaScript知识

### 调试方法
1. 打开Chrome开发者工具
2. 在扩展管理页面点击"检查视图"
3. 查看Console输出和Network请求
4. 使用Chrome DevTools调试Content Script

### 常见问题
1. **AI API不可用**：确保浏览器支持Chrome AI功能
2. **侧边栏无法打开**：检查Google Docs页面是否完全加载
3. **权限错误**：确保扩展有访问Google Docs的权限

## 🤝 贡献指南

欢迎提交Issue和Pull Request来改进这个项目！

### 开发流程
1. Fork项目
2. 创建功能分支
3. 提交更改
4. 创建Pull Request

## 📄 许可证

本项目采用MIT许可证，详见LICENSE文件。

## 🙏 致谢

感谢Chrome AI团队提供的强大API支持，以及参考示例中的优秀实现。