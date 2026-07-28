"use server"
import { cookies } from "next/headers"
import jwt from 'jsonwebtoken'
import { prisma } from "../../lib/db"
import { revalidatePath } from "next/cache"

export const FollowUser = async (targetUserId) => {
    const cookieStore = await cookies()
    const token = cookieStore.get('token')?.value

    if (!token) return { success: false, message: "Unauthorized" }

    const decoded = jwt.verify(token, process.env.SECRET)
    const currentUserId = typeof decoded === 'object' ? decoded?.userId || decoded?.id : decoded

    // Add this check to prevent self-following
    if (currentUserId === targetUserId) {
        return { success: false, message: "You cannot follow yourself." }
    }

    const isFollowing = await prisma.follows.findUnique({
        where: {
            followingId_followersId: {
                followingId: targetUserId,
                followersId: currentUserId
            }
        }
    })

    if (isFollowing) {
        return { success: false, message: "You already follow this user" }
    }

    const follow = await prisma.follows.create({
        data: {
            followingId: targetUserId,
            followersId: currentUserId
        }
    })
revalidatePath('/')
    return { success: true, message: "You followed this user successfully" }
}