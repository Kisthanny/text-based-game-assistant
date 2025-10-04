# 模块化代码结构说明

## 📁 文件夹结构

```
modules/
├── generation/          # 生成模块
│   └── StoryGenerator.js    # Writer API - 故事生成
├── analysis/            # 分析模块  
│   └── PlotAnalyzer.js      # Summarizer API - 情节分析
├── rewriting/           # 重写模块
│   └── PlotRewriter.js      # Rewriter API - 情节重写
├── proofreading/        # 检查模块
│   └── TextProofreader.js   # Proofreader API - 语法检查
└── utils/               # 工具模块
    ├── ClipboardUtils.js    # 剪贴板操作
    ├── APIChecker.js        # API检查和权限验证
    └── DocumentUtils.js     # 文档操作
```

## 🎯 模块职责

### 生成模块 (generation/)
- **StoryGenerator.js**: 负责使用Writer API生成故事
  - 流式生成故事
  - 实时显示生成进度
  - 管理故事状态

### 分析模块 (analysis/)
- **PlotAnalyzer.js**: 负责使用Summarizer API分析情节
  - 解析故事为情节节点
  - 渲染情节树
  - 管理情节选择

### 重写模块 (rewriting/)
- **PlotRewriter.js**: 负责使用Rewriter API重写情节
  - 流式重写情节
  - 显示重写进度
  - 更新情节内容

### 检查模块 (proofreading/)
- **TextProofreader.js**: 负责使用Proofreader API检查语法
  - 语法检查
  - 错误高亮
  - 修正建议

### 工具模块 (utils/)
- **ClipboardUtils.js**: 剪贴板操作工具
- **APIChecker.js**: API可用性检查和权限验证
- **DocumentUtils.js**: 文档内容获取和操作

## 🔄 模块间通信

各模块通过主控制器 `StoryAssistantSidebar` 进行通信：

```javascript
// 主控制器初始化各模块
this.generator = new StoryGenerator(this);
this.analyzer = new PlotAnalyzer(this);
this.rewriter = new PlotRewriter(this);
this.proofreader = new TextProofreader(this);
```

## 📊 代码行数对比

| 文件 | 重构前 | 重构后 | 减少 |
|------|--------|--------|------|
| sidebar.js | 952行 | 156行 | 796行 (-84%) |
| 总计 | 952行 | 156+模块代码 | 更易维护 |

## 🚀 优势

1. **模块化**: 每个功能独立，易于维护
2. **可复用**: 模块可在其他项目中复用
3. **易测试**: 每个模块可独立测试
4. **易扩展**: 新功能可作为新模块添加
5. **代码清晰**: 职责分明，代码更易理解

## 🔧 使用方式

```javascript
// 导入模块
import { StoryGenerator } from './modules/generation/StoryGenerator.js';

// 使用模块
const generator = new StoryGenerator(sidebar);
await generator.generateStory();
```
