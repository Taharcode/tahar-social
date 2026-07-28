"use client"

import {Heart} from 'lucide-react'
import {likedPost} from '../actions/(posts)/likepost'
import { useState } from 'react'

function Like({id, liked, count}) {
    const [isLiked, setIsLiked] = useState(liked)
    const [counter, setCounter] = useState(count)

    async function likePost() {
        setCounter(isLiked ? counter - 1 : counter + 1)
        setIsLiked(!isLiked)
        
        const res = await likedPost(id)
        if (res.success) {
            setCounter(res.newCount)    
            setIsLiked(res.liked)
        }
    }

    return (
        <div className="flex items-center gap-1.5">
            <Heart onClick={likePost} size={18} fill={isLiked ? 'red' : 'none'} color={isLiked ? 'red' : 'gray'} className="rounded-full cursor-pointer"/>
            <span className="text-xs text-stone-600 font-medium">{counter}</span>
        </div>
    )
}

export default Like