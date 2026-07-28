"use client"

import Image from "next/image";
import Woo from '../public/wooo.jpg'
import { Users } from 'lucide-react'
import Followers from "./followers";
import { useState } from "react";
import Following from "./following";
import Friends from "./friends";

function Alluserfriends({ users, follower, following, friends }) {
  const [taps, setTaps] = useState('friends')
  const [searchQuery, setSearchQuery] = useState('')

  // Filter lists based on the active tab and search query
  const filterData = (data) => {
    if (!Array.isArray(data)) return data
    if (!searchQuery.trim()) return data
    return data.filter(item => 
      item.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.handle?.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }

  const filteredFollowers = filterData(follower)
  const filteredFollowing = filterData(following)
  const filteredFriends = filterData(friends)

  return (
    <div className="flex flex-col h-full overflow-hidden">

      {/* Header */}
      <div className="flex justify-between px-4 py-3 items-center">
        <h2 className="font-bold">Friends</h2>
        <Users size={18} color="gray" />
      </div>
      
      {/* Search Input */}
      <div className="relative flex px-4 mb-2">
        <input 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search friends..." 
          className="bg-stone-100 pl-8 pr-4 outline-none text-sm w-full py-1.5 rounded-full"
        />
        <div className="w-4 h-4 flex absolute left-6 top-2.5">
          <Image 
            src={users?.profileImg ? users.profileImg : Woo} 
            fill 
            alt="img" 
            className="rounded-full object-cover" 
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 text-xs px-1 font-semibold pb-2 border-b border-stone-200 cursor-pointer">
        <span onClick={() => setTaps('friends')} className={taps == 'friends' ? "font-bold text-stone-700/55 bg-stone-700/10 py-1 rounded px-2" : 'font-bold py-1 rounded px-2 text-stone-700/55'}>Friends</span>
        <span onClick={() => setTaps('following')} className={taps == 'following' ? "font-bold text-stone-700/55 bg-stone-700/10 py-1 rounded px-2" : 'font-bold py-1 rounded px-2 text-stone-700/55'}>Following</span>
        <span onClick={() => setTaps('followers')} className={taps == 'followers' ? "font-bold text-stone-700/55 bg-stone-700/10 py-1 rounded px-2" : 'font-bold py-1 rounded px-2 text-stone-700/55'}>Followers</span>
      </div>

      {/* Requests - Scrollable area */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-none py-2">
        {taps === 'followers' && (
          <Followers followers={filteredFollowers} />
        )}
        {taps === 'following' && (
          <Following followings={filteredFollowing} />
        )}
        {taps === 'friends' && (
          <Friends friends={filteredFriends} />
        )}
      </div>

    </div>
  )
}

export default Alluserfriends