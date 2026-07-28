import Image from "next/image";
import Woo from '../public/wooo.jpg';
import { Home, Bookmark } from 'lucide-react';
import ActivityGraph from './ActivityGraph';

function Leftaside({ user, posts = [] }) {
  return (
    <aside className="py-4 flex flex-col gap-4">
      {/* User Profile Card */}
      <div className="flex gap-2 items-center bg-white pr-20 pl-4 rounded-xl py-3">
        <div className="relative w-10 h-10">
          <Image src={user ? user?.profileImg : Woo} fill alt="img" className="rounded-full object-cover"/>
        </div>
        <div className="flex flex-col">
          <span className="font-semibold">{user && user.name}</span>
          <span className="text-stone-400">@{user && user.handle}</span>
        </div>
      </div>

      {/* Navigation Links */}
      

      {/* Dedicated Graph Component */}
      <ActivityGraph posts={posts} />
    </aside>
  )
}

export default Leftaside