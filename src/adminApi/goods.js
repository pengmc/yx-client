import request from "./request.js";


export const updateGoods = function(data){
 return request.put('/goods/',data)
} 

export const deleteGoods = function(id){
 return request.delete('/goods/'+id)
} 

export const goodsDetail = function(id){
 return request.get('/goods/'+id)
}
export const AddGoods = function(data){
 return request.post('/goods/create-with-skus/',data)
} 