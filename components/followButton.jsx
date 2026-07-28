 "use client"
 import {UserPlus} from 'lucide-react'
import {FollowUser} from '../actions/(user)/followUser'
function FollowButton({id}) {

async function addFollow(){
const res=await FollowUser(id)
}

  return (
  <button className=" bg-purple-600 flex items-center justify-center rounded-full h-10 w-10"><UserPlus size={16} strokeWidth={3} onClick={addFollow} /></button>
  )
}

export default FollowButton