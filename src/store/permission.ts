import { getUserInfo } from '@/api/base/user'
import tokenStorage from '@/utils/cookie'
import Storage from '@/utils/storage'
import { defineStore  } from "pinia"
import router, { asyncRouterMap, routes, moduleIds } from '@/router'
import { UserState } from './types'
import { userInfoFace,modulesFace,} from '@/interface/baseuserFace'
import {DataFace as menuDataFace} from "@/interface/menuFace"
import { markRaw } from 'vue'
export const usePermissionStore = defineStore({
    id:"permission",
    state:()=>{
        return {
            routers: routes,
            asyncRouters: [] as any[],
            menuRouters: [] as any[],
            leftMenu:[],
            orgCode:"",
            myModules:[] as modulesFace[],
            MouduleIndex:"",
            buttons:Object as { [key: string]: any }
          }
    },
    actions:{
         createRoutes() {
            let userstr = tokenStorage.getAdminUser()
            if (!userstr) return Promise.reject()
            let user: UserState = JSON.parse(userstr)
        
            return new Promise(async (resolve, reject) => {
                let data = await getUserInfo<userInfoFace>({userId:''})
                this.orgCode = data.orgCode
                // let modules = data.modules.filter(item=>{
                //   return item.funcMenus.length
                // })
                this.myModules = data.modules.sort((a,b)=>{
                    let ap = moduleIds.indexOf(a.moduleId)
                    let bp = moduleIds.indexOf(b.moduleId) 
                    return ap-bp
                })
                this.buttons=[]
                data.funcElems.forEach((item:any)=>{
                  this.buttons[item.code] = true
                })
                // if(|| typeof moduleId ===undefined){
                //    moduleId = this.myModules[0].moduleId
                // }
                let moduleId=Storage.getItem("moudule_index")
                if( moduleId ){
                  await this.setAsyncRouter(moduleId)
                }else{  
                  await this.setAsyncRouter(this.myModules[0].moduleId)
                } 
                resolve(true)
            })
          },
          setModuleIndex(index:any){        
            //console.log("1111====> setModule ", index )                       
            Storage.setItem("moudule_index",index)  
            this.MouduleIndex = index 
            this.menuRouters = this.asyncRouters.filter((item:any)=>{
                    if(!item.meta)  return true   
                    if(item.meta.moduleId === this.MouduleIndex ) return true
                    return false
                }) 
          },
          setAsyncRouter(index:any){
            return new Promise((resolve)=>{
              let funcMenus:menuDataFace[] = []
              this.myModules.forEach((item:any)=>{ 
                funcMenus = funcMenus.concat(item.funcMenus)
               })
              let menus = new Map()
              let names:string[]=funcMenus.map((item)=>{
                menus.set(item.code, item )
                return item.code
              })
      
              let accessedRouters = filterRoleRouter(asyncRouterMap, names, menus)              
              //console.log("222====> push ",  accessedRouters)
              this.routers = routes.concat(accessedRouters)
              accessedRouters.unshift(routes[0])
              accessedRouters.forEach(route=>{
                router.addRoute(route)
              })
              this.asyncRouters =accessedRouters
              this.setModuleIndex(index)
              resolve(true)
            })
          }
    }
})


/**
 * 递归筛选出有权限的路由
 * @param routers
 * @param names
 * @returns {Array}
 */
 function filterRoleRouter(routers:any[], names:string[], menus:Map<string,any> ) {
    const _routers = [] as any[]
    routers.forEach(item => {
      if (names.includes(item.name)) {
        item.component=markRaw(item.component) 
        item.meta = item.meta ? item.meta : {}
        let menu = menus.get(item.name)
        if( menu.title ){
          //console.log("====filterRoleRouter======>",item.name , )
          item.meta.title = menu.title
          item.meta.moduleId = menu.moduleId
          item.meta.icon = menu.icon
        }
        _routers.push(item)
        if (item.children) {
          item.children = filterRoleRouter(item.children, names, menus)
        }
      }
    })
    //console.log("1111====> push ", _routers  )
    return _routers
  }