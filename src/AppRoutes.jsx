import { Routes, Route, useLocation } from "react-router-dom";
import { lazy, useEffect } from "react";
import Layout from "./components/Layout";
import NoPage from "./components/NoPage";
import Home from "./pages/Home";

// Every page but Home loads on demand, so first visit only downloads Home.
const About = lazy(() => import("./pages/About"));
const Fibers = lazy(() => import("./pages/Fibers"));
const Yarn = lazy(() => import("./pages/Yarn"));
const OurStory = lazy(() => import("./pages/OurStory"));
const Contact = lazy(() => import("./pages/Contact"));
const Sustainable = lazy(() => import("./pages/Sustainable"));
const Fabric = lazy(() => import("./pages/Fabric"));
const Journals = lazy(() => import("./pages/Journals"));

const Nettle = lazy(() => import("./components/Fiber/Products/Nettle"));
const HempTextile = lazy(() => import("./components/Fiber/Products/HempTextile"));
const OurBrand = lazy(() => import("./components/About/OurBrand/OurBrand"));
const CottonTextile = lazy(() => import("./components/Fiber/Products/CottonTextile"));
const FlaxTextile = lazy(() => import("./components/Fiber/Products/FlaxTextile"));
const JuteTextile = lazy(() => import("./components/Fiber/Products/JuteTextile"));
const SilkTextile = lazy(() => import("./components/Fiber/Products/SilkTextile"));
const CactusTextile = lazy(() => import("./components/Fiber/Products/CactusTextile"));
const BanaanaFiber = lazy(() => import("./components/Fiber/Products/BananaFiber"));
const WoolFiber = lazy(() => import("./components/Fiber/Products/WoolFiber"));
const JournalsDetails = lazy(() => import("./components/Journals/JournalsDetails"));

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
