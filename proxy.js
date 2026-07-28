import { NextResponse } from "next/server"
import jwt from 'jsonwebtoken'
export async function proxy(request){

const token=request.cookies.get('token')?.value;

const {pathname}=request.nextUrl
const ispath= pathname==='/signup' || pathname==='/login'



let isAuthenticated = false

  if (token) {
    try {
      jwt.verify(token, process.env.SECRET) 
      isAuthenticated = true
    } catch (error) {
      // Token is expired or invalid
      console.log("Token verification failed:", error.name);
      isAuthenticated = false 
    }
  }




if(isAuthenticated && ispath){
    return NextResponse.redirect(new URL('/',request.url))
}
if(!isAuthenticated && !ispath){
    return NextResponse.redirect(new URL('/login',request.url))
}


return NextResponse.next()



}


export const config={
    matcher:['/','/login','/signup']
}