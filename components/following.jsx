import Image from "next/image";
import Woo from '../public/wooo.jpg'
import CancelFollowing from "./cancelFollowing";

function Following({ followings }) {


  return (
    <div className="py-2">
      <div className="flex flex-col gap-4">
        {followings?.map(following => (
          <div key={following.id} className="flex flex-col gap-3 pl-4 pr-4">

            <div className="flex gap-2 items-center">
              <div className="relative w-10 h-10 flex">
                <Image 
                  src={following.profileImg ? following.profileImg : Woo} 
                  alt="img" 
                  fill 
                  className="rounded-full object-cover" 
                />
              </div>

              <div className="flex flex-col">
                <h2 className="capitalize font-bold">{following.name}</h2>
                <p className="text-black/50 text-sm">8 mutual friends</p>
              </div>
            </div>

            <div className="flex gap-2">
               <CancelFollowing id={following.id} /> 
            </div>

          </div>
        ))}
      </div>
    </div>
  )
}

export default Following