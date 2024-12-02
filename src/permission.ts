import router from './router'
// import store from './store'
//import Storage from '@/utils/storage'
import tokenStorage from '@/utils/cookie'
import token from '@/utils/cookie'
import { usePermissionStore } from "@/store/permission"
import { useUserStore } from "@/store/user"
import { sysName } from "@/router"

router.beforeEach((to, from, next) => {
    if (typeof (to.meta.title) == "string") {
        document.title = sysName + '-' + to.meta.title
    } else {
        document.title = sysName
    }
    const refreshToken = tokenStorage.getRefreshToken() //Storage.getItem('admin_refresh_token')
    const store = usePermissionStore()
    if (refreshToken) {
        if (["/login"].indexOf(to.path) !== -1) {
            next({ path: "/" })
        } else {
            if (store.asyncRouters.length === 0) {
                store.createRoutes().then(() => {
                    next({ ...to, replace: true })
                }).catch((err) => {
                    //   console.log(err)
                    const userStore = useUserStore()
                    userStore.fedLogoutAction()
                    next(`/login`)
                })
            } else {
                next()
            }

        }
    } else {

        if (["/login"].indexOf(to.path) !== -1) {
            next()
        } else {
            next(`/login`)
        }
    }
})