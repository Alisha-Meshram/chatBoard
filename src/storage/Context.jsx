import axios from "axios";
import { createContext, useEffect, useState } from "react";


export const ChatContext=createContext()


export function ChatProvider({children}){

    const[message,setMessage]=useState([])

   async function fetchMessage(){
   

    try {
        const res=await axios.get("https://696dd8ced7bacd2dd714ba5e.mockapi.io/chaboard")
        setMessage(res.data)
        
    } catch (error) {
        console.log(error)
    }
        
    }

    useEffect(()=>{
      fetchMessage()
    },[])

 
    return<ChatContext.Provider value={{message,setMessage,fetchMessage}}>{children}</ChatContext.Provider>
}