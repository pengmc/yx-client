import request from "./request.js";


export const login = function(data){
 return request.post('/users/login',data)
} 

export const register = function(data){
 return request.post('/users/register',data)
} 

export const getUser = function(data){
 return request.get('/users/getUser/')
} 

export const checkLogin = function(){
 return request.post('/users/checkLogin')
} 


export const loginOut = function(){
 return request.post('/users/logout')
} 

export const userAddCart = function(data){
 return request.post('/users/addCart/',data)
} 



export const getCartList = function(data){
 return request.post('/users/cartList/',data)
} 

export const deleteCart = function(data){
 return request.post('/users/deleteCart/',data)
} 


export const editcart = function(data){
 return request.post('/users/editcart/',data)
} 

export const editAll = function(data){
 return request.post('/users/editAll/',data)
} 

export const addBalance = function(data){
 return request.post('/users/addbalance/',{
  balance:data.balance
 })
} 

export const getBalance = function(data){
 return request.get('/users/getbalance/')
} 

export const getOrderCount = function(data){
 return request.get('/users/getOrderCount/')
} 

export const getcartCount = function(data){
 return request.get('/users/getcartCount/')
} 

export const refresh = function(data){
 return request.post('/users/auth/refresh/')
} 


export const getOrderToken = function(data){
 return request.get('/users/getOrderToken/')
} 

export const getStatus = function(data){
 console.log(data);
 
 return request.get('/goods/status/'+data)
} 

