<div align="center">

# 云阶 · 2048 Weather

**好玩，也好用。一个装着 2048 与天气查询的轻量网页小站。**

[在线体验](https://qinmin1212.github.io/yunjie-2048Weather/) · [项目源码](https://github.com/qinmin1212/yunjie-2048Weather)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub%20Pages-222222?style=flat&logo=github&logoColor=white)

</div>

## 项目简介

**云阶（Yunjie）** 是一个轻量、清爽的静态网页小站。

它把经典的数字合并游戏 **2048** 和日常需要的 **天气信息** 放在同一个入口里：

- 想放松一下时，打开就能玩一局 2048；
- 出门之前，顺手看一眼天气；
- 不需要安装 App，也不需要复杂配置，浏览器打开即可使用。

项目以“少即是多”为设计思路，强调清晰的界面、顺手的交互和移动端适配，适合作为个人主页中的小工具，也适合作为前端静态站点的实践案例。

## 在线体验

直接访问 GitHub Pages：

**https://qinmin1212.github.io/yunjie-2048Weather/**

## 功能特性

### 2048 数字合并

- 支持键盘方向键操作
- 支持移动端滑动操作
- 相同数字碰撞后合并，并累计得分
- 最高分本地记录
- 支持重新开始，随时刷新一局
- 游戏状态与得分信息清晰展示

### 天气查询

- 查看当前天气信息
- 展示温度、天气状况等核心内容
- 天气信息以卡片化方式呈现，阅读直观
- 页面会根据数据状态给出相应反馈

### 整体体验

- **轻量**：纯前端静态页面，无需后端服务
- **响应式**：适配桌面端与移动端屏幕
- **即开即用**：部署在 GitHub Pages，访问链接即可体验
- **统一视觉**：2048 与天气模块保持一致的页面风格

## 核心体验流程

```text
打开「云阶」
│
├── 2048
│   └── 开始游戏 → 方向键 / 滑动 → 合并数字 → 累计得分 → 本地记录最高分
│
└── Weather
    └── 查看天气 → 当前温度 / 天气状况 / 基础指标
```

## 技术栈

| 模块 | 实现 |
| --- | --- |
| 页面结构 | HTML5 |
| 视觉与布局 | CSS3、响应式设计 |
| 交互逻辑 | JavaScript |
| 天气数据 | 第三方天气 API |
| 本地存储 | localStorage，用于保存轻量数据 |
| 部署方式 | GitHub Pages |

## 本地运行

```bash
# 1. 克隆项目
git clone https://github.com/qinmin1212/yunjie-2048Weather.git

# 2. 进入项目目录
cd yunjie-2048Weather

# 3. 启动本地静态服务
python -m http.server 8080
```

然后在浏览器中访问：

```text
http://localhost:8080
```

也可以直接打开项目中的 `index.html` 进行预览。

## 部署到 GitHub Pages

```text
仓库 Settings
→ Pages
→ Build and deployment
→ Source: Deploy from a branch
→ Branch: main / (root)
→ Save
```

保存后等待片刻，即可通过 GitHub Pages 地址访问。

## 项目定位

云阶希望做一个“没有负担”的网页小站：

- 对玩家来说，它是一个随时能来一局的 2048；
- 对日常使用来说，它是一个快速查看天气的入口；
- 对作者来说，它是一次把界面设计、交互逻辑与静态部署串起来的完整实践。

## 作者

- GitHub：[qinmin1212](https://github.com/qinmin1212)
- 项目地址：[yunjie-2048Weather](https://github.com/qinmin1212/yunjie-2048Weather)

---

如果这个项目对你有帮助，欢迎点一个 Star ⭐