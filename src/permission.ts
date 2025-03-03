import router from './router'

const whiteList = ['/login']

router.beforeEach((to, from, next) => {
    const token = sessionStorage.getItem('token')


    if (token) {
        // 1. 用户已登录，则不允许进入login
        if (to.path === '/login') {
            next('/')
        } else {
            next()
        }
    } else {
        console.log('to', to);

        // 2. 用户未登录，则只允许进入login
        // 判断要跳转的页面有没有再白名单内,不在的话就跳转login页面
        next('/login')
    }
})