import { type FormEvent, useState } from "react";
import ButtonNew from "../buttons/Button.tsx";

export default function SubscribeForm() {

    const [email, setEmail] = useState("");

    const [status, setStatus] = useState<
        "idle" | "loading" | "success" | "error"
    >("idle");

    const [message, setMessage] = useState("");

    const handleSubmit = async (e: FormEvent) => {

        e.preventDefault();

        if (!email) return;

        setStatus("loading");
        setMessage("");

        try {

            const res = await fetch(
                import.meta.env.VITE_SUBSCRIBE_ENDPOINT,
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                    },

                    body: JSON.stringify({ email }),
                }
            );

            const data = await res.json();

            if (!res.ok) {
                throw new Error(
                    data.message || "Subscribe failed"
                );
            }

            setStatus("success");

            setMessage(
                data.message || "Subscribed quietly."
            );

            setEmail("");

        } catch (error) {

            console.error(error);

            setStatus("error");

            setMessage(
                error instanceof Error
                    ? error.message
                    : "Something went quiet. Please try again."
            );
        }
    };

    if (status === "success") {

        return (
            <p className="text-sm italic text-black/45">
                {message}
            </p>
        );
    }

    return (

        <div>

            <form
                onSubmit={handleSubmit}
                className="flex items-end gap-3"
            >

                <input
                    type="email"
                    required

                    value={email}

                    disabled={status === "loading"}

                    onChange={(e) => {

                        setEmail(e.target.value);

                        if (status !== "idle") {
                            setStatus("idle");
                        }

                        if (message) {
                            setMessage("");
                        }
                    }}

                    placeholder="Email address"

                    className="
                        flex-1
                        bg-transparent

                        border-b
                        border-black/15

                        pb-2

                        text-sm
                        text-black/80

                        placeholder:text-black/25

                        focus:outline-none
                        focus:border-black/40

                        disabled:opacity-40

                        transition-colors
                        duration-500
                    "
                />

                <ButtonNew
                    type="submit"

                    size="sm"

                    variant="ghost"

                    className="
                        !px-0
                        !py-0

                        !text-black/45

                        hover:!text-black

                        disabled:pointer-events-none
                        disabled:opacity-40
                    "
                >
                    {status === "loading"
                        ? "Sending"
                        : "Subscribe"}
                </ButtonNew>

            </form>

            {status === "error" && (

                <p className="
                    mt-3
                    text-xs
                    italic
                    text-black/40
                ">
                    {message}
                </p>

            )}

        </div>
    );
}