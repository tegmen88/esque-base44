import type { Message } from "../../../../types/chat";
import ChatMessage from "./ChatMessage";

type Props = {
    messages: Message[];
};

export default function ChatMessages({ messages }: Props) {
    return (
        <div className="flex flex-col gap-2 p-4 overflow-y-auto flex-1">
            {messages.map((message, index) => (
                <ChatMessage
                    key={index}
                    message={message}
                    index={index}
                    messages={messages}
                />
            ))}
        </div>
    );
}