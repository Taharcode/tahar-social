"use server"

import { cookies } from "next/headers"
import { prisma } from "../../lib/db"
import jwt from 'jsonwebtoken'
import { revalidatePath } from "next/cache"

export const feed = async () => {
    const cookieStore = await cookies()
    const token = cookieStore.get('token')?.value
    
    let currentUserId = null
    if (token) {
        try {
            const decoded = jwt.verify(token, process.env.SECRET)
            currentUserId = typeof decoded === "object" ? (decoded?.userId || decoded?.id) : decoded
        } catch (e) {}
    }

    const posts = await prisma.posts.findMany({
        include: {
            user: { select: { id: true, name: true, handle: true, profileImg: true } },
            _count: { select: { like: true } },
            like: {
                include: {
                    user: {
                        select: {
                            id: true,
                            name: true,
                            profileImg: true
                        }
                    }
                },
                take: 3 // Limit to latest 3 likers for the avatars
            }
        },
        orderBy: { createdAt: "desc" }



    })


    return { success: true, posts, currentUserId }

}