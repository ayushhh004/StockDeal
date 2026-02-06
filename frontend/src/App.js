import React, { useState } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Instagram, MessageCircle, Mail, ArrowRight, TrendingUp, Shield, Users, Target, Award, BarChart3, Menu, X } from "lucide-react";

const Home = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/50 shadow-sm">
        <div className="container mx-auto px-6 md:px-12 lg:px-24 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <img 
                src="https://customer-assets.emergentagent.com/job_7d13ecb0-860d-4911-8000-ed8a9f2063b1/artifacts/05p0ejww_image.png" 
                alt="Stoxdeal Logo" 
                className="h-12 w-auto"
              />
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <button 
                onClick={() => scrollToSection('hero')}
                className="text-slate-700 hover:text-emerald-600 font-medium transition-colors"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('services')}
                className="text-slate-700 hover:text-emerald-600 font-medium transition-colors"
              >
                Services
              </button>
              <button 
                onClick={() => scrollToSection('about')}
                className="text-slate-700 hover:text-emerald-600 font-medium transition-colors"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="text-slate-700 hover:text-emerald-600 font-medium transition-colors"
              >
                Contact
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="bg-slate-900 text-white hover:bg-slate-800 rounded-sm px-6 py-2.5 font-medium transition-colors"
                data-testid="navbar-get-started-btn"
              >
                Get Started
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-slate-700"
              data-testid="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-3" data-testid="mobile-menu">
              <button 
                onClick={() => scrollToSection('hero')}
                className="block w-full text-left text-slate-700 hover:text-emerald-600 font-medium py-2 transition-colors"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('services')}
                className="block w-full text-left text-slate-700 hover:text-emerald-600 font-medium py-2 transition-colors"
              >
                Services
              </button>
              <button 
                onClick={() => scrollToSection('about')}
                className="block w-full text-left text-slate-700 hover:text-emerald-600 font-medium py-2 transition-colors"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="block w-full text-left text-slate-700 hover:text-emerald-600 font-medium py-2 transition-colors"
              >
                Contact
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="w-full bg-slate-900 text-white hover:bg-slate-800 rounded-sm px-6 py-2.5 font-medium transition-colors"
              >
                Get Started
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="pt-24 md:pt-32 bg-slate-50" data-testid="hero-section">
        <div className="container mx-auto px-6 md:px-12 lg:px-24 py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight text-slate-900" style={{ fontFamily: 'Merriweather, serif' }}>
                  Smart Trading,<br />Better Deals
                </h1>
                <p className="text-lg md:text-xl leading-relaxed text-slate-600" style={{ fontFamily: 'Manrope, sans-serif' }}>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="bg-slate-900 text-white hover:bg-slate-800 rounded-sm px-8 py-3 font-medium transition-colors inline-flex items-center justify-center group"
                  data-testid="hero-get-started-btn"
                >
                  Get Started
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </button>
                <button 
                  onClick={() => scrollToSection('services')}
                  className="bg-white text-slate-900 border border-slate-200 hover:bg-slate-50 rounded-sm px-8 py-3 font-medium transition-colors"
                  data-testid="hero-learn-more-btn"
                >
                  Learn More
                </button>
              </div>
            </div>

            {/* Right Visual */}
            <div className="relative">
              <div className="aspect-[4/3] rounded-sm overflow-hidden shadow-[0_4px_12px_rgba(0,0,0,0.1)]">
                <img 
                  src="https://images.unsplash.com/photo-1762279389020-eeeb69c25813?crop=entropy&cs=srgb&fm=jpg&q=85" 
                  alt="Trading Dashboard" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-emerald-500 text-white p-6 rounded-sm shadow-lg">
                <div className="flex items-center space-x-3">
                  <TrendingUp size={32} />
                  <div>
                    <div className="text-2xl font-bold">100+</div>
                    <div className="text-sm opacity-90">Active Traders</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="bg-white" data-testid="services-section">
        <div className="container mx-auto px-6 md:px-12 lg:px-24 py-20 md:py-32">
          <div className="text-center mb-16 space-y-4">
            <p className="text-sm font-medium tracking-wider uppercase text-slate-500">Our Services</p>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900" style={{ fontFamily: 'Merriweather, serif' }}>
              Comprehensive Trading Solutions
            </h2>
            <p className="text-lg leading-relaxed text-slate-600 max-w-2xl mx-auto" style={{ fontFamily: 'Manrope, sans-serif' }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Service Card 1 */}
            <div className="bg-white border border-slate-100 p-8 hover:border-emerald-500/30 transition-colors group" data-testid="service-card-1">
              <div className="w-14 h-14 bg-emerald-500/10 rounded-sm flex items-center justify-center mb-6 group-hover:bg-emerald-500 transition-colors">
                <BarChart3 className="text-emerald-600 group-hover:text-white transition-colors" size={28} />
              </div>
              <h3 className="text-2xl md:text-3xl font-semibold text-slate-900 mb-4" style={{ fontFamily: 'Merriweather, serif' }}>
                Market Analysis
              </h3>
              <p className="text-base leading-relaxed text-slate-600" style={{ fontFamily: 'Manrope, sans-serif' }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
              </p>
            </div>

            {/* Service Card 2 */}
            <div className="bg-white border border-slate-100 p-8 hover:border-emerald-500/30 transition-colors group" data-testid="service-card-2">
              <div className="w-14 h-14 bg-emerald-500/10 rounded-sm flex items-center justify-center mb-6 group-hover:bg-emerald-500 transition-colors">
                <Shield className="text-emerald-600 group-hover:text-white transition-colors" size={28} />
              </div>
              <h3 className="text-2xl md:text-3xl font-semibold text-slate-900 mb-4" style={{ fontFamily: 'Merriweather, serif' }}>
                Secure Trading
              </h3>
              <p className="text-base leading-relaxed text-slate-600" style={{ fontFamily: 'Manrope, sans-serif' }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
              </p>
            </div>

            {/* Service Card 3 */}
            <div className="bg-white border border-slate-100 p-8 hover:border-emerald-500/30 transition-colors group" data-testid="service-card-3">
              <div className="w-14 h-14 bg-emerald-500/10 rounded-sm flex items-center justify-center mb-6 group-hover:bg-emerald-500 transition-colors">
                <Target className="text-emerald-600 group-hover:text-white transition-colors" size={28} />
              </div>
              <h3 className="text-2xl md:text-3xl font-semibold text-slate-900 mb-4" style={{ fontFamily: 'Merriweather, serif' }}>
                Strategic Planning
              </h3>
              <p className="text-base leading-relaxed text-slate-600" style={{ fontFamily: 'Manrope, sans-serif' }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
              </p>
            </div>

            {/* Service Card 4 */}
            <div className="bg-white border border-slate-100 p-8 hover:border-emerald-500/30 transition-colors group" data-testid="service-card-4">
              <div className="w-14 h-14 bg-emerald-500/10 rounded-sm flex items-center justify-center mb-6 group-hover:bg-emerald-500 transition-colors">
                <Users className="text-emerald-600 group-hover:text-white transition-colors" size={28} />
              </div>
              <h3 className="text-2xl md:text-3xl font-semibold text-slate-900 mb-4" style={{ fontFamily: 'Merriweather, serif' }}>
                Expert Consultation
              </h3>
              <p className="text-base leading-relaxed text-slate-600" style={{ fontFamily: 'Manrope, sans-serif' }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
              </p>
            </div>

            {/* Service Card 5 */}
            <div className="bg-white border border-slate-100 p-8 hover:border-emerald-500/30 transition-colors group" data-testid="service-card-5">
              <div className="w-14 h-14 bg-emerald-500/10 rounded-sm flex items-center justify-center mb-6 group-hover:bg-emerald-500 transition-colors">
                <Award className="text-emerald-600 group-hover:text-white transition-colors" size={28} />
              </div>
              <h3 className="text-2xl md:text-3xl font-semibold text-slate-900 mb-4" style={{ fontFamily: 'Merriweather, serif' }}>
                Premium Deals
              </h3>
              <p className="text-base leading-relaxed text-slate-600" style={{ fontFamily: 'Manrope, sans-serif' }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
              </p>
            </div>

            {/* Service Card 6 */}
            <div className="bg-white border border-slate-100 p-8 hover:border-emerald-500/30 transition-colors group" data-testid="service-card-6">
              <div className="w-14 h-14 bg-emerald-500/10 rounded-sm flex items-center justify-center mb-6 group-hover:bg-emerald-500 transition-colors">
                <TrendingUp className="text-emerald-600 group-hover:text-white transition-colors" size={28} />
              </div>
              <h3 className="text-2xl md:text-3xl font-semibold text-slate-900 mb-4" style={{ fontFamily: 'Merriweather, serif' }}>
                Portfolio Growth
              </h3>
              <p className="text-base leading-relaxed text-slate-600" style={{ fontFamily: 'Manrope, sans-serif' }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-slate-900 text-white" data-testid="about-section">
        <div className="container mx-auto px-6 md:px-12 lg:px-24 py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Visual */}
            <div className="order-2 md:order-1">
              <div className="aspect-[4/3] rounded-sm overflow-hidden shadow-[0_4px_12px_rgba(0,0,0,0.3)]">
                <img 
                  src="https://images.unsplash.com/photo-1761735486549-7a6a04e67061?crop=entropy&cs=srgb&fm=jpg&q=85" 
                  alt="Our Team" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right Content */}
            <div className="space-y-6 order-1 md:order-2">
              <div className="space-y-4">
                <p className="text-sm font-medium tracking-wider uppercase text-emerald-400">About Us</p>
                <h2 className="text-3xl md:text-5xl font-bold tracking-tight" style={{ fontFamily: 'Merriweather, serif' }}>
                  Building Trust Through Excellence
                </h2>
              </div>
              <div className="space-y-4 text-slate-300" style={{ fontFamily: 'Manrope, sans-serif' }}>
                <p className="text-lg leading-relaxed">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                </p>
                <p className="text-base leading-relaxed">
                  Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                </p>
                <p className="text-base leading-relaxed">
                  Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
                </p>
              </div>
              <div className="pt-4">
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="bg-emerald-500 text-white hover:bg-emerald-600 rounded-sm px-8 py-3 font-medium transition-colors inline-flex items-center group"
                  data-testid="about-contact-btn"
                >
                  Contact Us
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-slate-50" data-testid="contact-section">
        <div className="container mx-auto px-6 md:px-12 lg:px-24 py-20 md:py-32">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16 space-y-4">
              <p className="text-sm font-medium tracking-wider uppercase text-slate-500">Get In Touch</p>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900" style={{ fontFamily: 'Merriweather, serif' }}>
                Ready to Start Trading?
              </h2>
              <p className="text-lg leading-relaxed text-slate-600 max-w-2xl mx-auto" style={{ fontFamily: 'Manrope, sans-serif' }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Reach out to us through any of the channels below.
              </p>
            </div>

            {/* Contact Info Cards */}
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {/* Phone */}
              <div className="bg-white border border-slate-100 p-6 rounded-sm text-center hover:border-emerald-500/30 transition-colors" data-testid="contact-phone-card">
                <div className="w-12 h-12 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="text-emerald-600" size={24} />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2" style={{ fontFamily: 'Merriweather, serif' }}>
                  Phone
                </h3>
                <p className="text-slate-600" style={{ fontFamily: 'Manrope, sans-serif' }}>
                  xxxxx
                </p>
              </div>

              {/* Email */}
              <div className="bg-white border border-slate-100 p-6 rounded-sm text-center hover:border-emerald-500/30 transition-colors" data-testid="contact-email-card">
                <div className="w-12 h-12 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="text-emerald-600" size={24} />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2" style={{ fontFamily: 'Merriweather, serif' }}>
                  Email
                </h3>
                <p className="text-slate-600" style={{ fontFamily: 'Manrope, sans-serif' }}>
                  xxxxx
                </p>
              </div>

              {/* Location */}
              <div className="bg-white border border-slate-100 p-6 rounded-sm text-center hover:border-emerald-500/30 transition-colors" data-testid="contact-location-card">
                <div className="w-12 h-12 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="text-emerald-600" size={24} />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2" style={{ fontFamily: 'Merriweather, serif' }}>
                  Visit Us
                </h3>
                <p className="text-slate-600" style={{ fontFamily: 'Manrope, sans-serif' }}>
                  Financial District
                </p>
              </div>
            </div>

            {/* Social Links */}
            <div className="bg-white border border-slate-100 p-8 rounded-sm">
              <h3 className="text-2xl font-semibold text-slate-900 mb-6 text-center" style={{ fontFamily: 'Merriweather, serif' }}>
                Connect With Us
              </h3>
              <div className="flex justify-center items-center space-x-6">
                <a 
                  href="#instagram" 
                  className="w-14 h-14 bg-slate-900 hover:bg-emerald-500 rounded-sm flex items-center justify-center transition-colors group"
                  data-testid="social-instagram"
                  aria-label="Instagram"
                >
                  <Instagram className="text-white" size={24} />
                </a>
                <a 
                  href="#whatsapp" 
                  className="w-14 h-14 bg-slate-900 hover:bg-emerald-500 rounded-sm flex items-center justify-center transition-colors group"
                  data-testid="social-whatsapp"
                  aria-label="WhatsApp"
                >
                  <MessageCircle className="text-white" size={24} />
                </a>
                <a 
                  href="#gmail" 
                  className="w-14 h-14 bg-slate-900 hover:bg-emerald-500 rounded-sm flex items-center justify-center transition-colors group"
                  data-testid="social-gmail"
                  aria-label="Gmail"
                >
                  <Mail className="text-white" size={24} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white" data-testid="footer">
        <div className="container mx-auto px-6 md:px-12 lg:px-24 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
            <div className="flex items-center">
              <img 
                src="https://customer-assets.emergentagent.com/job_7d13ecb0-860d-4911-8000-ed8a9f2063b1/artifacts/05p0ejww_image.png" 
                alt="Stoxdeal Logo" 
                className="h-10 w-auto"
              />
            </div>
            <p className="text-slate-400 text-sm" style={{ fontFamily: 'Manrope, sans-serif' }}>
              © 2025 StoxDeal. All rights reserved.
            </p>
            <div className="flex space-x-4">
              <a href="#instagram" className="text-slate-400 hover:text-emerald-400 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#whatsapp" className="text-slate-400 hover:text-emerald-400 transition-colors">
                <MessageCircle size={20} />
              </a>
              <a href="#gmail" className="text-slate-400 hover:text-emerald-400 transition-colors">
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
