import type { Message } from "../../../../types/chat";
import ChatMessage from "./ChatMessage";

type Props = {
    messages: Message[];
};

export default function ChatMessages({ messages }: Props) {
    return (
        <div className="flex-1 overflow-y-auto px-4 py-2 space-y-2">
            {messages
                .filter(Boolean)
                .map((msg, i) => (
                    <ChatMessage key={i} message={msg} />
                ))}
        </div>
    );
}