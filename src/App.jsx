import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Navbar from '@/components/Navbar.jsx';
import Home from '@/pages/Home.jsx';
import Services from '@/pages/Services.jsx';
import About from '@/pages/About.jsx';
import Reviews from '@/pages/Reviews.jsx';
import Contact from '@/pages/Contact.jsx';
import Footer from '@/components/Footer.jsx';
import { Toaster } from '@/components/ui/toaster';
import BackToTopButton from '@/components/BackToTopButton';
import SparkleBackground from '@/components/SparkleBackground';

function App() {
  return (
    <Router>
      <div className="relative min-h-screen bg-[#0A0A1A]">
        <Helmet>
          <title>Moodzy Quizy - India’s Trusted Quiz & Reward Platform</title>
          <meta name="description" content="Play quizzes, earn rewards, and compete in contests with Moodzy Quizy. Join India's most trusted quiz and reward platform today!" />
        </Helmet>
        <SparkleBackground />
        <Navbar />
        <main className="relative z-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/about" element={<About />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
        <Toaster />
        <BackToTopButton />
      </div>
    </Router>
  );
}

export default App;