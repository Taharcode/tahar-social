"use server"

import { prisma } from "../../lib/db"
import { cookies } from "next/headers"
import jwt from 'jsonwebtoken'

export const myfollowers = async () => {
    const cookieStore = await cookies()
    const token = cookieStore.get('token')?.value
    if (!token) return { success: false, error: "Unauthorized. Please log in." }

    try {
        const decoded = jwt.verify(token, process.env.SECRET) 
        const userId = typeof decoded === "object" ? (decoded?.userId || decoded?.id) : decoded
        if (!userId) {
            return { success: false, error: "Invalid token structure" }
        }

        // Simplify the complex NOT-OR nested tree by using Prisma's relation filters directly
        const rawFollowers = await prisma.follows.findMany({
            where: {
                followingId: userId,
               
                // Cleanly check that the follower does NOT have a follow record back to you
                followers: {
                    following: {
                        none: { followersId: userId }
                    }
                }
            },
            select: {
                followers: {
                    select: {
                        id: true,
                        profileImg: true,
                        name: true,
                        handle: true,
                    }
                }
            },
            take: 3
        })

        const followers = rawFollowers.map(item => item.followers)

        return { success: true, followers, userId }

    } catch (error) {
        return { success: false, error: "Session expired or invalid. Please log in again." }
    }
}