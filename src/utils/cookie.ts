import jwt_decode from "jwt-decode";
import { UserState } from "@/store/types";

const accessKey = 'admin_access_token'
const refreshKey = 'admin_refresh_token'
const userKey = 'admin_user'

function getItem(key:string){    
  let value:string|null = sessionStorage.getItem(key)
  if(value && (key==accessKey  || key==refreshKey )){
     const expires =jwt_decode<{exp:number}>(value).exp * 1000
     const time = new Date().getTime()
     //判断token时间是否失效
     if(time>expires){
       return undefined
     }
  } 
   return value
}

const tokenStorage =  {
    getAccessToken() {
      return getItem(accessKey)       
    },
    getRefreshToken(){
      return getItem(refreshKey)   
    },
    setAccessToken(token:string) {
       sessionStorage.setItem(accessKey, token)
    },
    setRefreshToken(token:string) {
       sessionStorage.setItem(refreshKey, token)
    },
    
    getAdminUser() {
      return sessionStorage.getItem(userKey)
    },
    setAdminUser(user:string) {
       sessionStorage.setItem(userKey, user)
    },
    removeToken() {
      sessionStorage.removeItem(accessKey)
      sessionStorage.removeItem(refreshKey)
    //return Cookies.remove(TokenKey)
    },
}

export default tokenStorage

export function getAdminUser():UserState{
  let userstr = getItem(userKey)
  if (!userstr) userstr = ''
  return JSON.parse(userstr)
}