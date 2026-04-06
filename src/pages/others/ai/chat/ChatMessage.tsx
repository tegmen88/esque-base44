import type { Message } from "../../../../types/chat";

type Props = {
    message?: Message;
};

export default function ChatMessage({ message }: Props) {
    // 🔥 skydd
    if (!message) return null;

    const isUser = message.role === "user";
    const links = message.links ?? [];

    return (
        <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
            <div
                className={`px-4 py-2 rounded-xl max-w-[80%] text-sm ${
                    isUser
                        ? "bg-neutral-900 text-white"
                        : "bg-gray-100 text-black"
                }`}
            >
                {message.text}

                {/* 🔗 länkar */}
                {!isUser && links.length > 0 && (
                    <div className="mt-2 space-y-1">
                        {links.map((link, i) => (
                            <a
                                key={i}
                                href={link.url || "#"}
                                className="block text-blue-600 underline text-xs"
                            >
                                {link.title}
                            </a>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}