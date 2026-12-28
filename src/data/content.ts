import eloa from '../assets/eloa.webp'
import hf from '../assets/hf.webp'
import lumina from '../assets/lumina-fin.webp'
import lumitr from '../assets/lumitr.webp'
import pin from '../assets/pin.webp'
import portrait from '../assets/portrait.svg'

export const shots = { lumina, eloa }
export const resumePdf = 'https://drive.google.com/uc?export=download&id=19_5teH87womX3jTy9yj36lbxuCoI1ech'
/** 個人照：換照片時改這裡的檔案就好，直式、臉在上半部，建議 800×960 以上 */
export const portraitPhoto = { src: portrait, alt: '連璽臻的照片' }
export const email = 'catboss1995@aol.com'

/** 平台示意畫面：姓名、分機與檔案都是虛構資料 */
export interface Entry {
  title: string
  meta: string
  /** 只有部內看得到 */
  internal?: boolean
}
export const board: { name: string; entries: Entry[] }[] = [
  {
    name: '公告',
    entries: [
      { title: '成果報告月底前繳交', meta: '01/12', internal: true },
      { title: '例會改到週四下午', meta: '01/08', internal: true },
      { title: '教育訓練開始報名', meta: '01/05' },
    ],
  },
  {
    name: '聯絡名冊',
    entries: [
      { title: '王小明', meta: '計畫行政 0001', internal: true },
      { title: '陳小美', meta: '資料管理 0002', internal: true },
      { title: '林大華', meta: '教育訓練 0003', internal: true },
    ],
  },
  {
    name: '檔案',
    entries: [
      { title: '人員清冊', meta: 'Excel', internal: true },
      { title: '報告範本', meta: 'Word', internal: true },
      { title: '活動報名表', meta: 'PDF' },
    ],
  },
]

export type PaperKind = 'sheet' | 'note' | 'form' | 'photo'
export type PaperTone = 'white' | 'yellow' | 'pink' | 'blue'
export interface PaperData {
  kind: PaperKind
  tone: PaperTone
  text: string
  /** 整理時歸到哪一疊：0 公告、1 名冊、2 檔案 */
  pile: 0 | 1 | 2
  seal?: string
  clip?: boolean
}
export const papers: PaperData[] = [
  { kind: 'sheet', tone: 'white', text: '名冊_最終版.xlsx', pile: 1 },
  { kind: 'sheet', tone: 'white', text: '名冊_最終版(2).xlsx', pile: 1, clip: true },
  { kind: 'sheet', tone: 'white', text: '名冊_真的最終版.xlsx', pile: 1, clip: true },
  { kind: 'note', tone: 'yellow', text: '報告\n月底要交！', pile: 0 },
  { kind: 'note', tone: 'pink', text: '分機改了\n記得更新', pile: 1 },
  { kind: 'form', tone: 'yellow', text: '活動報名表（黃聯）', pile: 2, seal: '收件\n01.05' },
  { kind: 'form', tone: 'pink', text: '活動報名表（粉紅聯）', pile: 2, seal: '收件\n01.05' },
  { kind: 'form', tone: 'white', text: '公告張貼申請單', pile: 0, seal: '准予\n張貼' },
  { kind: 'note', tone: 'blue', text: '檔案在\n誰的電腦？', pile: 2 },
  { kind: 'sheet', tone: 'blue', text: '電話表_舊', pile: 1 },
  { kind: 'form', tone: 'blue', text: '資料調閱單', pile: 2 },
  { kind: 'note', tone: 'yellow', text: '例會改\n週四', pile: 0 },
  // 照片固定放最後一張：疊在所有紙的最上面
  { kind: 'photo', tone: 'white', text: '連璽臻', pile: 1, clip: true },
]
/** 頁尾還沒收的紙：[papers 的索引, left %, top px, 角度] */
export const leftovers: [number, number, number, number][] = [
  [2, 28, 14, -8], [11, 40, 4, 6], [5, 50, 20, -4], [0, 30, 0, 9], [3, 58, 30, -12], [8, 44, 34, 10], [6, 24, 36, 5],
]

export const extensions = [
  { name: 'LumiTranslate AI', text: '整頁雙語對照，也能翻譯圖片、做摘要', image: lumitr, headline: ['Three browser', 'extensions'] },
  { name: 'HF Lens', text: '把 AI 模型的說明頁翻成白話，並估算需要多少顯存', image: hf, headline: ['模型說明', '翻成白話'] },
  { name: 'Pinterest Ad Blocker', text: '隱藏推廣圖釘，並把留下的空位補起來', image: pin, headline: ['廣告圖釘', '收起來了'] },
]

export const jobs = [
  { when: '現在', role: '行政研究助理', what: '新光醫院深耕計畫，計畫行政，並製作部內與部外平台' },
  { when: '2020 至今', role: '自由接案設計師', what: '平面設計、品牌識別、數位內容' },
  { when: '2026/05 – 2026/07', role: '永續 AI 智慧品質管理職訓', what: '元智大學，n8n 自動化、品質管理、碳盤查' },
  { when: '2025/07 – 2025/10', role: '前端網頁設計職訓', what: '產業新尖兵計畫，React、Vite、團體專案實作' },
  { when: '2025/04 – 2025/06', role: '設計審稿與輸出', what: '印刷業，大型印刷品輸出、色彩校正' },
  { when: '2021/09 – 2021/12', role: '美編設計師', what: '創運國際，視覺設計、影片剪輯、品牌識別' },
  { when: '2021/05 – 2021/07', role: '美術兼網站設計', what: '子佳國際，產品包裝、廣告視覺' },
  { when: '2017/07 – 2019/12', role: '美術兼網站設計', what: '尊榮旅行社、躍龍門留學，網站視覺、SEO、HTML/CSS 維護' },
]
export const skills = [
  { name: '前端', items: 'React、Vue、TypeScript、JavaScript、SCSS、Vite、Git' },
  { name: '設計', items: 'Figma、Photoshop、Illustrator、After Effects、Premiere' },
  { name: '其他', items: 'n8n 自動化、WordPress、SEO、印刷輸出與色彩校正' },
]
