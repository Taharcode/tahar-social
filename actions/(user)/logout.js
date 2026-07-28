"use server"

import { revalidatePath } from "next/cache"
import { cookies } from "next/headers"


export const userLogout=async()=>{
    const cookieStore=await cookies()
    cookieStore.delete('token')
    revalidatePath('/')
}