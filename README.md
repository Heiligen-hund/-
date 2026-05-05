# 盲跑助手 (Blind Run Assistance)

一款基于 Expo / React Native 的跨平台应用，用于连接视障用户与志愿者，帮助视障人士安全、便捷地参与户外跑步、散步等活动。

## 项目简介

盲跑助手为视障用户和志愿者提供双向服务平台：

- **视障用户**：发布户外活动需求（跑步、散步），查看活动状态，一键紧急求助
- **志愿者**：发现附近的需求，在地图或列表中查看并接单，为视障用户提供陪跑/陪走服务

## 技术栈

- **框架**：Expo ~54 / React Native 0.81
- **导航**：React Navigation（Stack + Bottom Tabs）
- **UI**：React Native Paper
- **地图**：react-native-maps、expo-location
- **无障碍**：Web Speech API 语音播报（`speech.js`）

## 项目结构

```
blind-run-assistance/
├── index.js          # 应用入口，注册根组件
├── App.js            # 根组件，配置导航与主题
├── app.json          # Expo 配置
├── package.json
├── assets/           # 图标、启动图等资源
└── src/
    ├── context/
    │   └── UserContext.js      # 用户状态
    ├── screens/
    │   ├── blind/              # 视障用户端
    │   │   ├── BlindHomeScreen.js
    │   │   └── PublishScreen.js
    │   ├── volunteer/          # 志愿者端
    │   │   ├── VolunteerHomeScreen.js
    │   │   ├── DiscoverScreen.js
    │   │   └── DiscoverScreen.web.js
    │   ├── SplashScreen.js
    │   ├── OnboardingScreen.js
    │   ├── LoginScreen.js
    │   ├── RegisterScreen.js
    │   ├── MatchDetailScreen.js
    │   ├── ChatScreen.js
    │   ├── ProfileScreen.js
    │   └── EmergencyScreen.js
    └── utils/
        └── speech.js           # 语音播报工具
```

## 入口文件说明

`index.js` 是应用的入口文件：

```javascript
import { registerRootComponent } from 'expo';
import App from './App';

registerRootComponent(App);
```

- 使用 Expo 的 `registerRootComponent` 注册根组件
- 兼容 Expo Go 与原生构建环境
- 实际 UI 与业务逻辑在 `App.js` 中实现

## 主要功能

| 功能       | 说明                                   |
|------------|----------------------------------------|
| 双角色模式 | 视障用户 / 志愿者 两种入口与界面       |
| 发布需求   | 选择活动类型、时间、地点，发布陪跑需求 |
| 发现需求   | 志愿者在地图/列表中查看附近需求        |
| 紧急求助   | 视障用户一键 SOS，附带当前位置         |
| 语音播报   | 关键操作与页面切换时语音提示           |
| 深色主题   | 视障用户端采用高对比度深色主题         |

## 快速开始

### 环境要求

- Node.js（建议 v18 或更高版本）
- npm 或 yarn
- Expo Go（手机端测试）

### 使用 Node.js 打开并运行项目

本项目基于 Node.js，需要通过终端（命令行）启动。**不能**直接双击 `index.js` 或执行 `node index.js`，因为这是一个需要打包和开发服务器的前端应用。

#### 第一步：安装 Node.js（若尚未安装）

1. 打开 [Node.js 官网](https://nodejs.org/)，下载并安装 **LTS 版本**（建议 v18 及以上）。
2. 安装完成后，打开**命令提示符（CMD）**或 **PowerShell**，输入：
   ```bash
   node -v
   npm -v
   ```
   若分别显示版本号（如 `v20.10.0` 和 `10.2.0`），说明安装成功。

#### 第二步：进入项目目录

在终端中执行：

```bash
cd "d:\Robin\0人工智能学院\2026寒假\2.5\Vibe Coding\Vibe Coding\blind-run-assistance"
```

（请根据你电脑上项目的实际路径修改上述路径。）

#### 第三步：安装依赖

首次运行前必须安装依赖包：

```bash
npm install
```

等待安装完成（可能需要几分钟）。

#### 第四步：启动项目

在**同一终端**中执行：

```bash
npm run web
```

此时 Node.js 会启动开发服务器。终端中会显示类似：

```
Metro waiting on exp://...
Webpack compiled successfully.
```

#### 第五步：在浏览器中打开

在浏览器地址栏输入：

```
http://localhost:8081
```

或 `http://localhost:19006`（具体端口以终端输出为准），即可看到应用界面。

---

**其他启动方式：**

| 命令 | 说明 |
|------|------|
| `npm start` | 启动 Expo 开发服务器，会显示二维码，可用手机 Expo Go 扫码运行 |
| `npm run web` | 在浏览器中运行（推荐，无需手机） |
| `npm run android` | 在 Android 模拟器或真机中运行 |
| `npm run ios` | 在 iOS 模拟器中运行（仅 macOS） |

## 许可证

本项目为私有项目（`"private": true`）。
