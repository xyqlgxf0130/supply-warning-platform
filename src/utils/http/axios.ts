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
    // response.data就是后端返回的数据，结构根据你们的约定来定义
    const { code, message, data } = response.data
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
        errMessage = '账号登录失效请重新登录'
        router.replace('/login')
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