"use client"

import { Trash2, Edit } from 'lucide-react'
import { deletePost } from '../actions/(posts)/postAction' // adjust path as needed

function Deletpost({ postId }) {
    async function handleDelete() {
        if (confirm("Are you sure you want to delete this post?")) {
            await deletePost(postId)
        }
    }

    return (
        <div className="flex items-center gap-2">
            <button 
                onClick={handleDelete} 
                className="p-1 hover:bg-stone-100 rounded-full text-stone-400 hover:text-red-500 transition"
                title="Delete post"
            >
                <Trash2 size={16} />
            </button>
        </div>
    )
}

export default Deletpost