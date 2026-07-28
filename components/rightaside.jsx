import Image from "next/image";
 import Woo from '../public/wooo.jpg'
 import {Users,UserPlus} from 'lucide-react'
import {suggesstionUsers} from '../actions/(people)/suggesstions'
import FollowButton from "./followButton";
import Followers from "./followers";
import Alluserfriends from "./alluserfriends";
 import { myfollowers } from '../actions/(people)/followers'
 import { myFollowing } from '../actions/(people)/following'
 import { myFriends } from '../actions/(people)/friends'
async function Rightaside({user}) {
const suggestUsers=await suggesstionUsers()

 const follower = await myfollowers()
 const following = await myFollowing()
 const friends = await myFriends()



  return (
    <aside className=" flex flex-col  h-screen  gap-10  py-4 ">
  <div className="flex flex-col gap-4">
<div className="flex flex-col gap overflow-scroll scrollbar-none  bg-white h-90  w-60    rounded-xl   ">
<div className="overflow-hidden     bg-white  shadow-white shadow-lg  rounded-xl py-4 pl-2  ">


<Alluserfriends user={suggestUsers.user} follower={follower} following={following.following} friends={friends.friends}/>
  </div>
  </div>




{/* //suggesstionUsers */}
<div className="flex flex-col bg-white h-53 w-60 rounded-xl overflow-hidden">
  {/* Fixed Header */}
  <h2 className="font-bold px-5 py-3 bg-white sticky top-0 z-10 shadow-sm">Suggestions</h2>
  
  {/* Scrollable Content */}
  <div className="flex flex-col gap-3 overflow-y-auto scrollbar-none px-4 py-2 pb-1">
    {suggestUsers.user.map(suggested => (
      <div className="flex justify-between items-center" key={suggested.id}>
        <div className="flex gap-2 items-center">
          <div className="relative w-10 h-10 ">
            <Image 
              src={suggested.profileImg ? suggested.profileImg : Woo} 
              alt="img" 
              fill 
              className="rounded-full object-cover" 
            />
          </div>
          <div className="flex flex-col">
            <h2 className="capitalize font-bold text-sm truncate max-[90px]">{suggested.name}</h2>
            <p className="text-black/50 text-xs">8 mutual friends</p>
          </div>
        </div>

        <div className="flex">
          <FollowButton id={suggested.id} />
        </div>
      </div>
    ))}
  </div>
</div>














</div>

  </aside>
  )
}

export default Rightaside