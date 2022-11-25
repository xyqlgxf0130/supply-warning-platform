import { UserState } from "@/store/types";
import jwt_decode from "jwt-decode";
// import Cookies from 'js-cookie'

//localStorage
const Storage =  {
  setItem(key:string, value:string|null){
    if(value) localStorage.setItem(key,value)
  },
  getItem(key:string){    
    let value:string|null = localStorage.getItem(key)
    // if(value && (key=="admin_access_token" || key=="admin_refresh_token")){
    //    const expires =jwt_decode<{exp:number}>(value).exp * 1000
    //    const time = new Date().getTime()
    //    //判断token时间是否失效
    //    if(time>expires){
    //      return undefined
    //    }
    // }
    
     return value
  },
  removeItem(key:string, options = {}){
    localStorage.removeItem(key)
  }
}

//sessionStorage
const session =  {
  setItem(key:string, value:string|null){
    if(value) sessionStorage.setItem(key,value)

  },
  getItem(key:string){    
    let value:string|null = sessionStorage.getItem(key)
    
    return value
  },
  removeItem(key:string, options = {}){
    sessionStorage.removeItem(key)
  }
}
export default Storage




