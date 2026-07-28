"use client"

import { useState } from "react"
import { addPost } from "../actions/(posts)/postAction"
import { CircleX, Camera, Loader2 } from "lucide-react"
import { uploadFiles } from "../app/utils/uploadthing"

function EmptyPostCard({ user }) {
    const [isOpen, setIsOpen] = useState(false)
    const [fileUrl, setFileUrl] = useState(null)
    const [preview, setPreview] = useState(null)
    const [isUploading, setIsUploading] = useState(false)

    function cancelPreview() {
        setPreview(null)
        setFileUrl(null)
        setIsUploading(false)
    }

    async function handleFileSelect(e) {
        const selectedPhoto = e.target.files[0]
        if (!selectedPhoto) return

        setPreview(URL.createObjectURL(selectedPhoto))
        setIsUploading(true)

        try {
            const res = await uploadFiles("photo", { files: [selectedPhoto] })
            if (res && res[0]?.serverData?.url) {
                setFileUrl(res[0].serverData.url)
            }
        } catch (error) {
            console.error("Error uploading file:", error)
        } finally {
            setIsUploading(false)
        }
    }

    async function handleSubmit(e) {
        e.preventDefault()
        if (isUploading) return

        const formData = new FormData(e.target)

        if (fileUrl) {
            formData.set("photo", fileUrl)
        } else {
            formData.delete("photo")
        }

        const res = await addPost(formData)
        if (res.success) {
            setIsOpen(false)
            setPreview(null)
            setFileUrl(null)
            setIsUploading(false)
            e.target.reset()
        }
    }

    return (
        <>
            {/* The Clickable Empty State Card */}
            <div 
                onClick={() => setIsOpen(true)}
                className="mt-6.5 py-12 px-6 rounded-2xl bg-white flex flex-col items-center justify-center text-center shadow-sm border border-stone-100 gap-4 cursor-pointer hover:border-purple-300 transition"
            >
                <div className="w-16 h-12 bg-purple-50 border-2 border-dashed border-purple-300 rounded-xl flex items-center justify-center text-purple-600 transition">
                    <span className="text-2xl font-light leading-none">+</span>
                </div>
                <div className="flex flex-col gap-1">
                    <h3 className="font-bold text-stone-800 text-base">No posts yet</h3>
                    <p className="text-stone-400 text-sm max-w-xs">
                        Click here to share what's on your mind or upload a photo to get started!
                    </p>
                </div>
            </div>

            {/* Popup Modal Form */}
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs">
                    <div className="bg-white rounded-2xl p-6 w-96 shadow-2xl relative flex flex-col gap-4">
                        <div className="flex justify-between items-center border-b pb-3">
                            <h3 className="font-bold text-stone-800">Create Post</h3>
                            <CircleX size={24} className="cursor-pointer text-stone-400 hover:text-red-500" onClick={() => setIsOpen(false)} />
                        </div>

                        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                            <textarea 
                                name="text" 
                                placeholder={`What's on your mind, ${user?.handle || 'user'}?`} 
                                className="w-full h-28 p-3 text-sm border border-stone-200 rounded-xl outline-none resize-none focus:border-purple-500"
                            />

                            {preview && (
                                <div className="relative w-full h-32">
                                    <img src={preview} alt="preview" className="w-full h-full object-cover rounded-xl" />
                                    <CircleX size={20} color="red" className="absolute right-2 top-2 cursor-pointer bg-white rounded-full" onClick={cancelPreview} />
                                </div>
                            )}

                            <div className="flex justify-between items-center pt-2">
                                <label className="flex cursor-pointer items-center gap-2 text-purple-700 font-medium text-sm">
                                    <input type="file" onChange={handleFileSelect} className="hidden" />
                                    <Camera size={22} /> Add Photo
                                </label>

                                <div className="flex gap-2">
                                    <button 
                                        type="button" 
                                        onClick={() => setIsOpen(false)}
                                        className="px-4 py-2 rounded-xl text-stone-500 text-sm font-medium hover:bg-stone-100"
                                    >
                                        Cancel
                                    </button>
                                    <button 
                                        type="submit" 
                                        disabled={isUploading}
                                        className={`px-5 py-2 rounded-xl text-sm font-bold text-white flex items-center justify-center ${
                                            isUploading ? 'bg-purple-400 cursor-not-allowed' : 'bg-purple-700 hover:bg-purple-800'
                                        }`}
                                    >
                                        {isUploading ? <Loader2 size={16} className="animate-spin" /> : "Post"}
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    )
}

export default EmptyPostCard