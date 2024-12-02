import { getUserInfo } from '@/api/base/user'
import tokenStorage from '@/utils/cookie'
import Storage from '@/utils/storage'
import { defineStore } from "pinia"
import router, { routes, moduleIds } from '@/router'
import { UserState } from './types'
import { userInfoFace, modulesFace, } from '@/interface/baseuserFace'
import { DataFace as menuDataFace } from "@/interface/menuFace"
import { markRaw } from 'vue'
import layout from '@/components/layout/index.vue'
let Module = import.meta.glob("../view/**/*.vue");

export function getChildren(data: any[]) {
  const array = [] as any
  data.forEach(x => {
    const children = JSON.parse(JSON.stringify(x))
    children.component = Module[`../view/${x.component}`]
    children.meta = { title: children.title }
    array.push(children)
  })
  return array
}

export const usePermissionStore = defineStore({
  id: "permission",
  state: () => {
    return {
      routers: routes,
      asyncRouters: [] as any[],
      menuRouters: [] as any[],
      leftMenu: [],
      orgCode: "",
      myModules: [] as modulesFace[],
      MouduleIndex: "",
      buttons: Object as { [key: string]: any }
    }
  },
  actions: {
    createRoutes() {
      let userstr = tokenStorage.getAdminUser()
      if (!userstr) return Promise.reject()
      let user: UserState = JSON.parse(userstr)

      return new Promise(async (resolve, reject) => {
        let data = await getUserInfo<userInfoFace>({ userId: '' })
        data.routerList.forEach((item: any) => {
          item.component = layout
          if (item.children != null) {
            item.children = getChildren(item.children)
          }
        })
        this.orgCode = data.orgCode
        this.myModules = data.modules.sort((a, b) => {
          let ap = moduleIds.indexOf(a.moduleId)
          let bp = moduleIds.indexOf(b.moduleId)
          return ap - bp
        })
        this.buttons = []
        data.funcElems.forEach((item: any) => {
          this.buttons[item.code] = true
        })
        console.log('this.buttons', this.buttons);

        let moduleId = Storage.getItem("moudule_index")
        if (moduleId) {
          await this.setAsyncRouter(moduleId, data.routerList)
        } else {
          await this.setAsyncRouter(this.myModules[0].moduleId, data.routerList)
        }
        resolve(true)
      })
    },
    setModuleIndex(index: any) {
      //console.log("1111====> setModule ", index )                       
      Storage.setItem("moudule_index", index)
      this.MouduleIndex = index
      this.menuRouters = this.asyncRouters.filter((item: any) => {
        if (!item.meta) return true
        if (item.meta.moduleId === this.MouduleIndex) return true
        return false
      })
    },
    setAsyncRouter(index: any, routerList: string[]) {
      return new Promise((resolve) => {
        let funcMenus: menuDataFace[] = []
        this.myModules.forEach((item: any) => {
          funcMenus = funcMenus.concat(item.funcMenus)
        })
        let menus = new Map()
        let names: string[] = funcMenus.map((item) => {
          menus.set(item.code, item)
          return item.code
        })

        let accessedRouters = filterRoleRouter(routerList, names, menus)
        //console.log("222====> push ",  accessedRouters)
        this.routers = routes.concat(accessedRouters)
        accessedRouters.unshift(routes[0])
        accessedRouters.forEach(route => {
          router.addRoute(route)
        })
        // console.log('router', router);

        this.asyncRouters = accessedRouters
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
function filterRoleRouter(routers: any[], names: string[], menus: Map<string, any>) {
  const _routers = [] as any[]
  routers.forEach(item => {
    if (names.includes(item.name)) {
      if (typeof item.component == 'object') {
        item.component = markRaw(item.component)
      } else {
        item.component = item.component
      }
      item.meta = item.meta ? item.meta : {}
      let menu = menus.get(item.name)
      if (menu.title) {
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