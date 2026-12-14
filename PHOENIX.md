# Phoenix Music Player（凤凰音乐）· 改造说明

> 本分支基于上游开源项目 **lyswhut/lx-music-mobile v1.9.4**（React Native 0.73.11）按 Apache License 2.0 增量改造而来，更名为 **Phoenix Music Player（凤凰音乐）**。
> 上游原作者：**落雪无痕（lyswhut）**。上游源码著作权及 Apache-2.0 协议项下的全部权利均完整保留，未作删减。

## 一、版权与使用限制

- 本应用依据 **Apache License 2.0** 许可证发行，协议原文随源码附带于 `LICENSE` 文件，在线版本：<http://www.apache.org/licenses/LICENSE-2.0>。
- **本修改版仅限个人学习、研究等非商业用途**；禁止用于任何商业目的，禁止去除本声明与上游版权信息，禁止将本应用或其资源二次分发牟利。
- 上游项目的功能、音乐源数据版权归原作者及相应音乐平台所有，请尊重版权、支持正版。

## 二、改造清单（增量修改，不破坏上游主干）

| 类别 | 内容 |
| --- | --- |
| 产品命名 | 应用名 `Phoenix Music Player`（凤凰音乐），见 `app.json`、`android/.../strings.xml`、侧边栏标题 |
| 品牌配置 | 品牌信息集中在 `src/config/brand.ts`（产品名/上游仓库/版本号/修改声明），便于随上游合并时保持独立、不回退 |
| 启动图标 | 黑金凤凰自适应图标（adaptive icon），覆盖 mdpi/hdpi/xhdpi/xxhdpi/xxxhdpi，含方形与圆形版本；残留绿色音符矢量图已移除 |
| 关于页面 | 保留原作者署名与 Apache-2.0；新增 Phoenix 版本号、上游基线版本、修改说明、非商用声明；上游仓库/Release/FAQ/Issue 链接保留 |
| 协议弹窗 | 项目称谓更新为 Phoenix Music Player，Apache-2.0 补充条款原样保留 |
| 更新检测 | 保留上游更新检测能力，更新地址固定指回原作者项目 `lyswhut/lx-music-mobile`，不会因更名而失效 |
| 反欺诈提示 | 权限/防骗文案同步更新为 Phoenix 称谓，提示商店内冒用名称的应用均属假冒 |
| 包名 | 保留 `applicationId = cn.toside.music.mobile`，以兼容上游本地数据、同步服务、文件关联与 Provider 授权 |

### 品牌不回退原则

- 品牌名、图标、品牌标识均位于本分支独立增量文件/资源中；合并上游更新时，这些增量层不会被上游覆盖。
- 更新检测逻辑固定引用上游仓库常量（`UPSTREAM_AUTHOR` / `UPSTREAM_REPO`），与本产品名解耦。

## 三、源码结构要点

- `src/config/brand.ts`：Phoenix 品牌、上游仓库、版本号（`BASELINE_VERSION`/`PHOENIX_VERSION`）与修改声明常量。
- `src/utils/version.js`：上游版本检测与下载（指回原作者 Release，与本产品名解耦）。
- `src/screens/Home/Views/Setting/settings/About.tsx`：关于页（原作者 + Apache-2.0 + Phoenix 版本 + 修改说明）。
- `android/app/src/main/res/`：凤凰启动图标与自适应图标资源。
- `android/init-mirror.gradle`：受限网络下的 Maven 镜像注入（增量，不改上游构建脚本）。
- `brand/`：图标母版与图标生成脚本 `gen_icons.ps1`。

## 四、环境要求

- JDK 17（Temurin 17.0.21 或同档）
- Android SDK：Platform 36、Build-Tools 35.0.0、NDK `26.1.10909125`、Platform-Tools
- Node.js 18+（推荐 20/22）、npm 8.5.2+
- Gradle 8.8（工程内 wrapper 自动使用）

## 五、本地打包

```bash
# 1. 安装 JS 依赖
npm install

# 2. 在 android 目录执行 Release 构建（按 ABI 拆分 + 通用包）
cd android
./gradlew assembleRelease --no-daemon
```

构建产物位于：

```
android/app/build/outputs/apk/release/
```

一次构建输出 5 个安装包：

| ABI | 文件名片段 |
| --- | --- |
| arm64-v8a | `phoenix-music-player-v1.9.4-arm64-v8a.apk` |
| armeabi-v7a | `phoenix-music-player-v1.9.4-armeabi-v7a.apk` |
| x86 | `phoenix-music-player-v1.9.4-x86.apk` |
| x86_64 | `phoenix-music-player-v1.9.4-x86_64.apk` |
| universal（全架构） | `phoenix-music-player-v1.9.4-universal.apk` |

> ABI 拆分与通用包由 `android/app/build.gradle` 的 `splits.abi` 配置生成；`reactNativeArchitectures` 见 `android/gradle.properties`。

## 六、与上游同步

1. 添加上游远程：`git remote add upstream https://github.com/lyswhut/lx-music-mobile.git`
2. 合并上游标签：`git fetch upstream && git merge v1.9.4`（或更新版本标签）
3. 解决冲突时保留 `src/config/brand.ts`、凤凰图标资源、关于页修改说明等增量层；上游更新不会把品牌还原回原版。

## 七、致谢

感谢上游作者 **lyswhut（落雪无痕）** 及开源社区贡献者，本修改版在其 Apache-2.0 开源成果之上进行个人非商业用途的定制。
