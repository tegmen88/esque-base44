import React, { useState } from "react";
import Button from "../buttons/ButtonNew.tsx";

type Props = {
    onSend: (text: string) => void;
};

export default function ChatInput({ onSend }: Props) {
    const [value, setValue] = useState("");

    const inputRef = React.useRef<HTMLInputElement | null>(null);

    function send() {
        const text = value.trim();

        if (!text) return;

        onSend(text);
        setValue("");
        inputRef.current?.focus();
    }

    return (
        <div className="border-t border-black/10 bg-white px-3 py-3 sm:px-4 sm:py-4">
            <div className="flex items-center gap-2 sm:gap-3">
                <input
                    ref={inputRef}
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && send()}
                    placeholder="Ask about Ésque..."
                    className="
                        flex-1
                        min-w-0
                        h-10
                        sm:h-12
                        border
                        border-black/15
                        bg-[#faf9f6]
                        px-3
                        sm:px-4
                        text-xs
                        sm:text-sm
                        tracking-[0.01em]
                        sm:tracking-[0.02em]
                        text-black/80
                        placeholder:text-black/35
                        focus:outline-none
                        focus:border-black/40
                        transition-all
                        duration-300
                    "
                />

                <Button
                    onClick={send}
                    size="sm"
                    className="
                        h-10
                        sm:h-12
                        px-4
                        sm:px-6
                        text-xs
                        sm:text-sm
                        tracking-[0.1em]
                        sm:tracking-[0.12em]
                        uppercase
                        flex-shrink-0
                    "
                >
                    Send
                </Button>
            </div>
        </div>
    );
}