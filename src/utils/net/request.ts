import axios,{AxiosRequestConfig,ResponseType, AxiosResponse,AxiosError, Method} from 'axios'
import { ElLoading,ElMessage,ElMessageBox   } from 'element-plus'
import  Storage  from '../storage'
// import tokenStorage from '@/utils/cookie'
import tokenStorage  from '../cookie'
import checkToken from '../checkToken'
import { useUserStore } from '@/store/user'
//import * as commom from '@/config/common'

const key = 'httpTip'
// const BASE_URL="/api/service-admin/" //process.env.VUE_APP_BASE_API
const BASE_URL= <string>import.meta.env.VITE_APP_BASE_URL
const BASETRANS_URL= <string>import.meta.env.VITE_APP_BASETRANS_URL
// create an axios instance
const toServer = axios.create({
    // baseURL: BASE_URL, // url = base url + request url
    // withCredentials: true, // send cookies when cross-domain requests
    timeout: 30*1000 //  requesttimeout
})


// 定义一个flag 判断是否刷新Token中
let isRefreshing = false;
// 保存需要重新发起请求的队列
let retryRequests = [];

interface configFace extends AxiosRequestConfig{
  loading?:any
  accessToken?:string
}

toServer.interceptors.request.use((config:configFace) => {  
      const { loading } = config
      /** 配置全屏加载 */
      if ( loading !== false) {
        config.loading = ElLoading.service({
          lock: true,
          text: '加载中...',
          background: 'rgba(0, 0, 0, 0.7)',
        })
      }
      /** 设置令牌 */
      let accessToken = tokenStorage.getAccessToken()
      if (accessToken)  config.headers?config.headers['Authorization'] = accessToken:false
      return config

    },
)

// response interceptor

interface respFace {
  data:any
  code:string
  message:string
  status?:string|number
}

toServer.interceptors.response.use(async (response:AxiosResponse<respFace>) => {
        await closeLoading(response)
        let res:any = response.data

        // if( res.type === 'application/json' ){
        //     let reader:any = new FileReader();  // 创建读取文件对象
        //     reader.addEventListener("loadend", function () { // 
        //         res = JSON.parse(reader.result); // 返回的数据
        //         console.log(res,'返回结果数据') // { name: "小明" } 
        //     });
        //     await reader.readAsText(res, 'utf-8');
        // }else
        if( res.code  === undefined || res.data === undefined ){
          console.log("typeof res  !== object ====>", res)
          return Promise.resolve({data: res})
        }
        
        if ( res.code !== '0') {
          if (res.code === '20001' || res.code === '20000') {
            const userStore =useUserStore()
            console.log("resp里的userStore",userStore)
            ElMessage.error(res.message || 'Error')  
            userStore.fedLogoutAction()
            // console.log("登录失效了，request")
            // return false
            window.location.replace(`#login?forward=${location.pathname}&${location.search.substring(1)}`)
          }else if(res.code === '21001'){
            return Promise.reject(res)  
          }
          res.message = res.message ||  res.code || 'Error' 
          let msg = '【'+ res.code +'】' + res.message
          ElMessage.error(msg)
          // return Promise.reject(new Error("[" + res.code +"]"+ res.message || 'Error'))
          return Promise.reject(res)
        } else {
            // 50008: Illegal token; 50012: Other clients logged in; 50014: Token expired;
            if( res instanceof ArrayBuffer ){
               console.log("res instanceof ArrayBuffer====>",)
               return res
            }
            if( typeof res  !== "object"  ){
               console.log("typeof res  !== object ====>",)
               return res
            }
            res.code  = res.code || '0' 
            res.message = res.message ||  res.code || 'Error' 
            let msg = '【'+ res.code +'】' + res.message
            if (res.code !== '0' ) {
              ElMessage.error(msg)
              return Promise.reject(res)
            }
            return Promise.resolve(res)
        }

    },
    async (error:any) => {
      await closeLoading(error)
      ElMessage.error(error.message || 'Error')
        // Message({
        //     message: error.message,
        //     type: 'error',
        //     duration: 2 * 1000
        // })
        return Promise.reject(error)
    }
)

/**
 * 关闭全局加载
 * @param target
 */
 const closeLoading = (target:any) => {
  if (!target.config || !target.config.loading) return true
  return new Promise((resolve, reject) => {
    setTimeout(() => {
        target.config.loading.close()
        target.config.loading= null
      resolve(true)
    }, 200)
  })
}



interface requestConfig {
  baseURL?:string
  url:string
  method:Method
  data?:{[key:string]:any}
  params?:{[key:string]:any},
  headers?:{[key:string]:string},
  responseType?:ResponseType,
  transFlag?:Boolean
}

export default function request<T>(options:requestConfig):Promise<T>{
  options.baseURL = options.transFlag ? BASETRANS_URL : BASE_URL
  if(!options.headers){
		options.headers= { 'Content-Type': 'application/json' }
	}
  // 如果是刷新token或者登录，不需要检查token直接请求。
  let count = options.url.indexOf('/auth/login') + options.url.indexOf('/auth/refToken')+options.url.indexOf('/baseUser/chOnePwd')
  // console.log('==request url=====>', count, options.url ) 
  if (count > -3) {
      return new Promise<T>((resolve, reject) => {
          toServer(options).then((resp)=>{
            resolve(resp.data)
          }).catch((err)=>{
            reject(err)
          })
      })
  }
  
  return new Promise<T>((resolve, reject) => {
    checkToken(options).then(() => {
      toServer(options).then((resp)=>{
        resolve(resp.data)
      }).catch((err)=>{
        reject(err)
      })
    })
  })
}
