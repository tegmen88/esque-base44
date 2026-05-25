import { Share2 } from "lucide-react";
import React from "react";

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
    const handleShare = async () => {
        const shareUrl = url || window.location.href;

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
            console.warn("Native share failed, falling back to clipboard", err);
        }

        try {
            if (window.isSecureContext && navigator.clipboard?.writeText) {
                await navigator.clipboard.writeText(shareUrl);
                return;
            }

            const textarea = document.createElement("textarea");
            textarea.value = shareUrl;
            textarea.style.position = "fixed";
            textarea.style.opacity = "0";
            document.body.appendChild(textarea);
            textarea.focus();
            textarea.select();
            document.execCommand("copy");
            document.body.removeChild(textarea);
        } catch (err) {
            console.error("Copy failed", err);
        }
    };

    return (
        <button
            type="button"
            onClick={handleShare}
            className="flex items-center gap-2 mt-4 text-sm tracking-[0.12em] text-black/40 hover:text-black transition cursor-pointer"
        >
            <div className="w-7 h-7 border border-black/20 rounded-full flex items-center justify-center">
                <Share2 size={14} strokeWidth={1.5} />
            </div>

            <span>{children || "SHARE"}</span>
        </button>
    );
}