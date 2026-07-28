//app/api/uploadthing/core.js
import { createUploadthing } from "uploadthing/next";
const f=createUploadthing()


export const ourFileRouter={
profile: f({image: {maxFileSize:"4MB",maxFileCount:1}})

.onUploadComplete(async({file})=>{
   return {url:file.ufsUrl}
   }),
   
   
   photo: f({image: {maxFileSize:"4MB",maxFileCount:1}})
.onUploadComplete(async({file})=>{
   return {url:file.ufsUrl}
   }) 
}
