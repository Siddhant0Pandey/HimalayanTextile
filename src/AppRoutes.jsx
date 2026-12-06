import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Layout from "./components/Layout";
import NoPage from "./components/NoPage";
import About from "./pages/About";
import Fibers from "./pages/Fibers";
import Home from "./pages/Home";
import Yarn from "./pages/Yarn";
import OurStory from "./pages/OurStory";
import Contact from "./pages/Contact";
import Sustainable from "./pages/Sustainable";
import Fabric from "./pages/Fabric";
import Journals from "./pages/Journals";

import Nettle from "./components/Fiber/Products/Nettle";
import HempTextile from "./components/Fiber/Products/HempTextile";
import OurBrand from "./components/About/OurBrand/OurBrand";
import CottonTextile from "./components/Fiber/Products/CottonTextile";
import FlaxTextile from "./components/Fiber/Products/FlaxTextile";
import JuteTextile from "./components/Fiber/Products/JuteTextile";
import SilkTextile from "./components/Fiber/Products/SilkTextile";
import CactusTextile from "./components/Fiber/Products/CactusTextile";
import BanaanaFiber from "./components/Fiber/Products/BananaFiber";
import WoolFiber from "./components/Fiber/Products/WoolFiber";
import JournalsDetails from "./components/Journals/JournalsDetails";

const PAGE_TITLES = {
  "/": "Himalayan Textile Industries | Natural Fibres, Yarns & Fabrics",
  "/about": "About Us | Himalayan Textile Industries",
  "/our-story": "Our Story | Himalayan Textile Industries",
  "/our-brand": "Our Brand — Dangiz | Himalayan Textile Industries",
  "/fiber": "Natural Fibres | Himalayan Textile Industries",
  "/yarn": "Yarn Collection & Craft | Himalayan Textile Industries",
  "/fabric": "Natural Fabrics | Himalayan Textile Industries",
  "/sustainable": "Sustainability | Himalayan Textile Industries",
  "/journals": "Journals | Himalayan Textile Industries",
  "/contact": "Contact Us | Himalayan Textile Industries",
  "/nettle": "Nettle Fibre Process | Himalayan Textile Industries",
  "/hemp": "Hemp Fibre Process | Himalayan Textile Industries",
  "/flax": "Flax Fibre Process | Himalayan Textile Industries",
  "/jute": "Jute Fibre Process | Himalayan Textile Industries",
  "/cotton": "Cotton Fibre Process | Himalayan Textile Industries",
  "/silk": "Silk Fibre Process | Himalayan Textile Industries",
  "/cactus": "Cactus Fibre Process | Himalayan Textile Industries",
  "/banana": "Banana Fibre Process | Himalayan Textile Industries",
  "/wool": "Wool Fibre Process | Himalayan Textile Industries",
};

function AppRoutes() {
  const location = useLocation();

  useEffect(() => {
    const key = location.pathname.toLowerCase();
    if (key.startsWith("/blog/")) {
      document.title = "Journal Article | Himalayan Textile Industries";
    } else {
      document.title =
        PAGE_TITLES[key] || "Himalayan Textile Industries";
    }
  }, [location.pathname]);

  return (
    <Routes location={location}>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/our-story" element={<OurStory />} />
        <Route path="/our-brand" element={<OurBrand />} />
        <Route path="/fiber" element={<Fibers />} />
        <Route path="/yarn" element={<Yarn />} />
        <Route path="/fabric" element={<Fabric />} />
        <Route path="/sustainable" element={<Sustainable />} />
        <Route path="/journals" element={<Journals />} />
        <Route path="/blog/:slug" element={<JournalsDetails />} />

        <Route path="/Nettle" element={<Nettle />} />
        <Route path="/Hemp" element={<HempTextile />} />
        <Route path="/flax" element={<FlaxTextile />} />
        <Route path="/jute" element={<JuteTextile />} />
        <Route path="/cotton" element={<CottonTextile />} />
        <Route path="/silk" element={<SilkTextile />} />
        <Route path="/cactus" element={<CactusTextile />} />
        <Route path="/banana" element={<BanaanaFiber />} />
        <Route path="/wool" element={<WoolFiber />} />
        <Route path="*" element={<NoPage />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
