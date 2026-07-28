"use client"
import {Mail,Lock,MoveRight,UserRound,Camera,AtSign} from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { signupUser } from '../../../actions/(user)/signupAction'
import { uploadFiles } from '../../utils/uploadthing'


function page() {
 const [file,setFile]=useState('')
const [preview,setPreview]=useState('')
const [isLoading, setIsLoading] = useState(false);


async function fil(e){
const selectedFile=e.target.files[0]

if(!selectedFile) return 
setPreview(URL.createObjectURL(selectedFile))

const res= await uploadFiles("profile",{files:[selectedFile]})
setFile(res[0].serverData.url)

}



async function signupSubmit(e){
    e.preventDefault()
    setIsLoading(true)
    const formData=new FormData(e.target)
    formData.set("profile",file)

    try{

const resp=await signupUser(formData)
     console.log(resp.user);
    } catch(err){
setIsLoading(false)
    }finally{
        setIsLoading(false)
    }



}


  return (
    <div className='bg-[#101820] h-screen w-full flex justify-center items-center flex-col  gap-2' >
        <h2  className='font-extrabold text-2xl'>Dahaar</h2>
<form onSubmit={signupSubmit}  className='flex flex-col gap-10 bg-[#004741] pt-4  px-5 rounded-xl   '>
    <div className='flex flex-col gap-5'>
        <div className='flex flex-col  items-center '>
<h2 className='font-bold text-2xl'>Welcome Back</h2>
<p className='text-sm'>sign up to create your Dahaar account</p>
</div>

{/* profile */}

<div className='mx-auto flex  justify-center items-center '>
  <input 
    type="file" 
    id="profile" 
    name="profile" 
    className="w-px h-px opacity-0 absolute"
    onChange={fil} 
  />
  <label htmlFor="profile" className="cursor-pointer flex items-center justify-center overflow-hidden w-20 h-20 rounded-full border-4 border-gray-200 bg-gray-200  hover:bg-gray-100 hover:border-blue-400 transition-all duration-200 shadow-sm">


{preview ? 
<Image 
src={preview}
width={1}
height={1}
alt='img'
className='cursor-pointer flex items-center justify-center w-fit h-fit object-cover rounded-full '
/>:
 <Camera size={40} /> 

}



  </label>
</div>

{/* name input */}
<div className='relative flex flex-col' >
    <label htmlFor="name"   className='font-semibold'>Name:</label>
        <span  className='absolute bottom-3 left-3 '><UserRound  size={16}  color='gray'/></span>
    <input type="text" required name="name" placeholder='enter your name' className=' text-black bg-[#fffdf1]  w-90 outline-0   rounded-xl pl-8 py-2' />
</div>

{/* username input */}
<div className='relative flex flex-col' >
    <label htmlFor="handle"   className='font-semibold'>Handle:</label>
        <span  className='absolute bottom-3 left-3 '><AtSign  size={16}  color='gray'/></span>
    <input type="text" required name="handle" placeholder='enter your handle' className=' text-black bg-[#fffdf1]  w-90 outline-0   rounded-xl pl-8 py-2' />
</div>




{/* email input */}
<div className='relative flex flex-col' >
    <label htmlFor="email"   className='font-semibold'>Email:</label>
        <span  className='absolute bottom-3 left-3 '><Mail size={16}  color='gray'/></span>
    <input type="email" required name="email" placeholder='accounts@gmail.com' className=' text-black bg-[#fffdf1]  w-90 outline-0   rounded-xl pl-8 py-2' />
</div>




{/* password input */}
<div className='relative flex flex-col' >
    <label htmlFor="password"   className='font-semibold'>Password:</label>
        <span  className='absolute bottom-3 left-3 '><Lock size={16}  color='gray'/></span>
    <input type="text" required name="password" placeholder='enter your password' className=' text-black bg-[#fffdf1]  w-90 outline-0   rounded-xl pl-8 py-2' />
</div>




{/* submit btn */}
<div className='relative flex flex-col pt-3'>
<input type="submit" disabled={isLoading} required value="sign up" className='bg-[#2BEE34] font-semibold  rounded-xl py-2'/>
<span className='absolute right-30 top-5'><MoveRight /></span>
</div>

</div>

<h2  className='text-gray-400 '>Already have an account? <Link href="/login">Log in</Link></h2>



</form>





    </div>
  )
}

export default page