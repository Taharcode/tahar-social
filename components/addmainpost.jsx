"use client"
import Image from "next/image";
import Woo from '../public/wooo.jpg'
import { addPost } from '../actions/(posts)/postAction'
import { Camera, CircleX, Loader2 } from "lucide-react";
import { useState } from "react";
import { uploadFiles } from "../app/utils/uploadthing";

function Addmainpost({ user, posts }) {
  const [fileUrl, setFileUrl] = useState(null);
  const [preview, setPreview] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  function cancelPreview() {
    setPreview(null);
    setFileUrl(null);
    setIsUploading(false);
  }

  async function handleFileChange(e) {
    const selectedPhoto = e.target.files[0];
    if (!selectedPhoto) return;

    setPreview(URL.createObjectURL(selectedPhoto));
    setIsUploading(true);

    try {
      const res = await uploadFiles("photo", { files: [selectedPhoto] });
      if (res && res[0]?.serverData?.url) {
        setFileUrl(res[0].serverData.url);
      }
    } catch (error) {
      console.error("Error uploading file:", error);
    } finally {
      setIsUploading(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (isUploading) return; // Prevent submitting while upload is active

    const formData = new FormData(e.target);
    
    if (fileUrl) {
      formData.set("photo", fileUrl);
    } else {
      formData.delete("photo");
    }

    await addPost(formData);

    // Reset states
    setPreview(null);
    setFileUrl(null);
    setIsUploading(false);
    e.target.reset();
  }

  return (
    <div className='mb-12'>
      <form onSubmit={handleSubmit} className="border-stone-400 rounded-b-xl shadow-xl fixed z-50 top-13 mb-5 pb-0 bg-white w-90 py-0.5 items-center flex flex-col"> 
        <div className="">
          <div className="flex flex-col border-b items-center mb-0 w-80 pb-0 mt-4">
            <div className="absolute left-3 top-4 w-7 h-7">
              <Image src={user?.profileImg || Woo} alt="img" fill className="rounded-full object-cover"/>
            </div>
            <textarea 
              name="text" 
              placeholder={`What's on your mind, ${user?.handle || 'user'}?`} 
              className="w-full pl-7 text-sm outline-none scrollbar-none resize-none"
            />

            {preview &&
              <div>
                <div className="mb-2 mt-6 relative w-50 h-30">
                  <Image src={preview} fill alt="img" className="cursor-pointer object-cover rounded"/>
                  <CircleX size={20} color="red" className="absolute right-0 top-0 cursor-pointer" onClick={cancelPreview}/>
                </div>
              </div>
            } 
          </div>

          <div className="flex flex-1 justify-between items-center gap-3 pb-1 mt-2">
            <label className="flex">
              <input type="file" onChange={handleFileChange} className="w-px h-px opacity-0 overflow-hidden" />
              <Camera size={36} color="white" fill="purple" className="rounded-full font-bold cursor-pointer"/>
            </label>
            
            <button 
              disabled={isUploading} 
              className={`px-3 w-auto min-w-13 h-7 rounded text-white font-bold flex items-center justify-center ${
                isUploading ? 'bg-purple-400 cursor-not-allowed' : 'bg-purple-700 hover:bg-purple-800'
              }`}
            >
              {isUploading ? <Loader2 size={16} className="animate-spin" /> : "Post"}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}

export default Addmainpost