import type { ThemeConfig } from 'antd'

/**
 * Ant Design 主题：官网用的令牌只在这里定义一次。
 * 颜色、圆角、字体与 styles/theme.css 里的 CSS 变量保持一致。
 */
export const INK = '#1a1214'
export const PAPER = '#f6efe6'
export const RED = '#d8272b'
export const GOLD = '#d99a2b'

export const theme: ThemeConfig = {
  token: {
    colorPrimary: RED,
    colorInfo: RED,
    colorLink: RED,
    colorSuccess: GOLD,
    colorText: INK,
    colorBgContainer: 'transparent',
    colorBgElevated: PAPER,
    colorBorder: 'rgba(26,18,20,0.16)',
    borderRadius: 3,
    fontFamily:
      "'GNR Serif', -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif",
    fontSize: 15,
  },
  components: {
    Button: {
      primaryShadow: '0 2px 0 #b01418',
      fontWeight: 600,
      defaultBorderColor: 'rgba(26,18,20,0.24)',
    },
    Tooltip: {
      colorBgSpotlight: INK,
      colorTextLightSolid: PAPER,
      borderRadius: 3,
    },
    Tag: {
      defaultBg: 'rgba(216,39,43,0.1)',
      defaultColor: '#b01418',
    },
  },
}
