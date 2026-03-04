import HTMLFlipBook from "react-pageflip"
import type {ReactNode} from "react";

type Props = {
    children: ReactNode[]
}

export default function MagazineViewer({ children }: Props) {

    return (

        <HTMLFlipBook
            width={450}
            height={600}
            size="stretch"
            minWidth={315}
            maxWidth={1000}
            minHeight={400}
            maxHeight={1536}
            startPage={0}
            drawShadow={true}
            flippingTime={800}
            usePortrait={true}
            startZIndex={0}
            autoSize={true}
            maxShadowOpacity={0.5}
            showCover={true}
            mobileScrollSupport={true}
            swipeDistance={30}
            clickEventForward={true}
            useMouseEvents={true}

            /* dessa två saknades */
            showPageCorners={true}
            disableFlipByClick={false}

            style={{}}
            className="shadow-2xl"
        >

            {children}

        </HTMLFlipBook>

    )
}