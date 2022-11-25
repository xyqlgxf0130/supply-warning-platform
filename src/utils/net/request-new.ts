import axios, {AxiosInstance, AxiosRequestConfig, AxiosResponse,}  from "axios";
import { message, } from "@/utils/ui"
import { ResponseDataType } from "./types"
//import { string } from "vue-types";
interface ApiType extends AxiosRequestConfig{
    loading?:boolean
    interceptor?:Interceptor
}
interface Interceptor {
    requestInterceptor: (res: AxiosRequestConfig) => (AxiosRequestConfig)
    requestInterceptorErr?: (error: any) => any
    responseInterceptor: (res: AxiosResponse) => (AxiosResponse)
    responseInterceptorErr?: (error: any) => any
};
class Api{
    instance:AxiosInstance;
    config:AxiosRequestConfig;
    interceptor?:Interceptor;
    loading:boolean;

    constructor(option: ApiType) {
        this.config = option;
        this.interceptor = option.interceptor;
        this.loading=option.loading??true
        // 配置全局参数
        this.instance = axios.create(this.config);
        // 配置请求拦截器
        this.instance.interceptors.request.use(this.interceptor?.requestInterceptor, this.interceptor?.requestInterceptorErr);
        // 配置响应拦截器
        this.instance.interceptors.response.use(this.interceptor?.responseInterceptor,this.interceptor?.responseInterceptorErr);
        this.instance.interceptors.request.use((config: AxiosRequestConfig) => {
            let key= this.config.baseURL
            if (this.loading) {                
                //message.loading({ content: '加载中...' , key});
            }
            return config;
        });
        this.instance.interceptors.response.use((res: AxiosResponse) => {
            console.log("AxiosResponse",this.interceptor)
            let key= this.config.baseURL
            let { data,code } =res.data
            if(code != 0){
                message.error(res.data.message,)
                return;
            }
            if (this.loading) {
                message.success('加载成功!',);
            }
            return data;
        });
    }

    // 添加数据类型约束
    async request<T>(config: AxiosRequestConfig<T>): Promise<T> {
        return this.instance.request<ResponseDataType, T>(config);
        // return this.instance.request(config);
    }
}


// 请求的配置参数
const BASE_URL=<string>import.meta.env.VITE_APP_BASE_URL

// const BASE_URL=<string>"/woyeepay-admin"
const option: ApiType = {
    baseURL: BASE_URL,
    timeout: 5000,
    interceptor: {
        // 请求拦截器
        requestInterceptor: config => {
          console.log('实例请求拦截器')
    
          return config
        },
        // 响应拦截器
        responseInterceptor: result => {
          console.log('实例响应拦截器')
          return result
        }
      }
};
const toServer = new Api(option);
export default toServer ;