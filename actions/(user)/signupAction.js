"use server"

import { prisma } from "../../lib/db"
import bcrypt from 'bcryptjs'
import jwt from "jsonwebtoken"

export const signupUser=async(formData)=>{

const profileImg=formData.get("profile")
const name=formData.get("name") 
const handle=formData.get("handle") 
const email=formData.get("email")
const password=formData.get("password")


// if(!profileImg || !username?.value || !email?.value || !password?.value){
// return {success:false, message:"all fields are required"}
// }


const exists= await prisma.users.findUnique({
    where:{email:email}
})
if(exists){
    return {success:false, message:"email already exists"}
}

 const salt= await bcrypt.genSalt(10)

const hash= await bcrypt.hash(password,salt)



const user=await prisma.users.create({
    data:{
       profileImg,
       name,
       handle,
       email,
       password:hash
        
    } 
})

return {success:true,user}



}