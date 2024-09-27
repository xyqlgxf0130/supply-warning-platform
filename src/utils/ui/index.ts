import * as Foundation from './Foundation'
import * as RegExp from './RegExp'
import { usePermissionStore } from '@/store/permission';

import { ElLoading, ElMessage, ElMessageBox } from 'element-plus'

export {
  Foundation,
  RegExp
}

export const message = {
  success(msg: string) {
    ElMessage.success(msg)
  },
  error(msg: string) {
    ElMessage.error(msg)
  },
  warning(msg: string) {
    ElMessage.warning(msg)
  }
}

function authBtn(name: string) {
  if (!name) return true
  if (usePermissionStore().buttons[name]) {
    return true
  }
  return false
}

export const Modal = {
  confirm({
    message = '请确认是否执行该操作！',
    title = '请确认',
    onOk = () => { },
    onCancel = () => { },
    ext = {} as any,
  }) {
    if (!ext) ext = {} as any
    ElMessageBox.confirm(
      message,
      title,
      {
        showConfirmButton: authBtn(ext?.showConfirmButton),
        showCancelButton: authBtn(ext?.showCancelButton),
        confirmButtonText: ext?.confirmText || '确定',
        cancelButtonText: ext?.cancelText || '取消',
        type: ext?.type || 'warning',
      }).then(() => {
        onOk()
      }).catch(() => {
        onCancel()
      })
  },
  alert(message = '操作已完成！', title = '操作成功',) {
    ElMessageBox.alert(message, title, {
      confirmButtonText: 'OK',
      // callback: (action: Action) => {
      //   ElMessage({
      //     type: 'info',
      //     message: `action: ${action}`,
      //   })
      // },
    })
  }
}