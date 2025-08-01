'use client';

import Image from "next/image";
import { useState, useEffect, useRef } from "react";

const photos = [
  "/together/IMG_5080.png",
  "/together/IMG_5091.png",
  "/together/IMG_5093.png",
  "/together/IMG_5096.png",
  "/together/IMG_5103.png",
  "/together/IMG_5212.png",
  "/together/IMG_5213.png",
  "/together/IMG_5356.jpg",
  "/together/IMG_5366.jpg",
  "/together/IMG_5375.jpg",
  "/together/IMG_5400.png",
  "/together/IMG_5411.png",
  "/together/IMG_5412.png",
  "/together/IMG_5416.png",
  "/together/IMG_5420.png",
  "/together/IMG_5421.png",
  "/together/IMG_5428.png",
  "/together/IMG_5430.png",
  "/together/IMG_5431.png",
];

const loveMessages = [
  "Every moment with you feels like a dream come true 💕",
  "You make every day feel special and magical 🌹",
  "Your smile lights up my entire world ✨",
  "Thank you for being the most amazing person I've ever met 💖",
  "You're not just someone I'm courting, you're my best friend, my soulmate, my everything 💝",
  "Every photo with you is a treasure I'll cherish forever 📸",
  "You're the missing piece that makes my life complete 🧩",
  "I'm so lucky to have you in my life 🍀",
  "You're beautiful inside and out, and I'm falling for you more each day 🌸",
  "Thank you for being you and making my heart smile 💕"
];

const specialMoments = [
  "First time we met 💫",
  "Our first date 🌹",
  "That time we laughed until we cried 😂",
  "Our adventures together 🗺️",
  "Every morning waking up next to you ☀️",
  "Our late night conversations 🌙",
  "Dancing in the rain 🌧️",
  "Cooking together 👨‍🍳",
  "Traveling the world 🌍",
  "Building our future together 🏠"
];

