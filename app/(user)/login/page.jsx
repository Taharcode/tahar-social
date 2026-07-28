"use client"
import {Mail,Lock,MoveRight} from 'lucide-react'
import Link from 'next/link'
import {loginUser} from '../../../actions/(user)/loginAction'
import { useRouter } from 'next/navigation'
function page() {
const router=useRouter()



async function loginSubmit(e){
    
    e.preventDefault()
    const formData=new FormData(e.target)
    const res=await loginUser(formData)
    if(res.success && res.token){
router.push('/')
   }
}


  return (
    <div className='bg-[#101820] h-screen w-full flex justify-center items-center flex-col  gap-5' >
        <h2 className='font-extrabold text-2xl'>Dahaar</h2>
<form onSubmit={loginSubmit}  className='flex flex-col gap-14 bg-[#004741] pt-8 pb-6 px-5 rounded-xl   '>
    <div className='flex flex-col gap-7'>
        <div className='flex flex-col  items-center '>
<h2 className='font-bold text-2xl'>Welcome Back</h2>
<p className='text-sm'>sign in to continue your Dahaar journey</p>
</div>




{/* email input */}
<div className='relative flex flex-col' >
    <label htmlFor="email"    className='font-semibold'>Email:</label>
        <span  className='absolute bottom-3 left-3 '><Mail size={16}  color='gray'/></span>
    <input type="email" required name="email" placeholder='accounts@gmail.com' className=' text-black bg-[#fffdf1]  w-90 outline-0   rounded-xl pl-8 py-2' />
</div>




{/* password input */}
<div className='relative flex flex-col' >
    <label htmlFor="password"   className='font-semibold'>Password:</label>
        <span  className='absolute bottom-3 left-3 '><Lock size={16}  color='gray'/></span>
    <input type="password" required name="password" placeholder='enter your password' className=' text-black bg-[#fffdf1]  w-90 outline-0   rounded-xl pl-8 py-2' />
</div>




{/* submit btn */}
<div className='relative flex flex-col pt-3'>
<input type="submit" value="sign in" className='bg-[#2BEE34] font-semibold  rounded-xl py-2'/>
<span className='absolute right-30 top-5'><MoveRight /></span>
</div>

</div>

<h2  className='text-gray-400 '>Don't have an account? <Link href="/signup">Sign up</Link></h2>



</form>





    </div>
  )
}

export default page