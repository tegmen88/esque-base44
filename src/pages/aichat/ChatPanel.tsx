import type { Message } from "../../types/chat.ts";
import ChatMessages from "./ChatMessages.tsx";
import ChatInput from "./ChatInput.tsx";
import ChatSuggestions from "./ChatSuggestions.tsx";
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
                                      onClose,
                                  }: Props) {
    const [expanded, setExpanded] = React.useState(false);
    const [loading, setLoading] = React.useState(false);

    const messagesEndRef = React.useRef<HTMLDivElement | null>(null);
    const typingIntervalRef = React.useRef<number | null>(null);

    React.useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, loading]);

    React.useEffect(() => {
        return () => {
            if (typingIntervalRef.current !== null) {
                window.clearInterval(typingIntervalRef.current);
            }
        };
    }, []);

    async function handleUserMessage(text: string) {
        const cleanText = text.trim();

        if (!cleanText || loading) return;

        if (typingIntervalRef.current !== null) {
            window.clearInterval(typingIntervalRef.current);
            typingIntervalRef.current = null;
        }

        const userMessage: Message = {
            role: "user",
            text: cleanText,
        };

        const updatedMessages = [...messages, userMessage];

        setLoading(true);

        setMessages((current) => [
            ...current,
            userMessage,
            {
                role: "bot",
                text: "",
                isComplete: false,
            },
        ]);

        try {
            const res = await fetch(
                "https://v6nvf3eu8b.execute-api.eu-north-1.amazonaws.com/chat",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        message: cleanText,
                        context: updatedMessages,
                    }),
                }
            );

            if (!res.ok) {
                throw new Error(`API error: ${res.status}`);
            }

            const data = await res.json();

            const fullText =
                typeof data?.ai === "string" && data.ai.trim()
                    ? data.ai.trim()
                    : "I could not generate a response.";

            const links = Array.isArray(data?.links) ? data.links : [];

            const words = fullText.split(/\s+/);
            let index = 0;

            typingIntervalRef.current = window.setInterval(() => {
                index++;

                setMessages((current) => {
                    const copy = [...current];

                    copy[copy.length - 1] = {
                        role: "bot",
                        text: words.slice(0, index).join(" "),
                        links: index >= words.length ? links : [],
                        isComplete: index >= words.length,
                    };

                    return copy;
                });

                if (index >= words.length) {
                    if (typingIntervalRef.current !== null) {
                        window.clearInterval(typingIntervalRef.current);
                        typingIntervalRef.current = null;
                    }

                    setMessages((current) => {
                        const copy = [...current];

                        copy[copy.length - 1] = {
                            role: "bot",
                            text: fullText,
                            links,
                            isComplete: true,
                        };

                        return copy;
                    });

                    setLoading(false);
                }
            }, 35);
        } catch {
            if (typingIntervalRef.current !== null) {
                window.clearInterval(typingIntervalRef.current);
                typingIntervalRef.current = null;
            }

            setMessages((current) => {
                const copy = [...current];

                copy[copy.length - 1] = {
                    role: "bot",
                    text: "I could not connect to the journal assistant. Please try again.",
                    isComplete: true,
                };

                return copy;
            });

            setLoading(false);
        }
    }

    return (
        <div
            className={`fixed z-50 bg-white border border-black/10 shadow-[0_20px_70px_rgba(0,0,0,0.18)] rounded-xl flex flex-col overflow-hidden transition-all duration-500 ease-out
            ${
                expanded
                    ? "inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-[640px] md:h-[680px]"
                    : "bottom-5 right-4 left-4 h-[75vh] md:left-auto md:bottom-20 md:right-6 md:w-[350px] md:h-[500px]"
            }`}
        >
            <div className="flex justify-between items-center px-4 py-3 border-b border-black/10 text-sm">
                <div>
                    <p className="font-serif text-base leading-none">
                        Ask the Journal
                    </p>

                    <p className="mt-1 text-[10px] tracking-[0.22em] uppercase text-black/35">
                        Ésque Assistant
                    </p>
                </div>

                <div className="flex items-center gap-1 text-black/60">
                    <button
                        type="button"
                        onClick={() => setExpanded((value) => !value)}
                        className="w-8 h-8 flex items-center justify-center hover:text-black transition cursor-pointer"
                        aria-label={expanded ? "Collapse chat" : "Expand chat"}
                    >
                        ⛶
                    </button>

                    <button
                        type="button"
                        onClick={onMinimize}
                        className="w-8 h-8 flex items-center justify-center hover:text-black transition cursor-pointer"
                        aria-label="Minimize chat"
                    >
                        —
                    </button>

                    <button
                        type="button"
                        onClick={onClose}
                        className="w-8 h-8 flex items-center justify-center hover:text-black transition cursor-pointer"
                        aria-label="Close chat"
                    >
                        ×
                    </button>
                </div>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto">
                <ChatMessages messages={messages} loading={loading} />
                <div ref={messagesEndRef} />
            </div>

            <div className="border-t border-black/10 bg-white">
                <ChatSuggestions onSelect={handleUserMessage} />
                <ChatInput onSend={handleUserMessage} />
            </div>
        </div>
    );
}