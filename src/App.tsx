import {Routes, Route} from "react-router-dom";
import Layout from "./layout/Layout";

import Navigation from "./components/navigations/NavigationUI.tsx";

import Photogenesque from "./pages/Photogenesque.tsx";
import PhotogenesqueCountry from "./pages/PhotogenesqueCountry.tsx";

import Architectesque from "./pages/Architectesque.tsx";
import ArchitectDetail from "./pages/ArchitectDetail.tsx";

import Bibliothesque from "./pages/Bibliothesque.tsx";
import EditionDetailNew from "./pages/EditionDetail.tsx";

import Contact from "./pages/contact/Contact.tsx";
import Footer from "./pages/footer/Footer.tsx";
import ChatWidget from "./pages/aichat/ChatWidget.tsx";
import About from "./pages/about/About";
import PrivacyPolicy from "./pages/footer/legal/PrivacyPolicy.tsx";
import TermsCopyright from "./pages/footer/legal/TermsCopyright.tsx";
import Home from "./pages/home/Home.tsx";
import ScrollToTop from "./ScrollToTop.tsx";

export default function App() {

    return (
        <Layout>
            <ScrollToTop />
            <Navigation />

            <Routes>
                <Route path="/" element={<Home />} />

                <Route path="/photogenesque" element={<Photogenesque />} />
                <Route path="/photogenesque/:country" element={<PhotogenesqueCountry />} />

                <Route path="/architectesque" element={<Architectesque />} />
                <Route path="/architectesque/:project" element={<ArchitectDetail />} />

                <Route path="/bibliothesque" element={<Bibliothesque />} />
                <Route path="/bibliothesque/:edition" element={<EditionDetailNew />} />

                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="/terms-copyright" element={<TermsCopyright />} />

            </Routes>
            <Footer />
            <ChatWidget />
        </Layout>
    )
}