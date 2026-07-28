import Image from "next/image";
import Woo from '../public/wooo.jpg'


function Friends({friends}) {


  return (
    <div className="py-2">
      <div className="flex flex-col gap-4">
        {/* {followings.map(following =>following.name)} */}
        {friends.map(friend => (
          <div key={friend.id} className="flex flex-col gap-3 pl-4 pr-4">

            <div className="flex gap-2 items-center">
                {friend.profileImg &&(
              <div className="relative w-10 h-10 flex ">
                <Image src={friend.profileImg ?friend.profileImg: Woo} alt="img" fill className="rounded-full object-cover" />
              </div>
              )}

              <div className="flex flex-col">
                <h2 className="capitalize font-bold">{friend.name}</h2>
                <p className="text-black/50 text-sm">8 mutual friends</p>
              </div>
            </div>

            <div className="flex gap-2">
               {/* <CancelFollowing id={following.following.id} />  */}
            </div>

          </div>
        ))}
      </div>
    </div>
  )
}

export default Friends