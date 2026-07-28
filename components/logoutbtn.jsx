"use client"
import { useRouter } from 'next/navigation'
import {userLogout} from '../actions/(user)/logout' 
function Logout() {
const router=useRouter()


async function logoutUser(){
await userLogout()
router.refresh()
router.push('/')
}


  return (
    <div>

<button onClick={logoutUser} className="bg-purple-700 px-5 py-2  rounded-full text-white font-bold">Logout</button>


    </div>
  )
}

export default Logout