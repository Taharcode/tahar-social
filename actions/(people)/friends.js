"use server"

import { prisma } from "../../lib/db"
import { cookies } from "next/headers"
import jwt from 'jsonwebtoken'

export const myFriends = async () => {
    const cookieStore = await cookies()
    const token = cookieStore.get('token')?.value
    if (!token) return { success: false, error: "Unauthorized. Please log in." }

    try {
        const decoded = jwt.verify(token, process.env.SECRET) 
         
        const userId = typeof decoded === "object" ? (decoded?.userId || decoded?.id) : decoded
        if (!userId) {
            return { success: false, error: "Invalid token structure" }
        }

        // Fetch mutual friends (users you follow who also follow you back) in a single optimized query
        const mutualFollows = await prisma.follows.findMany({
            where: {
                followersId: userId,
                // Include only those whom you follow who ALSO follow you back
                following: {
                    followers: {
                        some: { followingId: userId }
                    }
                }
            },
            select: {
                following: {
                    select: {
                        id: true,
                        name: true,
                        profileImg: true,
                        handle: true,
                    }
                }
            }
        })

        // Extract the user profiles directly
        const friends = mutualFollows.map(item => item.following)

        return { success: true, friends }

    } catch (error) {
        console.error("Error fetching friends:", error)
        return { success: false, error: "Session expired or invalid. Please log in again." }
    }
}