export default function Home() {
  const [currentMessage, setCurrentMessage] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [clickedHearts, setClickedHearts] = useState([]);
  const [showSpecialMessage, setShowSpecialMessage] = useState(false);
  const [currentPhoto, setCurrentPhoto] = useState(null);
  const [showPhotoModal, setShowPhotoModal] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState([]);
  const heroRef = useRef(null);
  const galleryRef = useRef(null);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentMessage((prev) => (prev + 1) % loveMessages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const createHeart = (x, y) => {
    const newHeart = {
      id: Date.now(),
      x,
      y,
      animation: Math.random() > 0.5 ? 'float' : 'heartbeat'
    };
    setClickedHearts(prev => [...prev, newHeart]);
    setTimeout(() => {
      setClickedHearts(prev => prev.filter(heart => heart.id !== newHeart.id));
    }, 3000);
  };

  const handleHeartClick = (e) => {
    e.stopPropagation();
    createHeart(e.clientX, e.clientY);
    setShowSpecialMessage(true);
    setTimeout(() => setShowSpecialMessage(false), 2000);
  };

  const handlePhotoClick = (photo, index) => {
    setCurrentPhoto({ src: photo, index });
    setShowPhotoModal(true);
  };

  const closePhotoModal = () => {
    setShowPhotoModal(false);
    setCurrentPhoto(null);
  };

  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const createParticle = (x, y) => {
    const particle = {
      id: Date.now() + Math.random(),
      x,
      y,
      vx: (Math.random() - 0.5) * 10,
      vy: (Math.random() - 0.5) * 10,
      life: 1
    };
    setParticles(prev => [...prev, particle]);
    setTimeout(() => {
      setParticles(prev => prev.filter(p => p.id !== particle.id));
    }, 2000);
  };

  const handleImageHover = (e) => {
    createParticle(e.clientX, e.clientY);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-red-50 to-purple-50 relative overflow-x-hidden">
      {/* Interactive Cursor Trail */}
      <div className="fixed pointer-events-none z-50">
        {particles.map(particle => (
          <div
            key={particle.id}
            className="absolute w-2 h-2 bg-pink-400 rounded-full animate-ping"
            style={{
              left: particle.x,
              top: particle.y,
              transform: `translate(${particle.vx * particle.life}px, ${particle.vy * particle.life}px)`,
              opacity: particle.life
            }}
          />
        ))}
      </div>

      {/* Clicked Hearts */}
      {clickedHearts.map(heart => (
        <div
          key={heart.id}
          className={`fixed pointer-events-none z-40 text-2xl ${heart.animation === 'float' ? 'animate-float' : 'animate-heartbeat'}`}
          style={{
            left: heart.x - 20,
            top: heart.y - 20,
            animation: heart.animation === 'float' ? 'float 3s ease-in-out' : 'heartbeat 2s ease-in-out'
          }}
        >
          💖
        </div>
      ))}

      {/* Special Message Popup */}
      {showSpecialMessage && (
        <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-2xl animate-bounce">
          <p className="text-xl font-bold text-pink-600">I Love You! 💕</p>
        </div>
      )}

      {/* Photo Modal */}
      {showPhotoModal && currentPhoto && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={closePhotoModal}
        >
          <div className="relative max-w-4xl max-h-full">
            <button
              onClick={closePhotoModal}
              className="absolute -top-12 right-0 text-white text-4xl hover:text-pink-400 transition-colors"
            >
              ✕
            </button>
            <Image
              src={currentPhoto.src}
              alt={`Memory ${currentPhoto.index + 1}`}
              width={800}
              height={600}
              className="rounded-2xl shadow-2xl"
            />
            <div className="absolute bottom-4 left-4 text-white bg-black/50 rounded-lg p-3">
              <p className="text-lg font-bold">Memory #{currentPhoto.index + 1}</p>
              <p className="text-sm opacity-90">{specialMoments[currentPhoto.index % specialMoments.length]}</p>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-sm border-b border-pink-200">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          <h3 className="text-xl font-bold gradient-text">My Love ❤️</h3>
          <div className="flex gap-4">
            <button
              onClick={() => scrollToSection(heroRef)}
              className="px-4 py-2 rounded-full bg-pink-500 text-white hover:bg-pink-600 transition-all transform hover:scale-105"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection(galleryRef)}
              className="px-4 py-2 rounded-full bg-red-500 text-white hover:bg-red-600 transition-all transform hover:scale-105"
            >
              Gallery
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-400/20 via-red-400/20 to-purple-400/20"></div>
        <div className="relative z-10 text-center px-4">
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h1 className="text-4xl md:text-7xl font-bold text-gray-800 mb-6 animate-float">
              Happy National
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-red-500 animate-pulse">
                Girlfriend Day
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto animate-float" style={{ animationDelay: '0.5s' }}>
              To the most incredible person I'm courting
            </p>
            <p className="text-lg md:text-xl text-pink-600 mb-8 font-semibold animate-float" style={{ animationDelay: '0.7s' }}>
              Brian Perez ❤️ Aiva Blue Rosete
            </p>
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="text-center">
                <div className="w-20 h-20 rounded-full border-4 border-white shadow-lg overflow-hidden transform hover:scale-110 transition-transform duration-300 cursor-pointer mx-auto mb-2">
                  <Image
                    src="/brianperez.png"
                    alt="Brian Perez"
                    width={80}
                    height={80}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-sm font-medium text-gray-700">Brian Perez</p>
              </div>
              <div
                className="text-6xl text-red-500 animate-pulse cursor-pointer transform hover:scale-125 transition-transform duration-300"
                onClick={handleHeartClick}
              >
                ❤️
              </div>
              <div className="text-center">
                <div className="w-20 h-20 rounded-full border-4 border-white shadow-lg overflow-hidden transform hover:scale-110 transition-transform duration-300 cursor-pointer mx-auto mb-2">
                  <Image
                    src="/aiva.jpg"
                    alt="Aiva Blue Rosete"
                    width={80}
                    height={80}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-sm font-medium text-gray-700">Aiva Blue Rosete</p>
              </div>
            </div>
            <div className="h-20 flex items-center justify-center">
              <p className="text-lg md:text-xl text-gray-700 italic transition-all duration-500 animate-float" style={{ animationDelay: '1s' }}>
                "{loveMessages[currentMessage]}"
              </p>
              <p className="text-sm text-gray-500 mt-4 animate-float" style={{ animationDelay: '1.2s' }}>
                - Brian to Aiva
              </p>
            </div>

            {/* Interactive Scroll Button */}
            <button
              onClick={() => scrollToSection(galleryRef)}
              className="mt-8 px-8 py-3 bg-gradient-to-r from-pink-500 to-red-500 text-white rounded-full font-bold text-lg transform hover:scale-110 transition-all duration-300 hover:shadow-2xl animate-bounce"
            >
              View Our Memories ↓
            </button>
          </div>
        </div>

        {/* Continuous Floating Hearts */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(50)].map((_, i) => {
            const particleSize = 8 + Math.random() * 12; // 8-20px
            const moveDuration = 20000 + Math.random() * 15000; // 20-35 seconds
            const animationDelay = Math.random() * 20000; // 0-20 seconds delay
            const startX = Math.random() * 100; // Random start X
            const startY = 100 + Math.random() * 20; // Start from bottom
            const endX = startX + (Math.random() - 0.5) * 40; // Slight horizontal drift
            const endY = -20 - Math.random() * 20; // End above viewport

            return (
              <div
                key={i}
                className="absolute cursor-pointer heart-particle"
                style={{
                  width: `${particleSize}px`,
                  height: `${particleSize}px`,
                  left: `${startX}vw`,
                  top: `${startY}vh`,
                  animation: `continuous-float ${moveDuration}ms linear ${animationDelay}ms infinite`,
                  '--end-x': `${endX}vw`,
                  '--end-y': `${endY}vh`,
                }}
                onClick={(e) => createHeart(e.clientX, e.clientY)}
              >
                <div className="heart-circle">
                  <span className="text-lg text-red-400/60 hover:text-red-500 transition-colors">💕</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Photo Gallery */}
      <section ref={galleryRef} className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-center text-gray-800 mb-12 animate-float">
            Our Beautiful Memories Together
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {photos.map((photo, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 cursor-pointer"
                onClick={() => handlePhotoClick(photo, index)}
                onMouseEnter={handleImageHover}
              >
                <Image
                  src={photo}
                  alt={`Memory ${index + 1}`}
                  width={400}
                  height={400}
                  className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 text-white">
                    <p className="text-sm font-medium">Memory #{index + 1}</p>
                    <p className="text-xs opacity-90">{specialMoments[index % specialMoments.length]}</p>
                  </div>
                  <div className="absolute top-4 right-4 text-white text-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    👁️
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Love Letter Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-pink-100 to-red-100">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-8 animate-float">
            My Love Letter to You
          </h2>
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-xl transform hover:scale-105 transition-transform duration-500">
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6">
              My dearest Aiva,
            </p>
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6">
              On this special National Girlfriend Day, I want to take a moment to tell you just how much you mean to me.
              Every day with you is a gift, every smile you share brightens my world, and every moment we spend together
              is a treasure I hold dear to my heart. I'm courting you with all my heart, hoping to be worthy of your love.
            </p>
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6">
              You're not just someone I'm courting - you're my best friend, my confidante, my soulmate, and my everything.
              Your presence has transformed my life in ways I never thought possible, and I'm grateful for every second
              we get to share together. I hope to be your boyfriend someday and make you the happiest person alive.
            </p>
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6">
              Thank you for being you - beautiful, kind, caring, and absolutely perfect in every way.
              I promise to court you with all my heart, to cherish every moment we have together,
              and to always be there for you, just as you've always been there for me. I will do everything
              just to make you smile and be happy.
            </p>
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
              I care for you more than words can express, more than the stars in the sky, more than anything in this world.
              I'm falling for you with every passing day, and I hope to be the one who makes you smile forever.
            </p>
            <p className="text-xl md:text-2xl font-bold text-red-500 mt-8 animate-heartbeat">
              Forever Yours, With All My Heart ❤️
            </p>
            <p className="text-lg text-gray-600 mt-4">
              - Brian Perez
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-gradient-to-r from-pink-500 to-red-500 text-white text-center">
        <p className="text-lg">
          Made with 💖 for Aiva Blue Rosete - the most amazing person I'm courting
        </p>
        <p className="text-sm opacity-90 mt-2">
          National Girlfriend Day 2024
        </p>
      </footer>
    </div>
  );
}
