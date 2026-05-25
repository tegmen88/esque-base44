type Props = {
    onSelect: (text: string) => void;
};

const suggestions = [
    "architecture in japan",
    "berlin architecture",
    "asian editions",
    "scandinavian minimalism",
    "modern brutalism",
    "italian renaissance",
];

export default function ChatSuggestions({ onSelect }: Props) {
    return (
        <div className="px-3 py-2 sm:px-4 sm:py-3 border-t border-black/10 bg-[#f8f7f4]">
            <p className="text-[9px] sm:text-[10px] tracking-[0.18em] sm:tracking-[0.22em] uppercase text-black/35 mb-2 sm:mb-3">
                Explore
            </p>

            <div className="flex gap-2 overflow-x-auto whitespace-nowrap scrollbar-hide pb-1">
                {suggestions.map((s) => (
                    <button
                        type="button"
                        key={s}
                        onClick={() => onSelect(s)}
                        className="
                            flex-shrink-0
                            border
                            border-black/18
                            bg-white/70
                            px-2.5
                            sm:px-3
                            py-1.5
                            sm:py-2
                            rounded-md
                            text-[10px]
                            sm:text-[11px]
                            tracking-[0.11em]
                            sm:tracking-[0.16em]
                            uppercase
                            text-black/70
                            hover:bg-black
                            hover:text-white
                            transition-all
                            duration-300
                            cursor-pointer
                        "
                    >
                        {s}
                    </button>
                ))}
            </div>
        </div>
    );
}