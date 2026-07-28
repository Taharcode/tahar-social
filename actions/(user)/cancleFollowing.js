"use server"
import { cookies } from "next/headers"
import jwt from 'jsonwebtoken'
import { prisma } from "../../lib/db"
import { revalidatePath } from "next/cache"

export const cancelRequest = async (targetUserId) => {
   const cookieStore = await cookies()
    const token = cookieStore.get('token')?.value

    if (!token) return { success: false, message: "Unauthorized" }

    const decoded = jwt.verify(token, process.env.SECRET)
    const currentUserId = typeof decoded === 'object' ? decoded?.userId || decoded?.id : decoded


    
        const follow = await prisma.follows.delete({
            where: {
                followingId_followersId: {
                    followingId:targetUserId,
                    followersId:currentUserId
                }
            }
        })
    revalidatePath('/')

    return { success: true,follow, message: "You removed this user successfully" }
}





