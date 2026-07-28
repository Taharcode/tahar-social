"use client"

import Image from "next/image";
import Woo from '../public/wooo.jpg';
import { Search } from 'lucide-react';
import Logout from "./logoutbtn";

function Nav({ user }) {



  return (
    <nav className="flex justify-evenly bg-white py-1.5 z-50  ">
      <h2 className="font-bold">Dahaar Social</h2>

      {/* search bar */}
      {/* <div className="relative">
        <Search size={20} color="gray" className="absolute top-2.5 left-4" />
        <input 
          type="text"
     
  
          placeholder="search posts, names..." 
          className="border-stone-300/40 rounded-full text-sm bg-stone-300/40 pl-12 pr-2 outline-0 py-2 w-110" 
        />
      </div> */}

      <div className="flex gap-5 overflow-hidden">
        <Logout />
        <div className="relative w-10 h-10">
          <Image src={user ? user.profileImg : Woo} alt="img" fill className="rounded-full" /> 
        </div>
      </div>
    </nav>
  );
}

export default Nav;