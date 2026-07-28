"use server"

import { cookies } from "next/headers"
import { prisma } from "../../lib/db"
import jwt from 'jsonwebtoken'
import { revalidatePath } from "next/cache"

export const addComment = async (postId, commentText) => {
    const cookieStore = await cookies()
    const token = cookieStore.get('token')?.value
    if (!token) return { success: false, error: "Unauthorized. Please log in." }

    try {
        const decoded = jwt.verify(token, process.env.SECRET) 
        const userId = typeof decoded === "object" ? (decoded?.userId || decoded?.id) : decoded
        if (!userId) return { success: false, error: "Invalid token structure" }

        if (!commentText || commentText.trim() === "") {
            return { success: false, error: "Comment cannot be empty" }
        }

        const newComment = await prisma.comments.create({
            data: {
                comment: commentText,
                userId: userId,
                postId: postId
            },
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        profileImg: true,
                        handle: true
                    }
                }
            }
        })

        revalidatePath('/')

        return { success: true, comment: newComment }
    } catch (error) {
        return { success: false, error: "Something went wrong. Please try again." }
    }
}

export const getComments = async (postId) => {
    try {
        const comments = await prisma.comments.findMany({
            where: { postId },
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        profileImg: true,
                        handle: true
                    }
                }
            },
            orderBy: { id: "asc" } // Or add createdAt to your schema if you want chronological sorting
        })

        return { success: true, comments }
    } catch (error) {
        return { success: false, error: "Failed to load comments" }
    }
}