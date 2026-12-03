import request from "./request.js";


export const getLogs = function(data){
 return request.get('/logs',{
  params:data
 })
} 

