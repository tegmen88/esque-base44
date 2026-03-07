import { useState } from "react"
import ChatPanel from "./ChatPanel"

export default function ChatWidget(){

    const [open,setOpen] = useState(false)

    return (

        <>

            {open && <ChatPanel onClose={()=>setOpen(false)} />}

            <button
                onClick={()=>setOpen(o=>!o)}
                className="fixed bottom-6 right-6 w-12 h-12 rounded-full border border-black bg-white flex items-center justify-center hover:bg-black hover:text-white transition z-50"
            >
                💬
            </button>

        </>

    )
}