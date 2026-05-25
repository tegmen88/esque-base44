import { useState } from "react";
import ChatPanel from "./ChatPanel.tsx";
import type { Message } from "../../types/chat.ts";

import ButtonNew from "../buttons/ButtonNew.tsx";

const initialMessages: Message[] = [
    {
        role: "bot",
        text: "Ask the Journal. Try architecture in Berlin.",
        isComplete: true,
    },
];

export default function ChatWidget() {
    const [open, setOpen] = useState(false);

    const [messages, setMessages] =
        useState<Message[]>(initialMessages);

    function closeChat() {
        setMessages(initialMessages);
        setOpen(false);
    }

    return (
        <>
            {open && (
                <ChatPanel
                    messages={messages}
                    setMessages={setMessages}
                    onMinimize={() => setOpen(false)}
                    onClose={closeChat}
                />
            )}

            {!open && (
                <div className="fixed bottom-5 right-5 md:bottom-6 md:right-6 z-50">

                    <ButtonNew
                        onClick={() => setOpen(true)}
                        size="sm"
                        variant="secondary"
                        className="
                            backdrop-blur-md
                            bg-white/85
                            shadow-[0_10px_35px_rgba(0,0,0,0.12)]
                            hover:shadow-[0_16px_45px_rgba(0,0,0,0.18)]
                            border-black/10
                            px-4
                            py-3
                            gap-2
                        "
                    >
                        <span className="text-sm leading-none">
                            ✦
                        </span>

                        <span>
                            Journal
                        </span>
                    </ButtonNew>

                </div>
            )}
        </>
    );
}