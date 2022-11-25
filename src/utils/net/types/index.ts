
export type Methods = 'get'|'GTE'
| 'delect' | 'DELECT'
| 'head' | 'HEAD'
| 'options' | 'OPTIONS'
| 'post' | 'POST'
| 'put' | 'PUT'
| 'patch' | 'PATCH'
| 'link' | 'LINK'
| 'unlink' | 'UNLINK'


export interface AxiosRequestConfig {
    url:string;
    method:Methods;
    loading?:boolean;
}
export interface AxiosResponse<Data = any> {
    data: Data;
    status: number;
    statusText: string;
    headers?:Record<string,any>;
    config?:AxiosRequestConfig;
    request?:XMLHttpRequest;
}

export interface ResponseDataType<Data = any> {
    data: Data,
    message: string,
    code: string,
}