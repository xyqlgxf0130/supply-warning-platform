import { ElMessage, ElMessageBox } from 'element-plus'

const base = (msg: string) => ({
  duration: 3000,
  // showClose: true,
  message: msg,
  dangerouslyUseHTMLString: true,
})

/**
 * 货币格式化
 * @param price
 * @type float保留2位 number 整数
 * @returns {string}
 */
export function formatPrice(price: string | number, type: 'float' | 'number' = 'float') {
  if (typeof price !== 'number') return price
  if (type == 'float') {
    return String(Number(price).toFixed(2)).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  }
  return String(Number(price)).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

export class Message {
  static error(msg: string) {
    return ElMessage({
      type: 'error',
      ...base(msg),
    })
  }

  static success(msg: string) {
    return ElMessage({
      type: 'success',
      ...base(msg),
    })
  }

  static warning(msg: string) {
    return ElMessage({
      type: 'warning',
      ...base(msg),
    })
  }

  static info(msg: string) {
    return ElMessage({
      type: 'info',
      ...base(msg),
    })
  }

  static confirm(msg: string, resovleFn: () => void, rejectFn?: () => void) {
    return ElMessageBox.confirm(msg, '', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        resovleFn()
      })
      .catch(() => {
        if (rejectFn) rejectFn()
      })
  }

  static delete(keyName: string, resovleFn: () => void, rejectFn?: () => void) {
    const msg = `确认删除 [${keyName}] 操作？`
    return ElMessageBox.confirm(msg, '', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        resovleFn()
      })
      .catch(() => {
        if (rejectFn) rejectFn()
      })
  }
}

export function IsArray(obj: any): boolean {
  return obj && typeof obj === 'object' && obj instanceof Array
}
