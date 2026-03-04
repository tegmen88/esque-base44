import { forwardRef } from "react"

type Props = {
    children: React.ReactNode
}

const MagazinePage = forwardRef<HTMLDivElement, Props>(
    ({ children }, ref) => {

        return (
            <div
                ref={ref}
                className="bg-white flex items-center justify-center p-10 text-xl"
            >
                {children}
            </div>
        )

    }
)

export default MagazinePage