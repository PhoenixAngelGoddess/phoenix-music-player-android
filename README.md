# Phoenix Music Player（凤凰音乐）· Android

> 黑金凤凰主题的安卓音乐播放器，基于 React Native 0.73.11 二次开发。

## 一、上游来源与署名（Apache-2.0 溯源）

- 本工程派生自上游开源项目 [lyswhut/lx-music-mobile](https://github.com/lyswhut/lx-music-mobile)，基线版本 **v1.9.4**。
- 上游原作者：**落雪无痕（lyswhut）**。上游源码著作权及 Apache License 2.0 项下的全部权利完整保留，未作删减。
- Phoenix 改版由 **Phoenix Studio** 完成；修改版版本号 `1.9.4-phoenix.1`，上游基线 v1.9.4。
- 许可证：[Apache License 2.0](LICENSE)，协议原文随源码附带；另有 `NOTICE` 记录上游来源与署名。

## 二、使用边界（仅限个人非商用）

- 本修改版**仅限个人学习、研究等非商业用途**；禁止用于任何商业目的。
- 禁止去除本声明与上游版权信息；禁止将本应用或其资源二次分发牟利。
- 音乐及曲库数据版权归原作者及相应音乐平台所有，请尊重版权、支持正版。

## 三、功能说明

- 保留上游既有能力：播放、歌词、主题、桌面歌词、收藏、本地/云同步等。
- Phoenix 增量内容：更名、黑金凤凰自适应图标、关于页作者/溯源/非商用说明、品牌统一与体验补齐。
- 应用内保留上游更新检测能力，更新渠道固定指回上游 Release，与本产品名解耦；合并上游源码不会把品牌、名称或凤凰图标还原回原版。

## 四、工程信息

- 包名：`cn.toside.music.mobile`（沿用上游，以兼容本地数据、同步服务与文件关联）
- 技术栈：React Native 0.73.11 / Redux / Hermes
- 支持平台：Android 5 及以上

## 五、本地编译

环境要求：JDK 17、Android SDK（Platform 36 / Build-Tools 34.0.0 / NDK 26.x）、Node.js 18+、Gradle 8.8（wrapper 自动使用）。

```bash
# 1. 安装 JS 依赖（如已附带 node_modules 可跳过）
npm install

# 2. 应用依赖源码补丁（NDK 对齐等，增量脚本，不改上游主干）
node dependencies-patch.js

# 3. Release 构建（按 ABI 拆分 + 通用包；受限网络走 init-mirror.gradle 镜像）
cd android
gradle -I init-mirror.gradle :app:assembleRelease
```

构建产物位于 `android/app/build/outputs/apk/release/`，一次输出 5 个分包：

| ABI | 文件名片段 |
| --- | --- |
| arm64-v8a | `phoenix-music-player-v1.9.4-arm64-v8a.apk` |
| armeabi-v7a | `phoenix-music-player-v1.9.4-armeabi-v7a.apk` |
| x86 | `phoenix-music-player-v1.9.4-x86.apk` |
| x86_64 | `phoenix-music-player-v1.9.4-x86_64.apk` |
| universal（全架构） | `phoenix-music-player-v1.9.4-universal.apk` |

## 六、安装包

5 个架构分包 APK 作为 GitHub Release 附件发布，不在源码目录内。

## 七、许可与溯源文件

- `LICENSE` — Apache-2.0 协议原文
- `NOTICE` — 上游来源、原作者署名与使用边界声明
- `PHOENIX.md` — 改造清单、品牌不回退原则、打包与上游同步说明
- `src/config/brand.ts` — Phoenix 品牌、上游仓库、版本号与修改声明常量（增量层）
- `src/utils/version.js` — 上游版本检测与下载（指回原作者 Release，与本产品名解耦）
- `src/screens/Home/Views/Setting/settings/About.tsx` — 关于页（原作者 + Apache-2.0 + Phoenix 版本 + 修改说明 + 非商用限制）
