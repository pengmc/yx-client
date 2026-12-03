import request from "./request.js";


export const getCoupon = function(data){
 return request.get('/coupon/',{
  params:data
 })
} 


export const receive = function(data){
 return request.post('/coupon/receive/',data)
} 