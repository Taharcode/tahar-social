"use server"
import { prisma } from "../../lib/db"
import { cookies } from "next/headers"
import jwt from 'jsonwebtoken'

export const currentUserProfile=async()=>{

    const cookieStore=await cookies()
    const token=cookieStore.get('token')?.value
    if (!token) return { success: false, error: "Unauthorized. Please log in." }
    

    try{
    const decoded=jwt.verify(token,process.env.SECRET) 
     
    const userId=typeof decoded==="object" ? decoded?.userId || decoded?.id :decoded
if (!userId) {
        return { success: false, error: "Invalid token structure" };
    }


    
const user=await prisma.users.findUnique({
    where:{id:userId},
    select:{
        id:true,
        profileImg:true,
        name:true,
        handle:true,
    }
})

return {success:true,user}

    }catch (error) {
  
        return { success: false, error: "Session expired or invalid. Please log in again." }
    }


}