/**
 * Phoenix Music Player - 品牌配置（改造增量层）
 *
 * 本文件由 Phoenix 改造分支新增，集中维护产品品牌信息与上游仓库信息。
 * 上游（ lyswhut/lx-music-mobile ）的作者与仓库地址在此显式保留，
 * 用于检测上游更新；本分支的应用名、凤凰图标、品牌标识不会随上游更新而回退。
 *
 * 上游源码许可证：Apache License 2.0
 * 上游原作者：lyswhut（落雪无痕）
 */

// 本分支产品名
export const APP_NAME = 'Phoenix Music Player'
export const APP_NAME_CN = '凤凰音乐'

// 上游仓库信息（用于更新检测，保持指回原作者项目，勿随产品名改动）
export const UPSTREAM_AUTHOR = 'lyswhut'
export const UPSTREAM_REPO = 'lx-music-mobile'
export const UPSTREAM_URL = `https://github.com/${UPSTREAM_AUTHOR}/${UPSTREAM_REPO}`
export const UPSTREAM_RELEASES = `${UPSTREAM_URL}/releases`

// 改造说明
export const MODIFIED_BY = 'Phoenix Studio'

// 版本信息：基线为上游 v1.9.4，Phoenix 修改版版本号独立维护，不随上游名称回退
export const BASELINE_VERSION = '1.9.4' // 上游基线版本
export const PHOENIX_VERSION = '1.9.4-phoenix.1' // Phoenix 修改版版本号

export const MODIFIED_NOTICE =
  '本应用基于上游 lyswhut/lx-music-mobile（Apache License 2.0）修改而来，更名为 Phoenix Music Player。' +
  '上游原作者著作权与 Apache-2.0 协议权利均完整保留。本修改版仅限个人学习与非商业用途，禁止任何形式的商业使用、二次分发牟利或去除本声明。'
