"use server"

import { cookies } from "next/headers"
import { prisma } from "../../lib/db"
import jwt from 'jsonwebtoken'
import { revalidatePath } from "next/cache"

export const addPost = async (formData) => {
    const text = formData.get('text')?.trim()
    const photo = formData.get('photo')

    const photoUrl = typeof photo === 'string' && photo.trim() !== "" ? photo : null

    // Prevent submission if both text and photo are empty
    if (!text && !photoUrl) {
        return { success: false, error: "Post cannot be empty." }
    }

    const cookieStore = await cookies()
    const token = cookieStore.get('token')?.value
    if (!token) return { success: false, error: "Unauthorized. Please log in." }

    try {
        const decoded = jwt.verify(token, process.env.SECRET) 
        const userId = typeof decoded === "object" ? decoded?.userId || decoded?.id : decoded

        const post = await prisma.posts.create({
            data: {
                text: text || null,
                photo: photoUrl,
                userId: userId
            }
        })

        revalidatePath('/')
        return { success: true, post }
    } catch (error) {
        console.error("Failed to create post:", error)
        return { success: false, error: "Failed to create post" }
    }
}

export const deletePost = async (postId) => {
    const cookieStore = await cookies()
    const token = cookieStore.get('token')?.value
    if (!token) return { success: false, error: "Unauthorized." }

    try {
        const decoded = jwt.verify(token, process.env.SECRET) 
        const userId = typeof decoded === "object" ? (decoded?.userId || decoded?.id) : decoded

        const post = await prisma.posts.findUnique({
            where: { id: postId }
        })

        if (!post || post.userId !== userId) {
            return { success: false, error: "Unauthorized to delete this post." }
        }

        await prisma.posts.delete({
            where: { id: postId }
        })

        revalidatePath('/')
        return { success: true }
    } catch (error) {
        return { success: false, error: "Failed to delete post." }
    }
}