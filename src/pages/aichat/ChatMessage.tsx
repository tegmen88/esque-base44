import type { Message } from "../../types/chat.ts";
import ReactMarkdown from "react-markdown";

type Props = {
    message?: Message;
    index: number;
    messages: Message[];
    loading: boolean;
};

export default function ChatMessage({ message, index, messages }: Props) {
    if (!message) return null;

    const isUser = message.role === "user";
    const links = message.links ?? [];

    const isInitialMessage = !isUser && index === 0;
    const isLastBotMessage = !isUser && index === messages.length - 1;

    return (
        <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
            <div
                className={`
                    max-w-[86%]
                    rounded-xl
                    px-5
                    py-4
                    text-[14px]
                    leading-7
                    shadow-sm
                    ${
                    isUser
                        ? "bg-[#111111] text-white"
                        : "bg-[#f6f4ef] text-black/85"
                }
                `}
            >
                <div
                    className={
                        isUser
                            ? "prose prose-sm max-w-none prose-p:my-0 prose-strong:text-white text-white"
                            : "prose prose-sm max-w-none prose-p:my-0 prose-strong:text-black text-black/85"
                    }
                >
                    <ReactMarkdown>{message.text}</ReactMarkdown>

                    {isLastBotMessage && !message.isComplete && (
                        <span className="cursor">|</span>
                    )}
                </div>

                {!isUser && !isInitialMessage && (
                    <div className="mt-4 pt-3 border-t border-black/10">
                        {links.length > 0 ? (
                            <div className="flex flex-wrap gap-2">
                                {links.map((link, i) => (
                                    <a
                                        key={i}
                                        href={link.url || "#"}
                                        onClick={(e) => {
                                            if (!link.url) e.preventDefault();
                                        }}
                                        className="
                                            inline-flex
                                            items-center
                                            border
                                            border-black/15
                                            bg-white/70
                                            px-3
                                            py-1.5
                                            text-[10px]
                                            tracking-[0.16em]
                                            uppercase
                                            text-black/65
                                            no-underline
                                            hover:bg-black
                                            hover:text-white
                                            transition-all
                                            duration-300
                                        "
                                    >
                                        {link.title}
                                    </a>
                                ))}
                            </div>
                        ) : (
                            message.isComplete && (
                                <div className="text-[11px] tracking-[0.12em] uppercase text-black/35">
                                    No related content found
                                </div>
                            )
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}