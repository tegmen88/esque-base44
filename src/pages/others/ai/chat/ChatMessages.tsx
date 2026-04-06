import ChatMessage from "./ChatMessage.tsx"
import type {Message} from "../../../../types/chat.ts";

type Props={
    messages:Message[]
}

export default function ChatMessages({messages}:Props){

    return(

        <div className="flex-1 overflow-y-auto p-4 space-y-3">

            {messages.map((m,i)=>(
                <ChatMessage key={i} role={m.role} text={m.text}/>
            ))}

        </div>

    )

}