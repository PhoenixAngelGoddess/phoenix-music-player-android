import { memo } from 'react'
import { View, TouchableOpacity, ScrollView } from 'react-native'

import Section from '../components/Section'
// import Button from './components/Button'

import { createStyle, openUrl } from '@/utils/tools'
// import { showPactModal } from '@/navigation'
import { useTheme } from '@/store/theme/hook'
import { useI18n } from '@/lang'
import Text from '@/components/common/Text'
import { showPactModal } from '@/core/common'
import { APP_NAME, APP_NAME_CN, UPSTREAM_AUTHOR, UPSTREAM_REPO, UPSTREAM_URL, UPSTREAM_RELEASES, MODIFIED_BY, MODIFIED_NOTICE, BASELINE_VERSION, PHOENIX_VERSION } from '@/config/brand'

// 上游原作者：lyswhut（落雪无痕），上游仓库：lyswhut/lx-music-mobile（Apache-2.0）
const UPSTREAM_AUTHOR_NAME = '落雪无痕（lyswhut）'

export default memo(() => {
  const theme = useTheme()
  const t = useI18n()
  const openHomePage = () => {
    void openUrl(UPSTREAM_URL)
  }
  const openIssuePage = () => {
    void openUrl(`https://github.com/${UPSTREAM_AUTHOR}/${UPSTREAM_REPO}/issues?q=is%3Aissue+`)
  }
  const openGHReleasePage = () => {
    void openUrl(UPSTREAM_RELEASES)
  }
  const openFAQPage = () => {
    void openUrl('https://lyswhut.github.io/lx-music-doc/mobile/faq')
  }
  const openLicensePage = () => {
    void openUrl('http://www.apache.org/licenses/LICENSE-2.0')
  }
  const openPactModal = () => {
    showPactModal()
  }

  const textLinkStyle = {
    ...styles.text,
    textDecorationLine: 'underline',
    color: theme['c-primary-font'],
    // fontSize: 14,
  } as const

  return (
    <Section title={t('setting_about')}>
      <View style={styles.part}>
        <Text style={styles.boldText}>{APP_NAME}</Text>
        <Text style={styles.text}>（{APP_NAME_CN}）</Text>
      </View>

      <View style={styles.part}>
        <Text style={styles.text}>{MODIFIED_NOTICE}</Text>
      </View>

      <View style={styles.part}>
        <Text style={styles.text}>Phoenix 版本：</Text>
        <Text style={styles.boldText}>{PHOENIX_VERSION}</Text>
        <Text style={styles.text}>　上游基线：v{BASELINE_VERSION}</Text>
      </View>

      <View style={styles.part}>
        <Text style={styles.boldText}>上游与原作者：</Text>
        <Text style={styles.text}>本应用基于上游开源项目 </Text>
        <TouchableOpacity onPress={openHomePage}>
          <Text style={textLinkStyle}>{UPSTREAM_AUTHOR}/{UPSTREAM_REPO}</Text>
        </TouchableOpacity>
        <Text style={styles.text}> 修改而来，原作者：{UPSTREAM_AUTHOR_NAME}。上游原作者的著作权及 Apache-2.0 协议项下的全部权利均完整保留，未作删减。</Text>
      </View>

      <View style={styles.part}>
        <Text style={styles.text}>本应用依据 </Text>
        <TouchableOpacity onPress={openLicensePage}><Text style={textLinkStyle}>Apache License 2.0</Text></TouchableOpacity>
        <Text style={styles.text}> 许可证发行，协议原文随源码附带于 LICENSE 文件；以下为协议补充条款，可点击「许可协议」查看：</Text>
        <TouchableOpacity onPress={openPactModal}><Text style={textLinkStyle}>许可协议（Apache-2.0 补充条款）</Text></TouchableOpacity>
      </View>

      <View style={styles.part}>
        <Text style={styles.boldText}>使用限制：</Text>
        <Text style={styles.text}>本修改版仅限个人学习、研究等非商业用途；禁止用于任何商业目的，禁止去除本声明与上游版权信息，禁止将本应用或其资源二次分发牟利。</Text>
      </View>

      <View style={styles.part}>
        <Text style={styles.text}>上游最新版（原作者发布）：</Text>
        <TouchableOpacity onPress={openGHReleasePage}>
          <Text style={textLinkStyle}>GitHub Releases</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.part}>
        <Text style={styles.text}>上游常见问题可转至：</Text>
        <TouchableOpacity onPress={openFAQPage}>
          <Text style={textLinkStyle}>移动版常见问题</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.part}>
        <Text style={styles.text}>若仍有问题可到上游 </Text>
        <TouchableOpacity onPress={openIssuePage}>
          <Text style={textLinkStyle}>提交 Issue</Text>
        </TouchableOpacity>
        <Text style={styles.text}>。</Text>
      </View>

      <View style={styles.part}>
        <Text style={styles.text}>改版制作：</Text>
        <Text style={styles.boldText}>{MODIFIED_BY}</Text>
      </View>
      <View style={styles.part}>
        <Text style={styles.text}>By: </Text>
        <Text style={styles.text}>{UPSTREAM_AUTHOR_NAME}</Text>
      </View>
    </Section>
  )
})

const styles = createStyle({
  part: {
    marginLeft: 15,
    marginRight: 15,
    marginBottom: 10,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  text: {
    fontSize: 14,
    textAlignVertical: 'bottom',
  },
  boldText: {
    fontSize: 14,
    fontWeight: 'bold',
    textAlignVertical: 'bottom',
  },
  throughText: {
    fontSize: 14,
    textDecorationLine: 'line-through',
    textAlignVertical: 'bottom',
  },
  btn: {
    flexDirection: 'row',
  },
})
