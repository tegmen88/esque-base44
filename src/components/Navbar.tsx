export default function Navbar() {
    return (
        <nav className="flex items-center justify-between py-8">
            <div className="text-2xl tracking-[0.06em]">
                Ésque
            </div>

            <div className="hidden md:flex items-center gap-8 text-lg">
                <a href="/architectesque">Architectésque</a>
                <a href="/photogenesque">Photogénésque</a>
                <a href="/bibliothesque">Bibliothésque</a>
            </div>
        </nav>
    );
}