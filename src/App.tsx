import { Routes, Route } from "react-router-dom";
import Layout from "./layout/Layout";
import Navbar from "./components/Navbar";

import Photogenesque from "./pages/Photogenesque";
import Architectesque from "./pages/Architectesque";
import Bibliothesque from "./pages/Bibliothesque";

export default function App() {
    return (
        <Layout>
            <Navbar />
            <Routes>
                <Route path="/" element={<div>Home</div>} />
                <Route path="/photogenesque" element={<Photogenesque />} />
                <Route path="/architectesque" element={<Architectesque />} />
                <Route path="/bibliothesque" element={<Bibliothesque />} />
            </Routes>
        </Layout>
    );
}