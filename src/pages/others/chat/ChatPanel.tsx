import type { Message } from "../../../types/chat"
import ChatMessages from "./ChatMessages"
import ChatInput from "./ChatInput"
import ChatSuggestions from "./ChatSuggestions"
import { searchJournal } from "../../../logic/searchEngine"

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

    function handleUserMessage(text:string){

        const userMessage:Message={
            role:"user",
            text
        }

        const botMessage:Message={
            role:"bot",
            text:searchJournal(text)
        }

        setMessages(m=>[...m,userMessage,botMessage])

    }

    return(

        <div className="fixed bottom-20 right-6 w-[340px] md:w-[360px] h-[420px] md:h-[460px] max-w-[90vw] max-h-[70vh] bg-white border border-black/10 shadow-2xl rounded-xl flex flex-col z-50">

            <div className="flex justify-between items-center px-4 py-3 border-b text-sm font-medium">

                Ask the Journal

                <div className="flex gap-3">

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