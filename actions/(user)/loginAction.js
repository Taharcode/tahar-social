"use server"
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { prisma } from '../../lib/db'
import { cookies } from 'next/headers'





const accessToken=(id)=>{
    return jwt.sign({id},process.env.SECRET,{expiresIn:"7d"})
}



export const loginUser=async(formData)=>{
const email=formData.get('email')
const password=formData.get('password')

 

const user= await prisma.users.findUnique({
    where:{email:email}
})

if(!user){
    return {success:false,message:"user not exists"}
}

const match= await bcrypt.compare(password,user.password,)
if(!match){
        return {success:false,message:"password is incorrect"}
}

const token=accessToken(user.id)
 await savetoken(token)


return {success:true,email,token}


}

const savetoken= async(tokenid)=>{
const cookieStore= await cookies()
cookieStore.set('token',tokenid,{
      httpOnly:true,
    secure:process.env.NODE_ENV==="production",
    sameSite:"strict",
    maxAge:2 * 24 * 60 * 60,
    path:"/"
})

}