import React, { useState } from "react"
import Button from "../../buttons/Button.tsx";

type Props={
    onSend:(text:string)=>void
}

export default function ChatInput({onSend}:Props){

    const [value,setValue]=useState("")
    const inputRef = React.useRef<HTMLInputElement | null>(null);

    function send(){

        const text=value.trim()


        if(!text)return

        onSend(text)

        setValue("")

        inputRef.current?.focus();

    }

    return(

        <div className="border-t p-3 flex gap-2">

            <input
                ref={inputRef}

                value={value}
                onChange={e=>setValue(e.target.value)}
                onKeyDown={e=>e.key==="Enter" && send()}
                placeholder="Type a question..."
                className="flex-1 border px-2 py-1 text-sm focus:outline-none"
            />

{/*            <button
                onClick={send}
                className="px-3 text-sm border hover:bg-black hover:text-white transition"
            >
                Send
            </button>*/}

            <Button onClick={send} size="sm">
                Send
            </Button>

        </div>

    )

}