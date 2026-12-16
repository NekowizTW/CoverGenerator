import qWiz from './assets/frontLogo/qWiz.png'
import shogatuYucca from './assets/frontLogo/shogatuYucca.png'

export const FONT_FAMILY = 'Arial, "文泉驛正黑", "WenQuanYi Zen Hei", "儷黑 Pro", "LiHei Pro", "微軟正黑體", "Microsoft JhengHei", "標楷體", DFKai-SB, sans-serif'

export const COPYRIGHT = 'Graphics ⓇCopyright by COLOPL, Inc. Published by So-net Entertainment Taiwan Limited.'

export const CARD_SLOTS = 5

export const FRONT_LOGOS = [
  { name: 'Q版維茲', src: qWiz },
  { name: '新年優卡', src: shogatuYucca },
]

export const DEFAULT_COVER = {
  frontLogo: FRONT_LOGOS[0],
  name: '遊戲ID顯示處',
  code: '邀請碼顯示處',
  cards: Array(CARD_SLOTS).fill(null),
}

// Images are placed by their center (x, y); texts by their top-left corner.
export const LAYOUTS = [
  {
    id: 'facebook',
    title: 'Facebook',
    width: 851,
    height: 315,
    magicCircle: { x: 425.5, y: 157.5, w: 100, h: 108 },
    gameLogo: { x: 80, y: 50, w: 121, h: 67 },
    frontLogo: { x: 665, y: 187, w: 256, h: 256 },
    cards: { x: 220, y: 240, step: 46, size: 40 },
    name: { left: 200, top: 170, width: 100, fontSize: 20 },
    code: { left: 200, top: 190, width: 200, fontSize: 16 },
    copyright: { left: 241, top: 10, width: 500, fontSize: 9 },
  },
  {
    id: 'bahamut',
    title: '巴哈姆特',
    width: 660,
    height: 125,
    magicCircle: { x: 330, y: 62.5, w: 100, h: 108 },
    gameLogo: { x: 50, y: 45, w: 97, h: 54 },
    frontLogo: { x: 574, y: 97, w: 256, h: 256 },
    cards: { x: 120, y: 100, step: 46, size: 40 },
    name: { left: 100, top: 30, width: 100, fontSize: 20 },
    code: { left: 100, top: 50, width: 200, fontSize: 16 },
    copyright: { left: 10, top: 5, width: 500, fontSize: 9 },
  },
]
