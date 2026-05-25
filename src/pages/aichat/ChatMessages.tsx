import type { Message } from "../../types/chat.ts";
import ChatMessage from "./ChatMessage.tsx";

type Props = {
    messages: Message[];
    loading: boolean;
};

export default function ChatMessages({
                                         messages,
                                         loading,
                                     }: Props) {
    return (
        <div
            className="
                flex-1
                overflow-y-auto
                px-4
                sm:px-6
                py-5
                space-y-6
                bg-[#fcfbf8]
            "
        >
            {messages.map((message, index) => (
                <div
                    key={index}
                    className={`
                        flex
                        ${message.role === "user"
                        ? "justify-end"
                        : "justify-start"}
                    `}
                >
                    <div
                        className="
                            w-full
                            max-w-[88%]
                            sm:max-w-[78%]
                        "
                    >
                        <ChatMessage
                            message={message}
                            index={index}
                            messages={messages}
                            loading={loading}
                        />
                    </div>
                </div>
            ))}
        </div>
    );
}