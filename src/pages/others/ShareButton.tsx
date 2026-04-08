import {Share2} from "lucide-react";
import React from "react";

type ShareButtonProps = {
    title?: string;
    text?: string;
    url?: string;
    children?: React.ReactNode;
};

export default function ShareButton({
                                        title = "Check this out",
                                        text = "",
                                        url,
                                        children
                                    }: ShareButtonProps) {

    const handleShare = () => {
        const shareUrl = url || window.location.href;

        if (navigator.share) {
            navigator.share({
                title,
                text,
                url: shareUrl,
            });
        } else {
            navigator.clipboard.writeText(shareUrl);
        }
    };

    return (
        <button
            onClick={handleShare}
            className="flex items-center gap-2 mt-4 text-sm tracking-[0.12em] text-black/40 hover:text-black transitio cursor-pointer"
        >
            {/* ICON */}
            <div className="w-7 h-7 border border-black/20 rounded-full flex items-center justify-center">
                <Share2 size={14} strokeWidth={1.5} />
            </div>

            {/* TEXT */}
            <span>{children || "SHARE"}</span>
        </button>
    );
}