export default function Navbar() {
    return (
        <nav className="flex items-center justify-between py-8">
            {/* Logo */}
            <div className="text-2xl tracking-[0.06em]">
                Ésque
            </div>

            {/* Nav links */}
            <div className="flex items-center gap-10 text-lg">
                <a href="/architectesque" className="font-normal">
                    Architectésque
                </a>
                <a href="/photogenesque" className="font-normal">
                    Photogénésque
                </a>
                <a href="/bibliothesque" className="font-normal">
                    Bibliothésque
                </a>
            </div>
        </nav>
    );
}