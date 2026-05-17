type ButtonProps = {
    children: React.ReactNode
    type?: "button" | "submit"
    onClick?: () => void
    className?: string
    size?: "sm" | "md"
    variant?: "primary" | "secondary" | "ghost"
}

export default function ButtonNew({
                                      children,
                                      type = "button",
                                      onClick,
                                      className,
                                      size = "md",
                                      variant = "primary"
                                  }: ButtonProps) {

    const sizes = {
        sm: "px-3 py-2 text-[10px] sm:px-4 sm:py-2 sm:text-xs",
        md: "px-5 py-3 text-[11px] sm:px-8 sm:py-4 sm:text-sm"
    }

    const variants = {
        primary: `
            bg-black
            text-white
            border border-black
            hover:bg-transparent
            hover:text-black
        `,

        secondary: `
            bg-transparent
            text-black
            border border-black/15
            hover:border-black
            hover:bg-black
            hover:text-white
        `,

        ghost: `
            bg-transparent
            text-black/60
            border border-transparent
            hover:text-black
        `
    }

    return (
        <button
            type={type}
            onClick={onClick}
            className={`
                inline-flex
                items-center
                justify-center
                whitespace-nowrap

                uppercase
                tracking-[0.16em]
                sm:tracking-[0.25em]
                font-medium

                transition-all
                duration-500
                ease-out

                cursor-pointer

                ${sizes[size]}
                ${variants[variant]}
                ${className || ""}
            `}
        >
            {children}
        </button>
    )
}