import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

// Home sections
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import Features from './components/Features';
import Products from './components/Products';
import CookingMethod from './components/CookingMethod';
import BrandStatement from './components/BrandStatement';

// Detail pages
import AboutPage from './pages/AboutPage';
import ProductsPage from './pages/ProductsPage';
import FeaturesPage from './pages/FeaturesPage';
import ContactPage from './pages/ContactPage';

function HomePage() {
  return (
    <main>
      <Hero />
      <Marquee />
      <About />
      <Features />
      <Products />
      <CookingMethod />
      <BrandStatement />
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="grain-overlay min-h-screen">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
        <Footer />
        <WhatsAppButton />
      </div>
    </BrowserRouter>
  );
}
