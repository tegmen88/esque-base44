type ButtonProps = {
    children: React.ReactNode
    type?: "button" | "submit"
    onClick?: () => void
    className?: string
    size?: "sm" | "md"
}

export default function Button({
                                   children,
                                   type = "button",
                                   onClick,
                                   className,
                                   size = "md"
                               }: ButtonProps) {

    const sizes = {
        sm: "px-3 py-1.5 text-sm",
        md: "px-8 py-4 text-sm"
    }

    return (
        <button
            type={type}
            onClick={onClick}
            className={`
                border border-black
                font-serif tracking-wide
                bg-black text-white
                hover:bg-white hover:text-black hover:tracking-widest
                transition-colors duration-300 ease-in-out
                disabled:opacity-50 disabled:cursor-not-allowed
                cursor-pointer
                ${sizes[size]}
                ${className || ""}
            `}
        >
            {children}
        </button>
    )
}