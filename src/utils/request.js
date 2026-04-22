import axios from 'axios'

const service = axios.create({
    baseURL: '', // 改成你的后端地址
    timeout: 10000
})

// 请求拦截
service.interceptors.request.use(config => {
    const token = localStorage.getItem('token')
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

// 响应拦截
service.interceptors.response.use(
    res => res.data,

    err => {
        console.error('API Error:', err)
        return Promise.reject(err)
    }
)

export default service