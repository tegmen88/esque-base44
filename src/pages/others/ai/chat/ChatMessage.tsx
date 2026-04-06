import type { Message } from "../../../../types/chat";
import ReactMarkdown from "react-markdown";

type Props = {
    message?: Message;
};

export default function ChatMessage({ message }: Props) {
    if (!message) return null;

    const isUser = message.role === "user";
    const links = message.links ?? [];

    return (
        <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
            <div
                className={`px-4 py-2 rounded-xl max-w-[80%] text-sm ${
                    isUser
                        ? "bg-black text-white"
                        : "bg-gray-200 text-black"
                }`}
            >

                {/* Bounce loader */}
                {message.text === "..." ? (
                    <div className="flex gap-1 items-center h-5">
                        {[0, 1, 2].map(i => (
                            <span
                                key={i}
                                className="w-2 h-2 bg-gray-500 rounded-full animate-waveStrong"
                                style={{ animationDelay: `${i * 0.15}s` }}
                            />
                        ))}
                    </div>
                ) : (


/*                    {message.text === "..." ? (
                            <div className="flex gap-1 items-center">
                                <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></span>
                                <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-150"></span>
                                <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-300"></span>
                            </div>
                        ) : (

                    {message.text === "..." ? (
                            <div className="flex gap-1 text-gray-500 text-lg">
                                <span className="animate-pulse">.</span>
                                <span className="animate-pulse delay-150">.</span>
                                <span className="animate-pulse delay-300">.</span>
                            </div>
                        ) : (*/


                    <div className={isUser ? "[&_*]:!text-white text-white" : "[&_*]:!text-gray-900 text-gray-900"}>
                        <ReactMarkdown>{message.text}</ReactMarkdown>
                    </div>
                )}

                {!isUser && links.length > 0 && (
                    <div className="mt-2 space-y-1">
                        {links.map((link, i) => (
                            <a key={i} href={link.url || "#"} className="block text-blue-600 underline text-xs">
                                {link.title}
                            </a>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}