type ButtonProps = {
    children: React.ReactNode
    type?: "button" | "submit"
    onClick?: () => void
}

export default function Button({ children, type = "button", onClick }: ButtonProps) {

    return (

        <button
            type={type}
            onClick={onClick}
            className="border border-black px-6 py-3 font-serif text-sm tracking-wide hover:bg-black hover:text-white transition"

        >
            {children}
        </button>

    )

}