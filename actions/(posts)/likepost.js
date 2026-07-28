"use server"

import { cookies } from "next/headers"
import { prisma } from "../../lib/db"
import jwt from 'jsonwebtoken'
import { revalidatePath } from "next/cache"




export const likedPost=async(postid)=>{


const cookieStore=await cookies()
const token=cookieStore.get('token')?.value
if (!token) return { success: false, error: "Unauthorized. Please log in." }

const decoded=jwt.verify(token,process.env.SECRET) 
const userId=typeof decoded==="object" ? decoded?.userId || decoded?.id :decoded

const isliked=await prisma.likes.findUnique({
     where:{
    userId_postId:{
        userId:userId,
        postId:postid   
    }
}
})




if(isliked){

await prisma.likes.delete({
    where:{
    userId_postId:{
        userId:userId,
        postId:postid   
    }
}
})


}else{

await prisma.likes.create({
        data:{
           userId:userId,
           postId:postid
        }
    })



}

const newCount=await prisma.likes.count({
   where:{postId:postid} 
})

  revalidatePath('/')

return{
    success:true,
    liked:!isliked,
    newCount,
    message:isliked ? 'you liked' :'you disliked'
}

  


}