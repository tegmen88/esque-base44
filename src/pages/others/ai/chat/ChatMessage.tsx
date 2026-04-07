import type { Message } from "../../../../types/chat";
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
    const isInitialMessage =
        !isUser && index === 0;

    const isLastBotMessage =
        !isUser && index === messages.length - 1;

    return (
        <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
            <div
                className={`px-4 py-2 rounded-xl max-w-[80%] text-sm ${
                    isUser
                        ? "bg-black text-white"
                        : "bg-gray-200 text-black"
                }`}
            >
                <div
                    className={
                        isUser
                            ? "[&_*]:!text-white text-white"
                            : "[&_*]:!text-gray-900 text-gray-900"
                    }
                >
                    <ReactMarkdown>{message.text}</ReactMarkdown>

                    {isLastBotMessage && (
                        <span className="cursor">|</span>
                    )}
                </div>

                {!isUser && !isInitialMessage && (
                    <div className="mt-2 space-y-1">
                        {links.length > 0 ? (
                            links.map((link, i) => (
                                <a
                                    key={i}
                                    href={link.url || "#"}
                                    onClick={(e) => {
                                        if (!link.url) e.preventDefault();
                                    }}
                                    className="block text-blue-600 underline text-xs"
                                >
                                    {link.title}
                                </a>
                            ))
                        ) : (
                            message.isComplete && ( // 🔥 FIXEN
                                <div className="text-xs opacity-50">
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