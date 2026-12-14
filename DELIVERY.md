# Phoenix Music Player（凤凰音乐）v1.9.4 交付说明

## 一、项目概览

- 产品名：**Phoenix Music Player**（凤凰音乐）
- 修改版版本：**1.9.4-phoenix.1**；上游基线：v1.9.4
- 上游仓库：`lyswhut/lx-music-mobile`（Apache License 2.0，原作者：落雪无痕 / lyswhut）
- 改造方：Phoenix Studio
- 包名：`cn.toside.music.mobile`（沿用上游，保证数据与兼容标识一致）

> 本应用基于上游开源项目增量改造，上游原作者著作权及 Apache-2.0 协议项下全部权利完整保留。
> **仅限个人学习、研究等非商业用途**；禁止任何商业使用，禁止去除本声明与上游版权信息，禁止二次分发牟利。

## 二、本工程文件夹结构（源码与安装包同目录保存）

```
Phoenix-Music-Player/
├─ android/                 # 安卓工程（Gradle 8.8、NDK、自适应图标资源）
├─ ios/                     # iOS 工程（上游原样保留）
├─ src/                     # 应用源码（含品牌增量层 src/config/brand.ts、关于页 About.tsx）
├─ brand/                   # 黑金凤凰图标母版与生成脚本
├─ node_modules/            # JS 依赖（已随源码保留，便于离线编译；可按 package-lock.json 重装）
├─ apks/                    # 5 个 Release 安装包（见下表）
├─ phoenix-music-player-source-v1.9.4.zip   # 完整可编译源码备份包（不含 node_modules）
├─ PHOENIX.md               # 改造清单、品牌不回退原则、打包与上游同步说明
├─ LICENSE                  # Apache-2.0 协议原文
├─ CHECKSUMS.txt            # 全部安装包与源码包 SHA256 校验清单
└─ DELIVERY.md              # 本说明
```

> 源码根目录已剔除可重新生成的构建产物与缓存：`android/app/build/`、`android/.gradle/`、`.cxx/`、JS bundle 等；
> 这些在执行打包时由 Gradle / Metro 自动重建，不影响编译。

## 三、APK 产物（5 个分包，位于 `apks/`）

| 文件 | 适用 ABI | .so 数量 | 说明 |
| --- | --- | --- | --- |
| `phoenix-music-player-v1.9.4-arm64-v8a.apk` | arm64-v8a | 62 | 现代 64 位手机，主流推荐 |
| `phoenix-music-player-v1.9.4-armeabi-v7a.apk` | armeabi-v7a | 62 | 32 位老设备兼容 |
| `phoenix-music-player-v1.9.4-x86.apk` | x86 | 62 | x86 模拟器/设备 |
| `phoenix-music-player-v1.9.4-x86_64.apk` | x86_64 | 62 | x86_64 模拟器/设备 |
| `phoenix-music-player-v1.9.4-universal.apk` | 全部 4 种 ABI | 248 | 通用包，体积最大，按需安装 |

- 应用标签：`Phoenix Music Player`；启动图标：黑金凤凰自适应图标（mdpi/hdpi/xhdpi/xxhdpi/xxxhdpi 五密度 + adaptive-icon 方形/圆形）。
- 签名：复用上游自带 `debug.keystore`（证书 DN：`CN=Android Debug`），仅用于个人非商用分发。
  正式发布请替换为自有密钥库，勿将生产密钥随源码分发。

## 四、本地编译打包（详见源码内 `PHOENIX.md`）

环境要求：JDK 17、Android SDK（Platform 36 / Build-Tools 34.0.0 / NDK 26.x / Platform-Tools）、Node.js 18+、Gradle 8.8（wrapper 自动使用）。

```bash
# 1. 安装 JS 依赖（源码已附带 node_modules，通常可跳过；如需重装执行）
npm install

# 2. 应用依赖源码补丁（NDK 对齐等，增量脚本，不改上游主干）
node dependencies-patch.js

# 3. Release 构建（按 ABI 拆分 + 通用包，受限网络走 init-mirror.gradle 镜像）
cd android
gradle -I init-mirror.gradle :app:assembleRelease
```

产物输出：`android/app/build/outputs/apk/release/`，一次构建输出上述 5 个分包。

## 五、改造原则与品牌不回退

1. **增量修改**：以上游 v1.9.4 主干为基线，品牌层（`src/config/brand.ts`、图标资源、文案、关于页）为独立增量文件，不重写上游主干。
2. **更新检测保留**：应用内“检查更新”仍指回上游 Release 渠道（`lyswhut/lx-music-mobile`），可检测上游新版本；更新地址与本产品名解耦。
3. **品牌不回退**：合并上游源码不会覆盖应用名、凤凰图标与品牌标识，更新后不会变回原版。
4. **能力保留与增强**：未删减上游既有播放、歌词、主题、桌面歌词、收藏、同步等功能；在原版基础上做品牌统一、视觉与体验补齐。

## 六、与上游同步

1. 添加上游远程：`git remote add upstream https://github.com/lyswhut/lx-music-mobile.git`
2. 合并上游标签：`git fetch upstream && git merge v1.9.4`（或更新到新版本标签）
3. 解决冲突时保留 `src/config/brand.ts`、凤凰图标资源、关于页修改说明等增量层；上游更新不会把品牌还原回原版。

## 七、法律与许可

- 许可证：Apache License 2.0，协议原文见源码 `LICENSE`。
- 本修改版附加限制：仅限个人学习研究等非商业用途；禁止商用、禁止去除版权与本声明、禁止二次分发牟利。
- 关于页保留上游原作者信息、Apache-2.0 协议入口，并补充了 Phoenix 版本号、上游基线版本、改造说明与使用限制。
