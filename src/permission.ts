import router from './router'

router.beforeEach((to, from, next) => {
    const token = sessionStorage.getItem('token')
    if (token) {
        next()
    } else {
        next({ path: '/' })
    }
})