"use server"
import { prisma } from "../../lib/db"


export const suggesstionUsers=async()=>{

try{
const user=await prisma.users.findMany({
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