import request from "./request.js";


export const goods = function(data){
 return request.get('/goods/',{
  params:data
 })
} 

export const goodsBuy = function(data){
 return request.post('/goods/buy/',data)
} 

export const cartDelets = function(data){
 return request.post('/goods/cartDelets/',data)
} 


export const goodsPay = function(data){
 return request.post('/goods/pay/',data)
} 

export const cenclePay = function(data){
 return request.post('/goods/cancleOrder/',{
  orderId:data.orderId
 })
} 

export const setOrderStatus = function(data){
 return request.post('/goods/setOrderStatus/',data)
} 

export const goodsDetail = function(id){
 return request.get('/goods/detail/'+id)
}




export const getOrders = function(data){
 return request.get('/goods/orders/',{
  params:data
 })
} 

export const getOrdersItem = function(data){
 return request.post('/goods/ordersItem/',data)
} 
export const AddGoods = function(data){
 return request.post('/goods/addGoods/',data)
} 
export const deleteGoods = function(data){
 return request.post('/goods/deleteGoods/',data)
} 
