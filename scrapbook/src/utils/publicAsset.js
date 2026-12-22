const BASE_URL = import.meta.env.BASE_URL
const INLINE_ASSETS = globalThis.__BIRTHDAY_INLINE_ASSETS__ || {}

export const publicAsset = (path) => {
  if (!path || /^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(path)) {
    return path
  }

  const assetKey = path.replace(/^\/+/, '')
  if (Object.prototype.hasOwnProperty.call(INLINE_ASSETS, assetKey)) {
    return INLINE_ASSETS[assetKey]
  }

  if (path.startsWith(BASE_URL)) return path

  return `${BASE_URL}${path.replace(/^\/+/, '')}`
}
