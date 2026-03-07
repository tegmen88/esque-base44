import { Routes, Route } from "react-router-dom";
import Layout from "./layout/Layout";

import NavigationA from "./components/NavigationA";

import HomeE from "./pages/home/HomeE";

import Photogenesque from "./pages/Photogenesque";
import PhotogenesqueCountry from "./pages/PhotogenesqueCountry";

import Architectesque from "./pages/Architectesque";
import ArchitectDetail from "./pages/ArchitectDetail";

import Bibliothesque from "./pages/Bibliothesque";
import EditionDetail from "./pages/EditionDetail";

import SearchPage from "./pages/others/search/SearchPage";

import About from "./pages/others/About";
import ContactA from "./pages/others/ContactA";
import Footer from "./pages/others/Footer";
import ChatWidget from "./pages/others/chat/ChatWidget.tsx";

export default function App() {

    return (
        <Layout>
            <NavigationA />
            <Routes>
                <Route path="/" element={<HomeE />} />

                <Route path="/photogenesque" element={<Photogenesque />} />
                <Route path="/photogenesque/:country" element={<PhotogenesqueCountry />} />

                <Route path="/architectesque" element={<Architectesque />} />
                <Route path="/architectesque/:project" element={<ArchitectDetail />} />

                <Route path="/bibliothesque" element={<Bibliothesque />} />
                <Route path="/bibliothesque/:edition" element={<EditionDetail />} />

                <Route path="/search" element={<SearchPage />} />

                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<ContactA />} />

            </Routes>

            <Footer />
            <ChatWidget />

        </Layout>
    )
}