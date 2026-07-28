"use client"

import {FollowBack,RejectFollow } from '../actions/(user)/followback'

function AcceptReject({id}) {


async function followbackuser() {
    const res=await FollowBack(id)
  
    
    
}
async function rejectFollowback() {
    const res=await RejectFollow(id)
    console.log(res.message);
    
    
}





  return (
    <div>
        
  <button onClick={followbackuser}  className="font-bold bg-purple-700 px-5 py-1.5   rounded-full">Accept</button>
  <button onClick={rejectFollowback} className="font-bold bg-gray-300 px-5 py-1.5 rounded-full">Reject</button>

    </div>
  )
}

export default AcceptReject