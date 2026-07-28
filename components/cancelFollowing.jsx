"use client"

import {cancelRequest} from '../actions/(user)/cancleFollowing'

function CancelFollowing({id}) {


async function cancelFollowing() {
    const res=await cancelRequest(id)

    
    
}





  return (
    <div>
        
  <button onClick={cancelFollowing} className="font-bold bg-gray-300 px-5 py-1.5 rounded-full">cancel request</button>

    </div>
  )
}

export default CancelFollowing