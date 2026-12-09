import { expect, test } from 'claude-code/testing'

const props = { word: 'Working', message: 'Compacting', suffix: '…', mode: 'thinking' } as const

// The Svg element's markup, wherever it sits in the drawn tree.
function svgSource(tree: unknown): string | undefined {
  if (!tree || typeof tree !== 'object') return undefined
  const node = tree as { type?: string; props?: { source?: string }; children?: unknown[] }
  if (node.type === 'Svg') return node.props?.source
  for (const child of node.children ?? []) {
    const found = svgSource(child)
    if (found) return found
  }
  return undefined
}

test('desktop draws only the wheel, no words', async $ => {
  const ui = await $.ui.mount({ plugin: 'wheel-spinner', surface: 'desktop', component: 'Spinner', props })
  const tree = await ui.drawn()
  const drawn = JSON.stringify(tree)
  expect(svgSource(tree)).toBeDefined()
  expect(drawn).not.toContain('Working')
  expect(drawn).not.toContain('Compacting')
  await ui.unmount()
})

test('the wheel turns 45 degrees, holds, and makes a full turn in 8 steps', async $ => {
  const ui = await $.ui.mount({ plugin: 'wheel-spinner', surface: 'desktop', component: 'Spinner', props })
  const source = svgSource(await ui.drawn())!
  const attr = (name: string) => source.match(new RegExp(` ${name}="([^"]*)"`))![1]!.split(';')

  const angles = attr('values').map(v => Number(v.split(' ')[0]))
  const times = attr('keyTimes').map(Number)
  expect(angles.length).toBe(17)
  expect(times.length).toBe(17)
  expect(attr('keySplines').length).toBe(16)
  expect(times[0]).toBe(0)
  expect(times.at(-1)).toBe(1)
  expect(angles.at(-1)).toBe(360)
  for (let k = 0; k < 8; k++) {
    // a move of exactly 45 degrees, then a hold at that angle
    expect(angles[2 * k + 1]! - angles[2 * k]!).toBe(45)
    expect(angles[2 * k + 2]).toBe(angles[2 * k + 1])
    expect(times[2 * k + 2]! - times[2 * k + 1]!).toBeGreaterThan(times[2 * k + 1]! - times[2 * k]!)
  }
  expect(source).toContain('calcMode="spline"')
  expect(source).toContain('dur="4.8s"')
  await ui.unmount()
})

test('the terminal keeps its own spinner', async ($, on) => {
  const seen: string[] = []
  on('ui.render', { component: 'Spinner' }, ($, e) => {
    seen.push(e.props.word)
    const { Text } = $.ui.resolve(e)
    return <Text>{e.props.word}</Text>
  })
  const ui = await $.ui.mount({ plugin: 'wheel-spinner', surface: 'terminal', component: 'Spinner', props })
  expect(seen).toEqual(['Working'])
  await ui.unmount()
})
