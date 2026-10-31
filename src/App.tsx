import {Routes, Route} from "react-router-dom";
import Layout from "./layout/Layout";

import Navigation from "./components/navigations/Navigation.tsx";

import Photogenesque from "./pages/PhotogenesqueNew";
import PhotogenesqueCountry from "./pages/PhotogenesqueCountryNew";

import Architectesque from "./pages/ArchitectesqueNew";
import ArchitectDetailNew from "./pages/ArchitectDetailNew.tsx";

import Bibliothesque from "./pages/BibliothesqueNew";
import EditionDetailNew from "./pages/EditionDetailNew";

import SearchPage from "./pages/garbage/search/SearchPage";

import ContactC from "./pages/contact/ContactC";
import Footer from "./pages/footer/FooterNew";
import ChatWidget from "./pages/aichat/ChatWidget.tsx";
import HomeHeroNewNewNew from "./pages/home/HomeHeroNewNewNew.tsx";
import AboutNewNew from "./pages/about/AboutNewNew";
import PrivacyPolicy from "./pages/footer/legal/PrivacyPolicy.tsx";
import TermsCopyright from "./pages/footer/legal/TermsCopyright.tsx";

export default function App() {

    return (
        <Layout>
            <Navigation />
            <Routes>
                <Route path="/" element={<HomeHeroNewNewNew />} />

                <Route path="/photogenesque" element={<Photogenesque />} />
                <Route path="/photogenesque/:country" element={<PhotogenesqueCountry />} />

                <Route path="/architectesque" element={<Architectesque />} />
                <Route path="/architectesque/:project" element={<ArchitectDetailNew />} />

                <Route path="/bibliothesque" element={<Bibliothesque />} />
                <Route path="/bibliothesque/:edition" element={<EditionDetailNew />} />

                <Route path="/search" element={<SearchPage />} />

                <Route path="/about" element={<AboutNewNew />} />
                <Route path="/contact" element={<ContactC />} />
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="/terms-copyright" element={<TermsCopyright />} />

            </Routes>

            <Footer />
            <ChatWidget />
        </Layout>
    )
}