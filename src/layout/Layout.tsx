
import * as React from "react";

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-[#F6F4F0] text-black">
            <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
                {children}
            </div>
        </div>
    );
}
