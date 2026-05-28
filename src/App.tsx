import {Routes, Route} from "react-router-dom";
import Layout from "./layout/Layout";

import Navigation from "./components/navigations/Navigation.tsx";

import Photogenesque from "./pages/PhotogenesqueNew";
import PhotogenesqueCountry from "./pages/PhotogenesqueCountryNew";

import Architectesque from "./pages/ArchitectesqueNew";
import ArchitectDetail from "./pages/ArchitectDetail";

import Bibliothesque from "./pages/BibliothesqueNew";
import EditionDetail from "./pages/EditionDetail";

import SearchPage from "./pages/others/ai/search/SearchPage";

import About from "./pages/about/About";
import ContactA from "./pages/contact/ContactA";
import Footer from "./pages/footer/FooterNew";
import ChatWidget from "./pages/aichat/ChatWidget.tsx";
import HomeHero from "./pages/home/HomeHero.tsx";

export default function App() {

    return (
        <Layout>
            <Navigation />
            <Routes>
                <Route path="/" element={<HomeHero />} />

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