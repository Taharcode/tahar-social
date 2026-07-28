import React from 'react'
import Image from "next/image";
import {Bookmark, Heart, MessageCircle, Share2, Trash2} from 'lucide-react'
import Addmainpost from './addmainpost';
import {formatDistanceToNow} from "date-fns";
import Like from './like';
import {feed} from '../actions/(posts)/showFeed'
import {deletePost} from '../actions/(posts)/postAction'
import Comment from './comment';
import EmptyPostCard from './emptyPostCard';

async function Main({user}) {
    const feedData = await feed()
    const posts = feedData.posts
    const currentUserId = feedData.currentUserId

    return (
        <main className="py-4 overflow-y-scroll relative scrollbar-none pb-20 w-90">
            <div className='flex flex-col mt-3.5'>
                <div>
                    <Addmainpost user={user}/>
                </div>

                <div className='mt-7'>
                    {posts && posts.length > 0 ? posts.map(post => {
                        const hasLiked = post.like.some(l => l.userId === currentUserId)
                        const likers = post.like.map(l => l.user).filter(Boolean)
                        const totalLikes = post._count.like
                        const isAuthor = post.userId === currentUserId

                        return (
                            <div key={post.id} className="mt-6.5 py-4 pb-4 px-4 rounded-xl bg-white flex flex-col gap-4 relative"> 
                                <div className="flex justify-between items-center">
                                    <div className="flex gap-3 items-center">
                                        <div className='relative w-7 h-7'>
                                            <Image src={post.user.profileImg} fill alt="img" className="rounded-full object-cover"/>
                                        </div>
                                        <div>
                                            <h2 className="font-bold">{post.user.name}</h2>
                                            <p className="text-sm capitalize text-black/60">{formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}</p>
                                        </div>
                                    </div>

                                    {/* Show delete button only if the current user owns the post */}
                                    {isAuthor && (
                                        <form action={async () => {
                                            "use server"
                                            await deletePost(post.id)
                                        }}>
                                            <button type="submit" className="text-gray-400 hover:text-red-600 transition-colors cursor-pointer">
                                                <Trash2 size={18} />
                                            </button>
                                        </form>
                                    )}
                                </div>

                                <p>{post?.text}</p>
                                {post?.photo && (
                                    <div className="relative w-full h-60 mt-2">
                                        <Image src={post.photo} alt="post image" fill className="rounded-xl object-cover"/>
                                    </div>
                                )}

                                <div className="flex justify-between">
                                    <div className="flex gap-4 mx-1 items-center">
                                        <Like id={post?.id} liked={hasLiked} count={totalLikes} />
                                        <MessageCircle size={15} color="gray" className="rounded-full"/>
                                        <Share2 size={15} color="gray" className="rounded-full"/>
                                    </div>
                                    <Bookmark size={15} color="gray" className="rounded-full"/>
                                </div>

                                <div className="flex gap-1">
                                    {likers.length > 0 && (
                                        <span className="flex relative h-5 mb-1" style={{ width: `${20 + (likers.length - 1) * 16}px` }}>
                                            {likers.map((liker, index) => (
                                                <div 
                                                    key={liker.id} 
                                                    className="absolute rounded-full w-5 h-5 overflow-hidden border border-white"
                                                    style={{ left: `${index * 12}px`, zIndex: likers.length - index }}
                                                >
                                                    <Image src={liker.profileImg} fill alt={liker.name} className="object-cover"/>
                                                </div>
                                            ))}
                                        </span>
                                    )}
                                 
                                    <Comment postId={post.id}/>
                                </div>
                            </div>
                        )
                    }) : <EmptyPostCard user={user} />}
                </div>
            </div>
        </main>
    )
}

export default Main