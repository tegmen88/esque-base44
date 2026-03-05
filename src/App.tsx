import { Routes, Route } from "react-router-dom";
import Layout from "./layout/Layout";

import Photogenesque from "./pages/Photogenesque";
import Architectesque from "./pages/Architectesque";
import Bibliothesque from "./pages/Bibliothesque";
import PhotogenesqueCountry from "./pages/PhotogenesqueCountry.tsx";
import Navigation from "./components/Navigation.tsx";
import HomeE from "./pages/home/HomeE.tsx";
import ArchitectDetail from "./pages/ArchitectDetail";
import EditionDetail from "./pages/EditionDetail.tsx";
import Footer from "./pages/others/Footer.tsx";
import About from "./pages/others/About.tsx";
import ContactA from "./pages/others/ContactA.tsx";

export default function App() {
    return (
        <Layout>
            <Navigation />
            <Routes>
                <Route path="/" element={<HomeE />} />

                <Route path="/photogenesque" element={<Photogenesque />} />
                <Route path="/photogenesque/:country" element={<PhotogenesqueCountry />} />

                <Route path="/architectesque" element={<Architectesque />} />
                <Route path="/architectesque/:project" element={<ArchitectDetail />} />

                <Route path="/bibliothesque" element={<Bibliothesque />} />
                <Route path="/bibliothesque/:edition" element={<EditionDetail />} />

                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<ContactA />} />
            </Routes>
            <Footer />
        </Layout>
    );
}