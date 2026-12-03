import Vue from 'vue'
import Vuex from 'vuex'
import { login,checkLogin,addBalance,getBalance,getOrderCount,getcartCount,refresh } from '../api/user'

Vue.use(Vuex)

const store = new Vuex.Store({
 state:{
  isLogin:false,
  cartCount:0,
  orderCount:0,
  balance:0,
  token:''
  
 },
 mutations:{
  SET_ISLOGIN(state,isLogin){
   state.isLogin = isLogin
  },
  SET_CARCOUNT(state,cartCount){
   state.cartCount = cartCount
  },
  SET_ORDERCOUNT(state,orderCount){
   state.orderCount = orderCount
  },
  SET_BALANCE(state,balance){
   state.balance = balance
  },
  SET_TOKEN(state,val){
   state.token = val
    localStorage.setItem('token',val)
  }

 },
 actions:{
  async fetchGetOrderCount({commit}){
   return await getOrderCount().then(res=>{
     if(res.code == 200){
         commit('SET_ORDERCOUNT',res.data)
     }
     
    })
  },

  async fetchGetCartCount({commit}){
  return await getcartCount().then(res=>{
     if(res.code == 200){
         commit('SET_CARCOUNT',res.data)
     }
     
    })
  },

  async fetchGetBalance({commit}){
  return await getBalance().then(res=>{
     if(res.code == 200){
         commit('SET_BALANCE',res.data.balance)
     }
     
    })
  },
  async fetchRefresh({commit}){
  return await refresh().then(res=>{
     if(res.code == 200){
         commit('SET_TOKEN',res.data)
         return res.data
     }
     
    })
  },

  
 },
 getters:{

 }
})

export default store