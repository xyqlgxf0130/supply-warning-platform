const BaseKey = import.meta.env.VITE_MICRO_PATH + ':' //  /sys-auth-api => sys-auth:
export default {
  getItem(key: string) {
    key = BaseKey + key
    const item = sessionStorage.getItem(key)
    if (item) {
      const { value, expires } = JSON.parse(item)
      if (!expires || expires >= Date.now()) {
        return value
      } else {
        this.removeItem(key)
        return null
      }
    }
    return null
  },

  /**
   *
   * @param key
   * @param value
   * @param maxAge 相对缓存时间，单位s，默认1day，转换为expires(绝对时间)存储，传null不过期
   */
  setItem(key: string, value: string, maxAge: number | null = 60 * 60 * 24 * 1) {
    key = BaseKey + key
    this.removeItem(key)
    const expires = maxAge && Date.now() + maxAge * 1000
    sessionStorage.setItem(key, JSON.stringify({ value, expires }))
  },

  removeItem(key: string) {
    key = BaseKey + key
    sessionStorage.removeItem(key)
  },

  clear() {
    sessionStorage.clear()
  },
}
