import axios from 'axios'

import { Message } from 'element-ui' // 顶部引入
import store from '../store';

// 生产环境换成真实的后端域名
const baseURL = process.env.NODE_ENV === 'development' ? '/api' : '/api/'

let isUnauthorized = false;
let failedQueue = [];          // 等待队列


// 2. 创建 axios 实例
const request = axios.create({
  baseURL: baseURL, 
  timeout: 10000, // 请求超时时间：10秒
  withCredentials: true,   // ★ 所有请求自动带 Cookie
})

request.interceptors.request.use((config)=>{

 // 从本地存储拿 Token (注意这里是从浏览器拿)
    const token = localStorage.getItem('token')
    if (token) {
      // 🚀 重点：后端鉴权中间件要求的格式是 'Bearer <token>'
      config.headers.Authorization = `Bearer ${token}` 
    }

    return config // 必须 return config，否则请求发不出去
},
error => {
    console.error('请求报错:', error)
    return Promise.reject(error)
  })

  const processQueue = (error, token = null) => {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) reject(error);
    else resolve(token);
  });
  failedQueue = [];
};

request.interceptors.response.use((response)=>{
 // 后端返回的数据都在 response.data 里
    const res = response.data
    console.log(res);
    
 if(res.code == 200){
   return res
 } else {
    // 业务报错（比如余额不足、库存不足）
    // 这里可以弹出提示框（Element UI / Ant Design 等）
    Message.error( res.msg || '请求失败');
    return res
  }
},
async error => {
    // HTTP 状态码报错（如 401 未登录，500 服务器崩溃）
    console.log(error.response);
    
    if (error.response) {
      const original = error.config;
    const status = error.response.status;
      // 不是 401，或这个请求已经重试过，直接抛出
    if (status !== 401 || original._retry) {
        Message.error( error.response.data.msg || '网络请求报错');
      return Promise.reject(error);
    }
    // 刷新接口本身返回 401：不能再触发刷新，直接跳登录
    if (original.url.includes('/auth/refresh')) {
      // handleLogout();
      store.commit("SET_ISLOGIN",true)
        Message.error('未登录或 Token 过期，请重新登录');

      return Promise.reject(error);
    }

    // 已有刷新在进行：排队等待，不重复刷新
    if (isUnauthorized) {
      return new Promise((resolve, reject) => {
        failedQueue.push({ resolve, reject });
      }).then(token => {
        original.headers.Authorization = `Bearer ${token}`;
        // 🚀 修复：防止 baseURL 重复拼接
        original.baseURL = '/api'; 
        // 如果 original.url 已经以 /api 开头，说明被污染了，手动切掉
        if (original.url.startsWith('/api/')) {
          original.url = original.url.replace('/api/', '/');
        }
        return request(original);
      }); 
    }
    isUnauthorized = true


      try {
      // ★ 必须 await，拿到新 token
      const newToken = await store.dispatch('fetchRefresh');

      processQueue(null, newToken);          // 成功：放行队列
      original.headers.Authorization = `Bearer ${newToken}`;
      // 🚀 修复：防止 baseURL 重复拼接
      original.baseURL = '/api'; 
      // 如果 original.url 已经以 /api 开头，说明被污染了，手动切掉
      if (original.url.startsWith('/api/')) {
        original.url = original.url.replace('/api/', '/');
      }
      return request(original);                   // 重试原请求

    } catch (refreshError) {
      processQueue(refreshError, null);       // 失败：队列统一 reject
      // handleLogout();
        Message.error( error.response.data.msg || '网络请求报错');

      return Promise.reject(refreshError);

    } finally {
      isUnauthorized = false;                   // ★ 必须释放锁
    }

    }
    return Promise.reject(error)
  })

export default request