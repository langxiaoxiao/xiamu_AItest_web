export const setToken = (token) => {
    localStorage.setItem('token', token)
}

export const getToken = () => {
    return localStorage.getItem('token')
}

export const removeToken = () => {
    localStorage.removeItem('token')
}

import request from '@/utils/request'
export const loginApi = (data) => {
    return request({
        url: '/api/login',
        method: 'POST',
        data
    })
}
