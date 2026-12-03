import request from "./request.js";


export const Upload = (file)=>{
 return request.post('/upload/image',{
  header:{
   
  },
  data:{
   file:file
  }
 })
}