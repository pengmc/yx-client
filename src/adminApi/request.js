import axios from 'axios'

import { Message } from 'element-ui' // 顶部引入
import store from '../store';

// 生产环境换成真实的后端域名
const baseURL = process.env.NODE_ENV === 'development' ? '/adminapi' : '/adminapi/'

let isUnauthorized = false;

// 2. 创建 axios 实例
const request = axios.create({
  baseURL: baseURL, 
  timeout: 10000 // 请求超时时间：10秒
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

  let failedQueue = []
const processQueue = (error, token = null) => {
  failedQueue.forEach(({ resolve, reject }) => {
        if (error) reject(error);
        else {
          resolve(token)
        };
  });
  failedQueue = [];
};
let queuePromise = Promise.resolve()

let time = 0
// 1. 封装一个支持 Promise 的定时器函数
const sleep = (ms, fun) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      fun()
      console.log(`执行完毕 (耗时 ${time += ms}ms)`);
      resolve(); // 定时器结束后，点亮 Promise 的绿灯
    }, ms);
  });
};



// 3. 添加任务的方法（不管你什么时候调用，都会自动排队）
const addTask = (ms,fun) => {
  // 核心魔法：将新任务追加到上一个 Promise 的 .then 后面
  queuePromise = queuePromise.then(() => sleep(1000,fun));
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
 error => {
    // HTTP 状态码报错（如 401 未登录，500 服务器崩溃）
    console.log(error.response);
    
    if (error.response) {
      if (error.response.status === 401) {
        if(!isUnauthorized){

          isUnauthorized = true
        // 4. 错误提示（红色图标）
        Message.error('未登录或 Token 过期，请重新登录');
        localStorage.removeItem('token') // 清除过期 Token
        store.commit('SET_ISLOGIN',true)
          // window.location.href = '/' // 跳转到登录页
        }
      } else {
        if(error.response.data.message && error.response.data.message[0]){
          
          error.response.data.message.map(async item=>{
           addTask(1000,()=> Message.error( item || '网络请求报错'))
            new Promise((resolve,reject)=>{
              failedQueue.push({ resolve, reject })
            }).then(res=>{
              
              //  sleep(1000,()=> Message.error( item || '网络请求报错'))
            })
          })

          processQueue(null,true)
          return
        }
        Message.error( error.response.data.msg || error.response.msg || '网络请求报错');
      }

    }
    return Promise.reject(error)
  })

export default request