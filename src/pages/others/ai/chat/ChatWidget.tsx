import { useState } from "react"
import ChatPanel from "./ChatPanel.tsx"
import type { Message } from "../../../../types/chat.ts"

export default function ChatWidget(){

    const [open,setOpen] = useState(false)

    const [messages,setMessages] = useState<Message[]>([
        {
            role:"bot",
            text:"Ask the Journal. Try architecture in berlin."
        }
    ])

    function closeChat(){

        setMessages([
            {
                role:"bot",
                text:"Ask the Journal. Try architecture in berlin."
            }
        ])

        setOpen(false)

    }

    return (

        <>

            {open && (
                <ChatPanel
                    messages={messages}
                    setMessages={setMessages}
                    onMinimize={()=>setOpen(false)}
                    onClose={closeChat}
                />
            )}

            {!open && (
                <button
                    onClick={()=>setOpen(true)}
                    className="fixed bottom-6 right-6 w-12 h-12 rounded-full border border-black bg-white flex items-center justify-center hover:bg-black hover:text-white transition z-50"
                >
                    💬
                </button>
            )}

        </>

    )

}