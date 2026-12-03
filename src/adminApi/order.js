import request from "./request.js";

export const getCoupon = function(data){
 return request.get('/Coupon/usercoupon')
} 

export const preview = function(data){
 return request.post('/pricing/preview',data)
} 
