"use server"
import { prisma } from "../../lib/db"
import { cookies } from "next/headers"
import jwt from 'jsonwebtoken'

export const currentUserProfile = async () => {
    const cookieStore = await cookies()
    const token = cookieStore.get('token')?.value
    if (!token) return { success: false, error: "Unauthorized. Please log in." }
    
    try {
        const decoded = jwt.verify(token, process.env.SECRET) 
        const userId = typeof decoded === "object" ? decoded?.userId || decoded?.id : decoded
        
        if (!userId) {
            return { success: false, error: "Invalid token structure" };
        }

        const user = await prisma.users.findUnique({
            where: { id: userId },
            select: {
                id: true,
                profileImg: true,
                name: true,
                handle: true,
                createdAt: true,
                _count: {
                    select: {
                        following: true,
                        followers: true,
                        post: true,
                        like: true,
                    }
                },
                post: {
                    orderBy: { createdAt: 'desc' },
                    take: 10,
                    include: {
                        _count: { select: { comment: true, like: true } }
                    }
                },
                like: {
                    orderBy: { createdAt: 'desc' },
                    take: 10,
                    include: {
                        post: {
                            include: {
                                user: { select: { name: true, handle: true, profileImg: true } },
                                _count: { select: { comment: true, like: true } }
                            }
                        }
                    }
                }
            }
        })

        if (!user) return { success: false, error: "User not found" };

        const mediaPosts = user.post.filter(p => p.mediaUrl); 

        const formattedUser = {
            ...user,
            followingCount: user._count.following,
            followersCount: user._count.followers,
            postsCount: user._count.post,
            likesCount: user._count.like,
            mediaPosts,
            likedPosts: user.like.map(l => l.post).filter(Boolean)
        }

        return { success: true, user: formattedUser }

    } catch (error) {
        return { success: false, error: "Session expired or invalid. Please log in again." }
    }
}