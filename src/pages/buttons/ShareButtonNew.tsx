import { Share2 } from "lucide-react";
import React, { useState } from "react";

type ShareButtonProps = {
    title?: string;
    text?: string;
    url?: string;
    children?: React.ReactNode;
};

export default function ShareButton({
                                        title = "Ésque",
                                        text = "",
                                        url,
                                        children,
                                    }: ShareButtonProps) {

    const [copied, setCopied] = useState(false);

    const handleShare = async () => {
        const shareUrl = url || window.location.href;

        // MOBILE SHARE
        try {
            if (navigator.share) {
                await navigator.share({
                    title,
                    text,
                    url: shareUrl,
                });

                return;
            }
        } catch (err) {
            console.warn(
                "Native share failed, falling back to clipboard",
                err
            );
        }

        // CLIPBOARD FALLBACK
        try {

            if (
                window.isSecureContext &&
                navigator.clipboard?.writeText
            ) {
                await navigator.clipboard.writeText(shareUrl);
            } else {

                const textarea = document.createElement("textarea");

                textarea.value = shareUrl;

                textarea.style.position = "fixed";
                textarea.style.opacity = "0";

                document.body.appendChild(textarea);

                textarea.focus();
                textarea.select();

                document.execCommand("copy");

                document.body.removeChild(textarea);
            }

            setCopied(true);

            setTimeout(() => {
                setCopied(false);
            }, 2200);

        } catch (err) {
            console.error("Copy failed", err);
        }
    };

    return (
        <div className="relative inline-flex">

            <button
                type="button"
                onClick={handleShare}
                className="
                    group
                    flex
                    items-center
                    gap-3
                    mt-4

                    text-[11px]
                    tracking-[0.16em]
                    uppercase

                    text-black/45
                    hover:text-black

                    transition-all
                    duration-300

                    cursor-pointer
                "
            >

                {/* ICON */}

                <div
                    className="
                        w-8
                        h-8

                        border
                        border-black/15

                        bg-[#f8f7f4]

                        flex
                        items-center
                        justify-center

                        transition-all
                        duration-300

                        group-hover:bg-black
                        group-hover:border-black
                    "
                >
                    <Share2
                        size={14}
                        strokeWidth={1.5}
                        className="
                            transition-colors
                            duration-300
                            group-hover:text-white
                        "
                    />
                </div>

                {/* TEXT */}

                <span>
                    {children || "Share"}
                </span>

            </button>

            {/* COPIED OVERLAY */}

            <div
                className={`
                    absolute
                    left-0
                    -bottom-9

                    px-3
                    py-2

                    text-[10px]
                    tracking-[0.16em]
                    uppercase

                    bg-[#DBDED5]
                    text-black/70

                    transition-all
                    duration-300

                    ${
                    copied
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-1 pointer-events-none"
                }
                `}
            >
                Link copied
            </div>

        </div>
    );
}