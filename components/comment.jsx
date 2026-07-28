"use client"

import React, { useState, useEffect, useTransition } from 'react'
import Image from 'next/image'
import { addComment, getComments } from '../actions/(posts)/comments'

function Comment({ postId }) {
    const [isOpen, setIsOpen] = useState(false)
    const [comments, setComments] = useState([])
    const [text, setText] = useState("")
    const [isPending, startTransition] = useTransition()

    const toggleCommentBox = async () => {
        if (!isOpen) {
            const res = await getComments(postId)
            if (res.success) {
                setComments(res.comments)
            }
        }
        setIsOpen(!isOpen)
    }

    const handleSend = async (e) => {
        e.preventDefault()
        if (!text.trim()) return

        startTransition(async () => {
            const res = await addComment(postId, text)
            if (res.success) {
                setComments((prev) => [...prev, res.comment])
                setText("")
            }
        })
    }

    return (
        <div className="flex flex-col w-full">
            <p onClick={toggleCommentBox} className="text-stone-600 px-10 cursor-pointer text-sm">
                {isOpen ? "Hide comments" : "View all comments"}
            </p>

            {isOpen && (
                <div className="px-10 mt-3 flex flex-col gap-3">
                    <div className="flex flex-col gap-2 max-h-40 overflow-y-auto scrollbar-none">
                        {comments.length > 0 ? (
                            comments.map((c) => (
                                <div key={c.id} className="flex items-start gap-2 text-sm bg-stone-50 p-2 rounded-lg">
                                    <div className="relative w-6 h-6 shrink-0">
                                        <Image src={c.user.profileImg} fill alt="user" className="rounded-full object-cover" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="font-semibold text-xs">{c.user.name}</span>
                                        <p className="text-stone-700">{c.comment}</p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="text-xs text-stone-400">No comments yet. Be the first!</p>
                        )}
                    </div>

                    <form onSubmit={handleSend} className="flex gap-2 mt-1">
                        <input
                            type="text"
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            placeholder="Add a comment..."
                            className="text-xs border border-stone-300 rounded-full px-3 py-1.5 outline-none w-full"
                        />
                        <button 
                            type="submit" 
                            disabled={isPending}
                            className="text-xs bg-black text-white px-3 py-1.5 rounded-full font-medium disabled:opacity-50"
                        >
                            {isPending ? "Posting..." : "Post"}
                        </button>
                    </form>
                </div>
            )}
        </div>
    )
}

export default Comment