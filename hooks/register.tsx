import type { Register } from 'claude-code'

// 桌面版：思考時的轉圈圖示換成一個八輻輪，轉 45 度、停一下、再轉 45 度，8 格一圈。
// Working 等字不畫；桌面版自己畫的 token 數和「思考中」照常顯示。終端機沒有 Svg，維持原本的 spinner。

const STEPS = 8 // 一圈幾格
const STEP_SECONDS = 0.6 // 每格的時間（轉動＋停頓）
const MOVE_SHARE = 0.3 // 每格裡轉動佔的比例，其餘是停頓
const SIZE = 16 // 畫出來的寬高（px）
const COLOR = '#D97757' // 圖當成圖片畫，讀不到主題色，挑深淺底都看得到的顏色

// SMIL 的段進旋轉：每格先用 ease 轉到下一個角度，再原地停住。
function steppedRotation(): string {
  const values = ['0 12 12']
  const keyTimes = [0]
  const keySplines: string[] = []
  for (let k = 0; k < STEPS; k++) {
    const angle = ((k + 1) * 360) / STEPS
    values.push(`${angle} 12 12`, `${angle} 12 12`)
    keyTimes.push((k + MOVE_SHARE) / STEPS, (k + 1) / STEPS)
    keySplines.push('0.4 0 0.2 1', '0 0 1 1')
  }
  return (
    `<animateTransform attributeName="transform" type="rotate" calcMode="spline"` +
    ` dur="${STEPS * STEP_SECONDS}s" repeatCount="indefinite"` +
    ` values="${values.join(';')}"` +
    ` keyTimes="${keyTimes.map(t => Number(t.toFixed(4))).join(';')}"` +
    ` keySplines="${keySplines.join(';')}"/>`
  )
}

// 八輻輪：輪框、輪轂、8 根輻條伸出輪框，末端各一個小握把。
function wheelSvg(): string {
  const spokes: string[] = []
  for (let k = 0; k < STEPS; k++) {
    const a = (k * 2 * Math.PI) / STEPS
    const x = (r: number) => (12 + r * Math.sin(a)).toFixed(2)
    const y = (r: number) => (12 - r * Math.cos(a)).toFixed(2)
    spokes.push(
      `<line x1="${x(2.2)}" y1="${y(2.2)}" x2="${x(9.6)}" y2="${y(9.6)}"/>`,
      `<circle cx="${x(10.4)}" cy="${y(10.4)}" r="1.2" fill="${COLOR}" stroke="none"/>`,
    )
  }
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${SIZE}" height="${SIZE}">` +
    `<g fill="none" stroke="${COLOR}" stroke-width="1.6" stroke-linecap="round">` +
    `<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.2"/>` +
    spokes.join('') +
    steppedRotation() +
    `</g></svg>`
  )
}

const WHEEL = wheelSvg()

export const register: Register = on => {
  on('ui.render', { component: 'Spinner' }, async ($, e, next) => {
    if (e.surface !== 'desktop') return next(e)
    const { Box, Svg } = $.ui.resolve(e)
    return (
      <Box flexDirection="row" alignItems="center">
        <Svg source={WHEEL} alt="思考中" width={SIZE} height={SIZE} />
      </Box>
    )
  })
}
