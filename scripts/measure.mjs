/**
 * Run with page.evaluate(measure, options). Read only geometry and computed
 * styling. This function is self-contained so it can run in the page realm.
 */
export function measure({root = 'body', selectors = [':scope > *'], limit = 12} = {}) {
  if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
    throw new RangeError('limit must be an integer from 1 to 100')
  }
  if (!Array.isArray(selectors) || !selectors.every(s => typeof s === 'string' && s.trim())) {
    throw new TypeError('selectors must be an array of CSS selectors')
  }
  const roots = document.querySelectorAll(root)
  if (roots.length !== 1) throw new Error(`Expected one root, found ${roots.length}`)
  const scope = roots[0]
  const round = n => Math.round(n * 100) / 100
  function inspect(el, index) {
    const r = el.getBoundingClientRect()
    const style = getComputedStyle(el)
    if (!r.width || !r.height || style.visibility !== 'visible') return null
    const {fontSize, fontWeight, lineHeight, padding, borderRadius, rowGap, columnGap} = style
    return {
      index, x: round(r.x), y: round(r.y), width: round(r.width), height: round(r.height),
      right: round(r.right), bottom: round(r.bottom),
      overflowX: Math.max(0, el.scrollWidth - el.clientWidth),
      padding, rowGap, columnGap, borderRadius, fontSize, fontWeight, lineHeight,
    }
  }
  const container = inspect(scope, 0)
  if (!container) throw new Error('The root has no measurable layout box')
  const doc = document.documentElement
  return {
    viewport: {width: window.innerWidth, height: window.innerHeight, dpr: devicePixelRatio,
      scrollX: round(window.scrollX), scrollY: round(window.scrollY),
      overflowX: Math.max(0, doc.scrollWidth - doc.clientWidth)},
    container,
    groups: selectors.map(selector => {
      const elements = scope.querySelectorAll(selector)
      const boxes = []
      let skipped = 0
      for (let i = 0; i < elements.length && boxes.length < limit; i++) {
        const box = inspect(elements[i], i)
        if (box) boxes.push(box)
        else skipped++
      }
      return {selector, matches: elements.length, skipped, unexamined: elements.length - skipped - boxes.length, boxes}
    }),
  }
}
