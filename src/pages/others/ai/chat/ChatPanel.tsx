import type { Message } from "../../../../types/chat.ts"
import ChatMessages from "./ChatMessages.tsx"
import ChatInput from "./ChatInput.tsx"
import ChatSuggestions from "./ChatSuggestions.tsx"
import React from "react";

type Props = {
    messages: Message[]
    setMessages: React.Dispatch<React.SetStateAction<Message[]>>
    onMinimize: () => void
    onClose: () => void
}

export default function ChatPanel({
                                      messages,
                                      setMessages,
                                      onMinimize,
                                      onClose
                                  }: Props){

    const [expanded, setExpanded] = React.useState(false);

/*    function handleUserMessage(text:string){

        const userMessage:Message={
            role:"user",
            text
        }

        const botMessage:Message={
            role:"bot",
            text:searchJournal(text)
        }

        setMessages(m=>[...m,userMessage,botMessage])

    }*/

    async function handleUserMessage(text: string) {

        const userMessage: Message = {
            role: "user",
            text
        };

        setMessages(m => [...m, userMessage]);

        try {

            const res = await fetch(
                "https://v6nvf3eu8b.execute-api.eu-north-1.amazonaws.com/chat",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        message: text,
                        context: []
                    })
                }
            );

            const data = await res.json();

            const botMessage: Message = {
                role: "bot",
                text: data.ai,
                links: data.results || []
            };

            setMessages(m => [...m, botMessage]);

        } catch (err) {

            setMessages(m => [
                ...m,
                { role: "bot", text: "Error connecting to AI" }
            ]);
        }
    }


    return(

        // <div className="fixed bottom-20 right-6 w-85 md:w-90 h-105 md:h-115 max-w-[90vw] max-h-[70vh] bg-white border border-black/10 shadow-2xl rounded-xl flex flex-col z-50">

        <div
            className={`fixed z-50 bg-white border shadow-xl rounded-xl flex flex-col
  ${
                expanded
                    ? "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150"
                    : "bottom-20 right-6 w-87.5 h-125"
            }`}
        >
            <div className="flex justify-between items-center px-4 py-3 border-b text-sm font-medium">

                Ask the Journal



                <div className="flex gap-3">
                    <button onClick={() => setExpanded(e => !e)}>
                        ⛶
                    </button>
                    {/* minimera */}

                    <button
                        onClick={onMinimize}
                        className="opacity-60 hover:opacity-100"
                    >
                        —
                    </button>

                    {/* stäng */}

                    <button
                        onClick={onClose}
                        className="opacity-60 hover:opacity-100"
                    >
                        ×
                    </button>

                </div>

            </div>

            <ChatMessages messages={messages} />

            <ChatSuggestions onSelect={handleUserMessage} />

            <ChatInput onSend={handleUserMessage} />

        </div>

    )

}