import axios, {
  AxiosResponse,
  AxiosRequestConfig,
  AxiosError,
} from 'axios'
import router from '@/router'
import { ElMessage } from 'element-plus'

interface myAxiosResponse extends AxiosResponse {
  config: any & {
    pendKey?: string
  }
}

interface myAxiosError extends AxiosResponse {
  config: any & {
    pendKey?: string
  }
  type?: 'limiteResSuccess' | 'limiteResError'
  val?: any
}

// 创建axios实例
//在外层不可用pinia只能使用全局变量或者windows
let isLoginInvalid = false
const baseURL = import.meta.env.VITE_APP_API_BASE_URL
const service = axios.create({
  // 根据不同env设置不同的baseURL
  baseURL,
})
// axios实例拦截请求
service.interceptors.request.use(
  async (config: any) => {
    config.headers.Authorization = sessionStorage.getItem('token')
    return config
  },
  (error) => {
  }
)

// axios实例拦截响应
service.interceptors.response.use(
  // 2xx时触发
  async (response) => {
    // 如果已经检测到登录失效，直接返回，不执行后续逻辑
    const { code, message, data } = response.data

    // 如果已经检测到登录失效，直接返回，不执行后续逻辑
    if (isLoginInvalid) {
      return Promise.reject(new Error('登录已失效，正在跳转登录页面'))
    }

    if (code === '0') return Promise.resolve(response)
    let errMessage = ''
    switch (code.slice(0, 3)) {
      case '210': // token过期
        if (code === '21001' || code === '21003') {
          return Promise.reject({ code, message })
        } else {
          errMessage = message
        }
        break
      case '200': // 无权限
        isLoginInvalid = true
        errMessage = '账号登录失效请重新登录'
        const { VITE_URL } =
          import.meta.env
        let hrefParams = '/#/login'
        window.location.href = VITE_URL + hrefParams
        break
      default:
        errMessage = message
        break
    }
    if (errMessage) ElMessage.error(errMessage)

    return Promise.reject(errMessage)
  },
  (error) => {
    return Promise.reject(error)
  }
)

export type { AxiosResponse, AxiosRequestConfig }

export default service