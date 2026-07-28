
"use client";
import { useState } from "react";
import { uploadFiles } from "../utils/uploadthing";
import { signupUser } from "../actions";
import Image from "next/image";

export default function SignupForm() {
  const [file, setFile] = useState(null);



  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

 let profileImgUrl = "";
    
  
        const res = await uploadFiles("profileImage", { files: [file] });
        profileImgUrl = res[0].serverData.url;
      
    

    formData.set("profileImg", profileImgUrl);
    await signupUser(formData);
   
  };













  return (
    <form onSubmit={handleSubmit}>
      {/* ... other fields ... */}
      <input name="username" placeholder="Username" required />
       <input name="email" type="email" placeholder="Email" required />
       <input name="password" type="password" placeholder="Password" required />
      
      <input type="file"  onChange={(e) => setFile(e.target.files[0])} />

{file && (

<Image src={URL.createObjectURL(file)}
width={40}
height={40}
alt="image"

/>
  
)}


      <button type="submit">
        Sign Up
      </button>
    </form>
  );
}