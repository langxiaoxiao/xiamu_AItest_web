import { createRouter, createWebHistory } from 'vue-router'
import Login from '@/views/login/Login.vue'
import Layout from '@/layout/Layout.vue'
import Dashboard from '@/views/dashboard/Index.vue'
import { getToken } from '@/utils/auth'

const routes = [
    { path: '/login', component: Login },
    {
        path: '/',
        component: Layout,
        children: [
            { path: '', component: Dashboard }
        ]
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

// 登录拦截
router.beforeEach((to, from, next) => {
    const token = getToken()
    if (!token && to.path !== '/login') {
        next('/login')
    } else {
        next()
    }
})

export default router