import type { Message } from "../../../../types/chat";
import ChatMessages from "./ChatMessages";
import ChatInput from "./ChatInput";
import ChatSuggestions from "./ChatSuggestions";
import React from "react";

type Props = {
    messages: Message[];
    setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
    onMinimize: () => void;
    onClose: () => void;
};

export default function ChatPanel({
                                      messages,
                                      setMessages,
                                      onMinimize,
                                      onClose
                                  }: Props) {

    const [expanded, setExpanded] = React.useState(false);
    const messagesEndRef = React.useRef<HTMLDivElement | null>(null);

    // ✅ AUTO SCROLL
    React.useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    // ✅ TYPING FUNCTION
    function typeText(text: string, cb: (t: string) => void) {
        let i = 0;

        const interval = setInterval(() => {
            i++;

            cb(text.slice(0, i));

            if (i >= text.length) {
                clearInterval(interval);
            }
        }, 15);
    }

    // ✅ FIXED: NU LIGGER DEN RÄTT
    async function handleUserMessage(text: string) {

        const userMessage: Message = { role: "user", text };
        const updatedMessages = [...messages, userMessage];

        // user + tom bot
        setMessages(m => [
            ...m,
            userMessage,
            { role: "bot", text: "" }
        ]);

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
                        context: updatedMessages
                    })
                }
            );

            if (!res.ok) throw new Error("API error");

            const data = await res.json();
            const fullText = data?.ai || "No response";

            // typing effect
            typeText(fullText, (partial) => {
                setMessages(m => {
                    const copy = [...m];
                    copy[copy.length - 1] = {
                        role: "bot",
                        text: partial
                    };
                    return copy;
                });
            });

        } catch (err) {
            setMessages(m => {
                const copy = [...m];
                copy[copy.length - 1] = {
                    role: "bot",
                    text: "Error connecting to AI"
                };
                return copy;
            });
        }
    }

    return (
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
                    <button onClick={() => setExpanded(e => !e)}>⛶</button>
                    <button onClick={onMinimize}>—</button>
                    <button onClick={onClose}>×</button>
                </div>
            </div>

            <ChatMessages messages={messages} />

            <div ref={messagesEndRef} />

            <ChatSuggestions onSelect={handleUserMessage} />
            <ChatInput onSend={handleUserMessage} />
        </div>
    );
}