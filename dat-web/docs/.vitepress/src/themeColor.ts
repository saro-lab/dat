export function syncThemeColor(): void {
  const styles = getComputedStyle(document.documentElement)
  if (!styles.getPropertyValue('--paper').trim()) return
  let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
  if (!meta) {
    meta = document.createElement('meta')
    meta.name = 'theme-color'
    document.head.appendChild(meta)
  }
  meta.content = styles.backgroundColor
}
