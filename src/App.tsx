/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ShoppingCart, Menu, X, Instagram, Facebook, Twitter, Mail, MapPin, Phone, ChevronRight, Star, Trash2, Plus, Edit, Save, Lock, LogOut, User, Package, CreditCard, LayoutDashboard, Camera, Eye, EyeOff, Quote, Ruler, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
  category: 'jersey' | 'flag';
  availableSizes?: string[];
  stock: number;
  isStockOut: boolean;
}

interface ManagementMember {
  id: number;
  name: string;
  role: string;
  image: string;
}

interface Player {
  id: number;
  name: string;
  position: string;
  number: string;
  image: string;
  details?: string;
}

interface Achievement {
  id: number;
  title: string;
  year: string;
}

interface Review {
  id: number;
  customerName: string;
  feedback: string;
  rating: number;
}

interface SizeInfo {
  size: string;
  chest: string;
  length: string;
}

interface CartItem {
  id: string;
  productId: number;
  name: string;
  price: number;
  image: string;
  size?: string;
  quantity: number;
  category: 'jersey' | 'flag';
}

interface Order {
  id: string;
  customer: {
    name: string;
    phone: string;
    address: string;
  };
  items: CartItem[];
  total: number;
  originalPrice: number;
  productName?: string;
  date: string;
  status: 'pending' | 'approved' | 'processing' | 'delivered' | 'cancelled';
  paymentMethod: 'Cash on Delivery' | 'bKash' | 'Nagad';
  transactionId?: string;
  couponCode?: string;
  couponStatus?: 'pending' | 'accepted' | 'rejected' | 'none';
}

interface UserProfileData {
  phone: string;
  fullName: string;
  address: string;
  bio?: string;
  profileImage?: string;
  email?: string;
  password?: string;
}

const ALL_SIZES = ['S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL'];

// --- Constants ---
const COLORS = {
  primary: '#000000', // Black
  accent: '#D4AF37',  // Metallic Gold
  accentLight: '#F9D71C', // Bright Gold
  white: '#FFFFFF',
  black: '#000000',
  gray: '#1F2937',
};

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Pragati 24 Home Jersey 25/26',
    price: 550,
    image: 'https://picsum.photos/seed/jersey-home/800/1000',
    description: 'The iconic deep blue and gold home kit, engineered for performance and passion.',
    category: 'jersey',
    stock: 50,
    isStockOut: false,
  },
  {
    id: 2,
    name: 'Pragati 24 Away Jersey 25/26',
    price: 550,
    image: 'https://picsum.photos/seed/jersey-away/800/1000',
    description: 'A sleek, modern white and gold away kit designed for the champions on the road.',
    category: 'jersey',
    stock: 30,
    isStockOut: false,
  },
  {
    id: 3,
    name: 'Official Club Flag (Large)',
    price: 250,
    image: 'https://picsum.photos/seed/football-flag/800/1000',
    description: 'Show your colors high! Durable, weather-resistant large club flag for stadium or home.',
    category: 'flag',
    stock: 100,
    isStockOut: false,
  },
  {
    id: 4,
    name: 'Pragati 24 Official Pant',
    price: 300,
    image: 'https://picsum.photos/seed/football-pant/800/1000',
    description: 'Official club training pants. Comfortable and durable for peak performance.',
    category: 'jersey',
    stock: 40,
    isStockOut: false,
  },
];

const MANAGEMENT_TEAM: ManagementMember[] = [
  { id: 1, name: 'Rahat Ahmed', role: 'President', image: 'https://picsum.photos/seed/m1/400/400' },
  { id: 2, name: 'Samiul Islam', role: 'General Manager', image: 'https://picsum.photos/seed/m2/400/400' },
  { id: 3, name: 'Tanvir Hasan', role: 'Head Coach', image: 'https://picsum.photos/seed/m3/400/400' },
  { id: 4, name: 'Arifur Rahman', role: 'Technical Director', image: 'https://picsum.photos/seed/m4/400/400' },
];

const PLAYERS: Player[] = [
  { id: 1, name: 'Karim Zaza', position: 'Forward', number: '10', image: 'https://picsum.photos/seed/p1/400/400', details: 'Top scorer of the season.' },
  { id: 2, name: 'Abid Hasan', position: 'Midfielder', number: '8', image: 'https://picsum.photos/seed/p2/400/400', details: 'The engine of the team.' },
  { id: 3, name: 'Sabbir Ahmed', position: 'Defender', number: '4', image: 'https://picsum.photos/seed/p3/400/400', details: 'Rock solid at the back.' },
  { id: 4, name: 'Mithun Ali', position: 'Goalkeeper', number: '1', image: 'https://picsum.photos/seed/p4/400/400', details: 'Safe hands.' },
];

const FORMER_PLAYERS: Player[] = [
  { id: 1, name: 'Zubair Hossain', position: 'Forward', number: '9', image: 'https://picsum.photos/seed/op1/400/400', details: 'Former captain and striker.' },
  { id: 2, name: 'Mahmudul Hasan', position: 'Midfielder', number: '7', image: 'https://picsum.photos/seed/op2/400/400', details: 'Known for his incredible vision and passing.' },
];

const ACHIEVEMENTS: Achievement[] = [
  { id: 1, title: 'Champions - Tangail Premier League', year: '2023' },
  { id: 2, title: 'Runners-up - District Cup', year: '2022' },
];

const REVIEWS: Review[] = [
  { id: 1, customerName: 'Ariful Islam', feedback: 'The jersey quality is outstanding. The gold details look even better in person!', rating: 5 },
  { id: 2, customerName: 'Siam Ahmed', feedback: 'Fast delivery and perfect fit. Highly recommended for any Pragati 24 fan.', rating: 5 },
  { id: 3, customerName: 'Tanvir Rahman', feedback: 'Great customer service. They helped me choose the right size.', rating: 4 },
];

const SIZE_CHART: SizeInfo[] = [
  { size: 'S', chest: '38', length: '26' },
  { size: 'M', chest: '40', length: '27' },
  { size: 'L', chest: '42', length: '28' },
  { size: 'XL', chest: '44', length: '29' },
  { size: 'XXL', chest: '46', length: '30' },
  { size: '3XL', chest: '48', length: '31' },
  { size: '4XL', chest: '50', length: '32' },
];

// --- Components ---

const Navbar = ({ onHomeClick, onMyOrdersClick, onManagementClick, onPlayersClick }: { onHomeClick: () => void; onMyOrdersClick: () => void; onManagementClick: () => void; onPlayersClick: () => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#', onClick: onHomeClick },
    { name: 'Shop', href: '#shop', onClick: onHomeClick },
    { name: 'Management', href: '#', onClick: onManagementClick },
    { name: 'Players', href: '#', onClick: onPlayersClick },
    { name: 'My Orders', href: '#', onClick: onMyOrdersClick },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/95 backdrop-blur-md border-b border-amber-500/20 py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <button onClick={onHomeClick} className="flex items-center gap-3 group">
              <img 
                src="https://picsum.photos/seed/pragati-logo/120/120" 
                alt="Pragati 24 Logo" 
                width="60"
                height="60"
                className="object-contain drop-shadow-[0_0_8px_rgba(212,175,55,0.5)] group-hover:scale-110 transition-transform"
                referrerPolicy="no-referrer"
              />
              <span className="text-2xl font-black tracking-tighter text-white">
                PRAGATI <span className="text-amber-500">24</span>
              </span>
            </button>
          </div>

            <div className="hidden md:flex items-center space-x-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={link.onClick}
                  className="font-bold text-xs uppercase tracking-widest text-white/70 hover:text-amber-500 transition-all"
                >
                  {link.name}
                </a>
              ))}
              <div className="flex items-center gap-4 pl-4 border-l border-white/10">
                {localStorage.getItem('pragati_user_phone') ? (
                  <button 
                    onClick={onMyOrdersClick}
                    className="p-2 text-white/70 hover:text-amber-500 transition-all hover:scale-110 flex items-center gap-2"
                  >
                    <User size={22} />
                  </button>
                ) : (
                  <button 
                    onClick={onMyOrdersClick}
                    className="px-4 py-2 bg-amber-500 text-black text-xs font-black rounded-lg hover:bg-amber-600 transition-all uppercase tracking-widest"
                  >
                    Login
                  </button>
                )}
              </div>
            </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-4">
            <button onClick={() => setIsOpen(!isOpen)} className={scrolled ? 'text-white' : 'text-white'}>
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-white absolute top-full left-0 w-full shadow-xl py-6 px-4"
          >
            <div className="flex flex-col space-y-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => {
                    link.onClick();
                    setIsOpen(false);
                  }}
                  className="text-2xl font-black text-black hover:text-amber-600 uppercase tracking-tighter transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-6 border-t border-gray-100">
                {localStorage.getItem('pragati_user_phone') ? (
                  <button 
                    onClick={() => {
                      onMyOrdersClick();
                      setIsOpen(false);
                    }}
                    className="flex items-center gap-3 text-lg font-bold text-gray-800"
                  >
                    <User size={24} className="text-amber-500" />
                    My Profile
                  </button>
                ) : (
                  <button 
                    onClick={() => {
                      onMyOrdersClick();
                      setIsOpen(false);
                    }}
                    className="w-full flex items-center justify-center gap-3 py-4 bg-amber-500 text-black rounded-2xl font-black uppercase tracking-widest"
                  >
                    <User size={24} />
                    Login / Sign Up
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = ({ products, onProductClick }: { products: Product[]; onProductClick: (p: Product) => void }) => {
  const [activeProductIndex, setActiveProductIndex] = useState(0);

  useEffect(() => {
    if (products.length === 0) return;
    const timer = setInterval(() => {
      setActiveProductIndex((prev) => (prev + 1) % products.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [products.length]);

  if (products.length === 0) return null;

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://ais-pre-tytzs4qkvf4zun4o4hqagh-181995438927.asia-east1.run.app/api/images/1740598624108-0.png"
          alt="Pragati 24 Aerial View"
          className="w-full h-full object-cover opacity-50 scale-105 animate-pulse-slow"
          referrerPolicy="no-referrer"
        />
        {/* Field Line Overlay */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-amber-500/30"></div>
          <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-px bg-amber-500/30"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border-2 border-amber-500/30 rounded-full"></div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 w-full h-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 text-center lg:text-left"
          >
            <span className="inline-block py-1 px-3 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-500 text-sm font-bold uppercase tracking-widest mb-6">
              New Season Arrival
            </span>
            <h1 className="text-5xl md:text-7xl xl:text-8xl font-black text-white mb-6 leading-tight tracking-tighter">
              WEAR THE PASSION <br />
              <span className="text-amber-500">OF PRAGATI 24</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/80 mb-10 max-w-2xl mx-auto lg:mx-0 font-light">
              Grab your official Pragati 24 kit for SAFC
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#shop"
                className="px-10 py-4 bg-amber-500 hover:bg-amber-600 text-blue-950 font-black rounded-full transition-all transform hover:scale-105 flex items-center group"
              >
                SHOP NOW
                <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </motion.div>

          {/* Automatic Product Showcase */}
          <div className="lg:w-1/3 w-full max-w-sm">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProductIndex}
                initial={{ opacity: 0, scale: 0.8, rotateY: -30 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                exit={{ opacity: 0, scale: 0.8, rotateY: 30 }}
                transition={{ duration: 0.5 }}
                onClick={() => onProductClick(products[activeProductIndex])}
                className="bg-zinc-900/80 backdrop-blur-md border border-amber-500/20 rounded-[2.5rem] p-6 cursor-pointer group shadow-2xl"
              >
                <div className="relative aspect-square rounded-2xl overflow-hidden mb-6 bg-black">
                  <img 
                    src={products[activeProductIndex].image} 
                    alt={products[activeProductIndex].name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 flex flex-col gap-2 items-end">
                    <div className="bg-amber-500 text-black font-black px-3 py-1 rounded-full text-sm">
                      ৳{products[activeProductIndex].price}
                    </div>
                    {(products[activeProductIndex].isStockOut || products[activeProductIndex].stock <= 0) && (
                      <div className="bg-red-600 text-white font-black px-3 py-1 rounded-full text-[10px] uppercase tracking-tighter">
                        Stock Out
                      </div>
                    )}
                  </div>
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-bold text-white mb-1 group-hover:text-amber-500 transition-colors">{products[activeProductIndex].name}</h3>
                  <p className="text-amber-500/60 text-xs font-bold uppercase tracking-widest">Featured Product</p>
                </div>
              </motion.div>
            </AnimatePresence>
            <div className="flex justify-center gap-2 mt-6">
              {products.map((_, i) => (
                <div 
                  key={i} 
                  className={`h-1.5 rounded-full transition-all duration-300 ${i === activeProductIndex ? 'w-8 bg-amber-500' : 'w-2 bg-zinc-700'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 hidden md:block"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-white rounded-full"></div>
        </div>
      </motion.div>
    </section>
  );
};

const ProductCard = ({ product, onClick }: { product: Product; onClick: () => void; key?: React.Key }) => {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      onClick={onClick}
      className="bg-zinc-900 border border-amber-500/10 rounded-3xl overflow-hidden shadow-sm hover:shadow-[0_0_30px_rgba(212,175,55,0.15)] transition-all duration-500 group cursor-pointer"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-zinc-800">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 right-4 flex flex-col gap-2 items-end">
          <div className="bg-amber-500 px-3 py-1 rounded-full text-black font-bold shadow-sm">
            ৳{product.price}
          </div>
          {(product.isStockOut || product.stock <= 0) && (
            <div className="bg-red-600 text-white font-black px-3 py-1 rounded-full text-[10px] uppercase tracking-tighter">
              Stock Out
            </div>
          )}
        </div>
      </div>
      <div className="p-6">
        <div className="flex items-center mb-2">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={14} className="text-amber-500 fill-amber-500" />
          ))}
        </div>
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-amber-500 transition-colors">{product.name}</h3>
        <p className="text-gray-400 text-sm mb-6 line-clamp-2">{product.description}</p>
        
        <div className="flex items-center text-amber-500 font-bold text-sm">
          VIEW DETAILS <ChevronRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </motion.div>
  );
};

const FeaturedPhoto = () => {
  return (
    <section className="py-20 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-[3rem] overflow-hidden group border border-white/5"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity duration-700" />
          <img 
            src="https://ais-pre-tytzs4qkvf4zun4o4hqagh-181995438927.asia-east1.run.app/api/images/1740598624108-0.png" 
            alt="Pragati 24 Aerial View" 
            className="w-full h-[600px] object-cover transform group-hover:scale-110 transition-transform duration-[2s]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute bottom-12 left-12 z-20 max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <span className="text-amber-500 font-black text-sm uppercase tracking-[0.3em] mb-4 block">Club Spirit</span>
              <h2 className="text-5xl md:text-7xl font-black text-white mb-6 leading-none tracking-tighter">BEYOND THE <br/><span className="text-amber-500">90 MINUTES</span></h2>
              <p className="text-gray-300 text-lg md:text-xl font-medium leading-relaxed max-w-lg">
                More than just a game. It's the sweat, the passion, and the community that drives PRAGATI 24 forward.
              </p>
            </motion.div>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute top-12 right-12 z-20 hidden md:block">
            <div className="w-24 h-24 border-t-2 border-r-2 border-amber-500/30 rounded-tr-3xl" />
          </div>
          <div className="absolute bottom-12 right-12 z-20 hidden md:block">
            <div className="w-24 h-24 border-b-2 border-l-2 border-amber-500/30 rounded-bl-3xl" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Shop = ({ products, onProductClick }: { products: Product[]; onProductClick: (p: Product) => void }) => {
  return (
    <section id="shop" className="relative py-24 bg-black overflow-hidden">
      {/* Subtle Field Pattern Background */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none">
        <div className="absolute inset-0" style={{ 
          backgroundImage: `repeating-linear-gradient(90deg, transparent, transparent 100px, #D4AF37 100px, #D4AF37 101px), repeating-linear-gradient(0deg, transparent, transparent 100px, #D4AF37 100px, #D4AF37 101px)` 
        }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight uppercase">OFFICIAL MERCHANDISE</h2>
          <div className="w-20 h-1.5 bg-amber-500 mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-6 max-w-xl mx-auto text-lg">
            High-performance fabrics meets iconic gold design. Represent the champions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onClick={() => onProductClick(product)} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ManagementTeamView = ({ members, onBack }: { members: ManagementMember[]; onBack: () => void }) => {
  return (
    <div className="min-h-screen bg-black pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4">
        <button onClick={onBack} className="flex items-center text-amber-500 font-bold mb-12 hover:translate-x-[-4px] transition-transform">
          <ChevronRight className="rotate-180 mr-2" /> BACK TO HOME
        </button>

        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight uppercase">MANAGEMENT TEAM</h2>
          <div className="w-20 h-1.5 bg-amber-500 mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-6 max-w-xl mx-auto text-lg">
            The visionaries behind Pragati 24 Football Club. Leading with passion and excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {members.map((member, i) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-zinc-900 border border-amber-500/10 rounded-[2.5rem] overflow-hidden group"
            >
              <div className="aspect-square overflow-hidden">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8 text-center">
                <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
                <p className="text-amber-500 font-bold text-xs uppercase tracking-widest">{member.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

const PlayersView = ({ players, formerPlayers, onBack }: { players: Player[]; formerPlayers: Player[]; onBack: () => void }) => {
  return (
    <div className="min-h-screen bg-black pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4">
        <button onClick={onBack} className="flex items-center text-amber-500 font-bold mb-12 hover:translate-x-[-4px] transition-transform">
          <ChevronRight className="rotate-180 mr-2" /> BACK TO HOME
        </button>

        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight uppercase">PRAGATI PLAYERS</h2>
          <div className="w-20 h-1.5 bg-amber-500 mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-6 max-w-xl mx-auto text-lg">
            The warriors on the pitch. Meet the squad of Pragati 24.
          </p>
        </div>

        <div className="mb-20">
          <h3 className="text-2xl font-black text-white mb-8 uppercase tracking-widest border-l-4 border-amber-500 pl-6">Current Squad</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {players.map((player, i) => (
              <motion.div
                key={player.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-zinc-900 border border-amber-500/10 rounded-[2.5rem] overflow-hidden group"
              >
                <div className="aspect-[3/4] overflow-hidden relative">
                  <img 
                    src={player.image} 
                    alt={player.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 w-12 h-12 bg-amber-500 text-black flex items-center justify-center font-black text-2xl rounded-xl shadow-lg">
                    {player.number}
                  </div>
                </div>
                <div className="p-8 text-center">
                  <h3 className="text-xl font-bold text-white mb-1">{player.name}</h3>
                  <p className="text-amber-500 font-bold text-xs uppercase tracking-widest mb-3">{player.position}</p>
                  {player.details && <p className="text-gray-500 text-sm leading-relaxed">{player.details}</p>}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {formerPlayers.length > 0 && (
          <div>
            <h3 className="text-2xl font-black text-white mb-8 uppercase tracking-widest border-l-4 border-amber-500 pl-6">Former Players</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {formerPlayers.map((player, i) => (
                <motion.div
                  key={player.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-zinc-900 border border-white/5 rounded-[2.5rem] overflow-hidden group opacity-80 hover:opacity-100 transition-opacity"
                >
                  <div className="aspect-[3/4] overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-700">
                    <img 
                      src={player.image} 
                      alt={player.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 w-10 h-10 bg-zinc-800 text-white flex items-center justify-center font-black text-xl rounded-xl shadow-lg border border-white/10">
                      {player.number}
                    </div>
                  </div>
                  <div className="p-8 text-center">
                    <h3 className="text-xl font-bold text-white mb-1">{player.name}</h3>
                    <p className="text-gray-500 font-bold text-xs uppercase tracking-widest mb-3">{player.position}</p>
                    {player.details && <p className="text-gray-600 text-sm leading-relaxed italic">"{player.details}"</p>}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const AuthView = ({ onLoginSuccess, onBack }: { onLoginSuccess: (phone: string) => void; onBack: () => void }) => {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    address: ''
  });
  const [error, setError] = useState('');

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    let users: UserProfileData[] = [];
    try {
      users = JSON.parse(localStorage.getItem('pragati_users') || '[]');
    } catch (e) {
      users = [];
    }

    if (mode === 'signup') {
      if (users.find(u => u.phone === formData.phone)) {
        setError('Phone number already registered');
        return;
      }
      const newUser: UserProfileData = {
        phone: formData.phone,
        fullName: formData.fullName,
        email: formData.email,
        password: formData.password,
        address: formData.address,
        bio: '',
        profileImage: ''
      };
      users.push(newUser);
      localStorage.setItem('pragati_users', JSON.stringify(users));
      localStorage.setItem(`profile_${formData.phone}`, JSON.stringify(newUser));
      localStorage.setItem('pragati_user_phone', formData.phone);
      onLoginSuccess(formData.phone);
    } else {
      const user = users.find(u => u.phone === formData.phone && u.password === formData.password);
      if (user) {
        localStorage.setItem('pragati_user_phone', user.phone);
        onLoginSuccess(user.phone);
      } else {
        setError('Invalid phone number or password');
      }
    }
  };

  return (
    <div className="min-h-screen bg-black pt-32 pb-20 px-4 flex items-center justify-center">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-zinc-900 border border-white/10 rounded-[2.5rem] p-8 md:p-12 w-full max-w-md"
      >
        <div className="text-center mb-10">
          <h1 className="text-3xl font-black text-white mb-2 tracking-tight uppercase">
            {mode === 'login' ? 'Welcome Back' : 'Create Account'}
          </h1>
          <p className="text-gray-500">
            {mode === 'login' ? 'Login to manage your orders' : 'Join Pragati 24 community'}
          </p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-4 rounded-2xl mb-6 text-sm font-bold text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleAuth} className="space-y-4">
          {mode === 'signup' && (
            <>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 ml-1">Full Name</label>
                <input 
                  type="text" 
                  placeholder="Your Name"
                  className="w-full bg-black border border-white/10 rounded-2xl p-4 text-white focus:border-amber-500 outline-none transition-all"
                  value={formData.fullName}
                  onChange={e => setFormData({...formData, fullName: e.target.value})}
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 ml-1">Email (Optional)</label>
                <input 
                  type="email" 
                  placeholder="email@example.com"
                  className="w-full bg-black border border-white/10 rounded-2xl p-4 text-white focus:border-amber-500 outline-none transition-all"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </>
          )}

          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 ml-1">Phone Number</label>
            <input 
              type="tel" 
              placeholder="017XXXXXXXX"
              className="w-full bg-black border border-white/10 rounded-2xl p-4 text-white focus:border-amber-500 outline-none transition-all"
              value={formData.phone}
              onChange={e => setFormData({...formData, phone: e.target.value.replace(/\D/g, '')})}
              maxLength={11}
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 ml-1">Password</label>
            <div className="relative">
              <input 
                type={showPassword ? "text" : "password"} 
                placeholder="••••••••"
                className="w-full bg-black border border-white/10 rounded-2xl p-4 text-white focus:border-amber-500 outline-none transition-all pr-12"
                value={formData.password}
                onChange={e => setFormData({...formData, password: e.target.value})}
                required
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {mode === 'signup' && (
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 ml-1">Delivery Address</label>
              <textarea 
                placeholder="Enter your full address"
                className="w-full bg-black border border-white/10 rounded-2xl p-4 text-white focus:border-amber-500 outline-none transition-all h-24 resize-none"
                value={formData.address}
                onChange={e => setFormData({...formData, address: e.target.value})}
                required
              />
            </div>
          )}

          <button 
            type="submit"
            className="w-full py-5 bg-amber-500 hover:bg-amber-600 text-black font-black rounded-2xl transition-all text-lg shadow-xl shadow-amber-500/10 mt-4"
          >
            {mode === 'login' ? 'LOGIN' : 'CREATE ACCOUNT'}
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-gray-500 text-sm">
            {mode === 'login' ? "Don't have an account?" : "Already have an account?"}
            <button 
              onClick={() => {
                setMode(mode === 'login' ? 'signup' : 'login');
                setError('');
              }}
              className="ml-2 text-amber-500 font-bold hover:underline"
            >
              {mode === 'login' ? 'Sign Up' : 'Login'}
            </button>
          </p>
          <button 
            onClick={onBack}
            className="mt-6 text-gray-600 text-xs font-bold uppercase tracking-widest hover:text-white transition-colors"
          >
            Back to Home
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const UserProfile = ({ orders, onLogout }: { orders: Order[]; onLogout: () => void }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'settings'>('overview');
  const [isEditing, setIsEditing] = useState(false);
  
  const userPhone = localStorage.getItem('pragati_user_phone');
  const userOrders = orders.filter(o => o.customer?.phone === userPhone).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  
  // Load profile data from localStorage or derive from orders
  const [profileData, setProfileData] = useState<UserProfileData>(() => {
    try {
      const saved = localStorage.getItem(`profile_${userPhone}`);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Error parsing profile data', e);
    }
    
    const latestOrder = userOrders[0];
    return {
      phone: userPhone || '',
      fullName: latestOrder?.customer?.name || 'Valued Customer',
      address: latestOrder?.customer?.address || 'No address saved',
      bio: '',
      profileImage: ''
    };
  });

  // Update profile data if userPhone changes (e.g. after login)
  useEffect(() => {
    try {
      const saved = localStorage.getItem(`profile_${userPhone}`);
      if (saved) {
        setProfileData(JSON.parse(saved));
      } else {
        const latestOrder = userOrders[0];
        setProfileData({
          phone: userPhone || '',
          fullName: latestOrder?.customer?.name || 'Valued Customer',
          address: latestOrder?.customer?.address || 'No address saved',
          bio: '',
          profileImage: ''
        });
      }
    } catch (e) {
      console.error('Error updating profile data', e);
    }
  }, [userPhone, userOrders.length]);

  const handleLogout = () => {
    localStorage.removeItem('pragati_user_phone');
    onLogout();
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem(`profile_${userPhone}`, JSON.stringify(profileData));
    setIsEditing(false);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileData(prev => ({ ...prev, profileImage: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'pending': return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
      case 'approved': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      case 'processing': return 'bg-purple-500/10 text-purple-500 border-purple-500/20';
      case 'delivered': return 'bg-green-500/10 text-green-500 border-green-500/20';
      case 'cancelled': return 'bg-red-500/10 text-red-500 border-red-500/20';
      default: return 'bg-gray-500/10 text-gray-500 border-gray-500/20';
    }
  };

  return (
    <div className="min-h-screen bg-black pt-32 pb-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar */}
          <div className="md:w-1/4 space-y-4">
            <div className="bg-zinc-900 border border-white/10 rounded-3xl p-6 text-center relative group">
              <div className="w-24 h-24 bg-amber-500 text-black rounded-full flex items-center justify-center mx-auto mb-4 font-black text-4xl overflow-hidden border-4 border-black shadow-xl">
                {profileData.profileImage ? (
                  <img src={profileData.profileImage} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  profileData.fullName.charAt(0)
                )}
              </div>
              <h2 className="text-xl font-bold text-white mb-1">{profileData.fullName}</h2>
              <p className="text-gray-500 text-sm">{userPhone}</p>
              {profileData.bio && <p className="text-gray-400 text-xs mt-3 italic">"{profileData.bio}"</p>}
            </div>

            <nav className="bg-zinc-900 border border-white/10 rounded-3xl p-2">
              {[
                { id: 'overview', name: 'Overview', icon: LayoutDashboard },
                { id: 'orders', name: 'My Orders', icon: Package },
                { id: 'settings', name: 'Profile Settings', icon: CreditCard },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-sm font-bold transition-all ${
                    activeTab === tab.id 
                      ? 'bg-amber-500 text-black' 
                      : 'text-white/60 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <tab.icon size={20} />
                  {tab.name}
                </button>
              ))}
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-sm font-bold text-red-500 hover:bg-red-500/10 transition-all mt-2"
              >
                <LogOut size={20} />
                Logout
              </button>
            </nav>
          </div>

          {/* Main Content */}
          <div className="md:w-3/4">
            <AnimatePresence mode="wait">
              {activeTab === 'overview' && (
                <motion.div 
                  key="overview"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-zinc-900 border border-white/10 rounded-3xl p-8">
                      <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-2">Total Orders</p>
                      <p className="text-4xl font-black text-white">{userOrders.length}</p>
                    </div>
                    <div className="bg-zinc-900 border border-white/10 rounded-3xl p-8">
                      <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-2">Total Spent</p>
                      <p className="text-4xl font-black text-amber-500">৳{userOrders.reduce((sum, o) => sum + o.total, 0)}</p>
                    </div>
                    <div className="bg-zinc-900 border border-white/10 rounded-3xl p-8">
                      <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-2">Active Orders</p>
                      <p className="text-4xl font-black text-blue-500">{userOrders.filter(o => o.status !== 'delivered' && o.status !== 'cancelled').length}</p>
                    </div>
                  </div>

                  <div className="bg-zinc-900 border border-white/10 rounded-3xl p-8">
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="text-xl font-bold text-white">Recent Activity</h3>
                      <button onClick={() => setActiveTab('orders')} className="text-amber-500 text-xs font-bold uppercase tracking-widest hover:underline">View All</button>
                    </div>
                    {userOrders.length > 0 ? (
                      <div className="space-y-4">
                        {userOrders.slice(0, 3).map(order => (
                          <div key={order.id} className="flex items-center justify-between p-4 bg-black/40 rounded-2xl border border-white/5">
                            <div className="flex items-center gap-4">
                              <div className="w-12 h-12 bg-amber-500/10 text-amber-500 rounded-xl flex items-center justify-center">
                                <Package size={24} />
                              </div>
                              <div>
                                {order.items && order.items.length > 0 ? (
                                  <div className="space-y-1">
                                    {order.items.map((item, idx) => (
                                      <p key={idx} className="text-white font-bold text-sm leading-tight">
                                        {item.quantity}x {item.name} {item.size && `(${item.size})`}
                                      </p>
                                    ))}
                                  </div>
                                ) : (
                                  <p className="text-white font-bold">{order.productName}</p>
                                )}
                                <p className="text-gray-500 text-[10px] uppercase font-bold tracking-widest mt-1">Order #{order.id} • {new Date(order.date).toLocaleDateString()}</p>
                              </div>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter border ${getStatusColor(order.status)}`}>
                              {order.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-500 text-center py-10">No recent activity found.</p>
                    )}
                  </div>
                </motion.div>
              )}

              {activeTab === 'orders' && (
                <motion.div 
                  key="orders"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h2 className="text-3xl font-black text-white mb-8">Order History</h2>
                  {userOrders.length > 0 ? (
                    <div className="space-y-4">
                      {userOrders.map(order => (
                        <div key={order.id} className="bg-zinc-900 border border-white/5 rounded-3xl p-6 md:p-8">
                          <div className="flex flex-col md:flex-row justify-between gap-6">
                            <div className="flex gap-6">
                              <div className="w-20 h-20 bg-black rounded-2xl overflow-hidden shrink-0 border border-white/5">
                                <div className="w-full h-full flex items-center justify-center text-amber-500 font-black text-xl">
                                  {order.items && order.items.length > 0 ? order.items[0].name.charAt(0) : (order.productName ? order.productName.charAt(0) : 'O')}
                                </div>
                              </div>
                              <div>
                                <div className="flex items-center gap-3 mb-1">
                                  <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Order #{order.id}</span>
                                  <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter border ${getStatusColor(order.status)}`}>
                                    {order.status}
                                  </span>
                                </div>
                                {order.items && order.items.length > 0 ? (
                                  <div className="space-y-1 mb-2">
                                    {order.items.map((item, idx) => (
                                      <h3 key={idx} className="text-lg font-bold text-white leading-tight">
                                        {item.quantity}x {item.name} {item.size && `(${item.size})`}
                                      </h3>
                                    ))}
                                  </div>
                                ) : (
                                  <h3 className="text-xl font-bold text-white mb-1">{order.productName}</h3>
                                )}
                                <p className="text-gray-500 text-sm">
                                  Date: {new Date(order.date).toLocaleDateString()}
                                </p>
                                <p className="text-gray-600 text-xs mt-2">Payment: {order.paymentMethod}</p>
                                {order.transactionId && (
                                  <p className="text-amber-500/60 text-[10px] font-mono mt-1 uppercase tracking-widest">TRX: {order.transactionId}</p>
                                )}
                                {order.couponCode && (
                                  <div className="mt-2">
                                    <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded border ${
                                      order.couponStatus === 'accepted' ? 'bg-green-500/10 text-green-500 border-green-500/20' :
                                      order.couponStatus === 'rejected' ? 'bg-red-500/10 text-red-500 border-red-500/20' :
                                      'bg-amber-500/10 text-amber-500 border-amber-500/20'
                                    }`}>
                                      Coupon: {order.couponCode} ({order.couponStatus})
                                    </span>
                                  </div>
                                )}
                              </div>
                            </div>
                            <div className="text-right flex flex-col justify-center">
                              <p className="text-2xl font-black text-amber-500">৳{order.total}</p>
                              <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">Total Amount</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-20 bg-zinc-900/50 rounded-[2.5rem] border border-dashed border-white/10">
                      <ShoppingCart size={48} className="mx-auto text-gray-700 mb-4" />
                      <h3 className="text-xl font-bold text-white mb-2">No Orders Found</h3>
                      <p className="text-gray-500">You haven't placed any orders yet.</p>
                    </div>
                  )}
                </motion.div>
              )}

              {activeTab === 'settings' && (
                <motion.div 
                  key="settings"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="flex justify-between items-center mb-8">
                    <h2 className="text-3xl font-black text-white">Profile Settings</h2>
                    {!isEditing && (
                      <button 
                        onClick={() => setIsEditing(true)}
                        className="flex items-center gap-2 px-6 py-3 bg-amber-500 text-black font-bold rounded-xl hover:bg-amber-600 transition-all"
                      >
                        <Edit size={18} />
                        Edit Profile
                      </button>
                    )}
                  </div>

                  <div className="bg-zinc-900 border border-white/10 rounded-3xl p-8">
                    {isEditing ? (
                      <form onSubmit={handleSaveProfile} className="space-y-6">
                        <div className="flex flex-col items-center mb-8">
                          <div className="relative group cursor-pointer">
                            <div className="w-32 h-32 bg-amber-500 text-black rounded-full flex items-center justify-center font-black text-5xl overflow-hidden border-4 border-black shadow-2xl">
                              {profileData.profileImage ? (
                                <img src={profileData.profileImage} alt="Profile" className="w-full h-full object-cover" />
                              ) : (
                                profileData.fullName.charAt(0)
                              )}
                            </div>
                            <label className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity rounded-full cursor-pointer">
                              <Camera className="text-white" size={32} />
                              <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                            </label>
                          </div>
                          <p className="text-gray-500 text-xs mt-4 font-bold uppercase tracking-widest">Click to change photo</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Full Name</label>
                            <input 
                              type="text"
                              className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none"
                              value={profileData.fullName}
                              onChange={e => setProfileData(prev => ({ ...prev, fullName: e.target.value }))}
                              required
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Phone Number</label>
                            <input 
                              type="text"
                              className="w-full bg-black/50 border border-white/5 rounded-xl p-4 text-gray-500 outline-none cursor-not-allowed"
                              value={profileData.phone}
                              disabled
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Bio / About You</label>
                          <textarea 
                            className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none h-24 resize-none"
                            placeholder="Tell us something about yourself..."
                            value={profileData.bio}
                            onChange={e => setProfileData(prev => ({ ...prev, bio: e.target.value }))}
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Default Shipping Address</label>
                          <textarea 
                            className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none h-32 resize-none"
                            value={profileData.address}
                            onChange={e => setProfileData(prev => ({ ...prev, address: e.target.value }))}
                            required
                          />
                        </div>

                        <div className="flex gap-4 pt-4">
                          <button 
                            type="submit"
                            className="flex-1 py-4 bg-amber-500 hover:bg-amber-600 text-black font-black rounded-xl transition-all"
                          >
                            SAVE CHANGES
                          </button>
                          <button 
                            type="button"
                            onClick={() => setIsEditing(false)}
                            className="flex-1 py-4 bg-zinc-800 hover:bg-zinc-700 text-white font-black rounded-xl transition-all"
                          >
                            CANCEL
                          </button>
                        </div>
                      </form>
                    ) : (
                      <div className="space-y-8">
                        <div>
                          <h4 className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-4">Personal Information</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div>
                              <p className="text-gray-600 text-xs mb-1">Full Name</p>
                              <p className="text-white font-bold text-lg">{profileData.fullName}</p>
                            </div>
                            <div>
                              <p className="text-gray-600 text-xs mb-1">Phone Number</p>
                              <p className="text-white font-bold text-lg">{profileData.phone}</p>
                            </div>
                          </div>
                          {profileData.bio && (
                            <div className="mt-6">
                              <p className="text-gray-600 text-xs mb-1">Bio</p>
                              <p className="text-white/80 leading-relaxed">{profileData.bio}</p>
                            </div>
                          )}
                        </div>
                        <div className="pt-8 border-t border-white/5">
                          <h4 className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-4">Default Shipping Address</h4>
                          <div className="bg-black/40 p-6 rounded-2xl border border-white/5">
                            <p className="text-white/70 leading-relaxed">{profileData.address}</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};


const CheckoutView = ({ cart, onBack }: { cart: CartItem[]; onBack: () => void }) => {
  const [step, setStep] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showSizeChart, setShowSizeChart] = useState(false);
  const [lastOrderId, setLastOrderId] = useState('');
  const [couponInput, setCouponInput] = useState('');
  const [discount, setDiscount] = useState(0);
  const [isCouponApplied, setIsCouponApplied] = useState(false);
  const [deliveryCharge, setDeliveryCharge] = useState(150);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    location: 'Outside Tangail',
    paymentMethod: 'Cash on Delivery',
    transactionId: ''
  });

  const originalTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountedTotal = originalTotal - discount;
  const finalTotal = discountedTotal + deliveryCharge;

  const applyCoupon = () => {
    if (isCouponApplied) return;
    
    if (couponInput === 'aritro17') {
      const discountAmount = originalTotal * 0.05;
      setDiscount(discountAmount);
      setIsCouponApplied(true);
      alert('Coupon Applied! 5% Discount added.');
    } else {
      alert('Invalid Coupon Code!');
      setDiscount(0);
    }
  };

  const placeOrder = () => {
    const { name, phone, address, paymentMethod, transactionId, location } = formData;

    // Validation
    if (!name || !phone || !address) {
      alert('Please fill all details');
      setStep(1);
      return;
    }

    if (paymentMethod !== 'Cash on Delivery' && !transactionId) {
      alert('Please enter Transaction ID');
      return;
    }

    const orderId = Date.now().toString();
    const orderObject = {
      orderID: orderId,
      customerDetails: { name, phone, address, location },
      productName: cart.length > 0 ? cart[0].name : 'Multiple Items',
      totalPrice: finalTotal,
      status: 'pending',
      paymentMethod: paymentMethod,
      transactionId: transactionId,
      couponCode: isCouponApplied ? 'aritro17' : 'none',
      discountAmount: discount,
      deliveryCharge: deliveryCharge,
      // Compatibility fields
      id: orderId,
      customer: { name, phone, address },
      total: finalTotal,
      date: new Date().toISOString()
    };

    // Save to localStorage
    try {
      const savedOrders = localStorage.getItem('orders');
      const existingOrders = savedOrders ? JSON.parse(savedOrders) : [];
      const updatedOrders = [orderObject, ...existingOrders];
      localStorage.setItem('orders', JSON.stringify(updatedOrders));
      localStorage.setItem('pragati_orders', JSON.stringify(updatedOrders));
    } catch (e) {
      localStorage.setItem('orders', JSON.stringify([orderObject]));
      localStorage.setItem('pragati_orders', JSON.stringify([orderObject]));
    }

    setLastOrderId(orderId);
    setShowSuccess(true);
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 pt-24">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-zinc-900 border border-white/10 w-full max-w-md rounded-[2.5rem] p-10 shadow-2xl text-center"
        >
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-500/20">
            <CheckCircle size={40} className="text-black" />
          </div>
          <h2 className="text-3xl font-black text-white mb-2 uppercase tracking-tight">Thank You!</h2>
          <p className="text-gray-400 mb-6">Your order has been placed successfully.</p>
          
          <div className="bg-black/40 rounded-2xl p-6 mb-8 border border-white/5">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Order ID</p>
            <p className="text-amber-500 font-mono text-xl font-bold">#{lastOrderId}</p>
          </div>

          <button 
            onClick={() => window.location.reload()}
            className="w-full py-5 bg-amber-500 hover:bg-amber-600 text-black font-black rounded-2xl transition-all uppercase tracking-widest text-sm shadow-xl shadow-amber-500/10"
          >
            Continue Shopping
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 pt-24">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-zinc-900 border border-white/10 w-full max-w-md rounded-[2.5rem] p-8 shadow-2xl overflow-hidden relative"
      >
        {/* Progress Bar */}
        <div className="flex gap-2 mb-8">
          <div className={`h-1 flex-1 rounded-full transition-colors ${step >= 1 ? 'bg-amber-500' : 'bg-white/10'}`}></div>
          <div className={`h-1 flex-1 rounded-full transition-colors ${step >= 2 ? 'bg-amber-500' : 'bg-white/10'}`}></div>
        </div>

        <h2 className="text-3xl font-black text-white mb-2 uppercase tracking-tight">
          {step === 1 ? 'Shipping' : 'Payment'}
        </h2>
        
        <div className="mb-8">
          <div className="flex justify-between items-end">
            <div className="space-y-1">
              {discount > 0 && <p className="text-gray-500 text-xs line-through">Subtotal: ৳{originalTotal}</p>}
              <p className="text-amber-500 font-black text-2xl">Total: ৳{finalTotal}</p>
              {discount > 0 && <p className="text-green-500 text-[10px] font-bold uppercase tracking-widest">Saved: ৳{discount}</p>}
              <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">Delivery: ৳{deliveryCharge}</p>
            </div>
            <button 
              onClick={() => setShowSizeChart(true)}
              className="text-amber-500 text-[10px] font-black uppercase tracking-widest border-b border-amber-500/30 pb-0.5 hover:border-amber-500 transition-all"
            >
              View Size Chart
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.div 
              key="step1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-6"
            >
              {/* Coupon Section */}
              <div className="bg-black/40 p-4 rounded-2xl border border-white/5">
                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Have a Coupon?</label>
                <div className="flex gap-2">
                  <input 
                    type="text"
                    placeholder="Enter Coupon Code"
                    className="flex-1 bg-black border border-white/10 rounded-xl px-4 py-2 text-white text-sm focus:border-amber-500 outline-none transition-all"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    disabled={isCouponApplied}
                  />
                  <button 
                    onClick={applyCoupon}
                    disabled={isCouponApplied}
                    className={`px-4 py-2 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${
                      isCouponApplied 
                        ? 'bg-zinc-800 text-gray-500 cursor-not-allowed' 
                        : 'bg-white text-black hover:bg-amber-500'
                    }`}
                  >
                    {isCouponApplied ? 'Applied' : 'Apply'}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Customer Name</label>
                <input 
                  id="custName"
                  type="text"
                  className="w-full px-5 py-4 bg-black border border-white/10 rounded-2xl focus:outline-none focus:border-amber-500 transition-colors text-white"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Phone Number</label>
                <input 
                  id="custPhone"
                  type="tel"
                  className="w-full px-5 py-4 bg-black border border-white/10 rounded-2xl focus:outline-none focus:border-amber-500 transition-colors text-white"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Delivery Address</label>
                <textarea 
                  id="custAddress"
                  rows={3}
                  className="w-full px-5 py-4 bg-black border border-white/10 rounded-2xl focus:outline-none focus:border-amber-500 transition-colors text-white resize-none"
                  placeholder="Enter full address"
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button onClick={onBack} className="flex-1 py-4 border border-white/10 text-white font-bold rounded-2xl hover:bg-white/5 transition-all uppercase tracking-widest text-xs">Cancel</button>
                <button 
                  onClick={() => {
                    if(!formData.name || !formData.phone || !formData.address) {
                      alert('Please fill all details');
                    } else {
                      setStep(2);
                    }
                  }}
                  className="flex-[2] py-4 bg-amber-500 hover:bg-amber-600 text-black font-black rounded-2xl transition-all uppercase tracking-widest text-xs"
                >
                  Next Step
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 gap-3">
                {['Cash on Delivery', 'bKash', 'Nagad'].map((method) => (
                  <button
                    key={method}
                    onClick={() => setFormData({...formData, paymentMethod: method})}
                    className={`p-5 rounded-2xl border-2 transition-all flex items-center justify-between ${
                      formData.paymentMethod === method 
                        ? 'bg-amber-500/10 border-amber-500 text-white' 
                        : 'bg-black border-white/10 text-white/40 hover:border-white/20'
                    }`}
                  >
                    <span className="font-bold">{method}</span>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${formData.paymentMethod === method ? 'border-amber-500' : 'border-white/20'}`}>
                      {formData.paymentMethod === method && <div className="w-2.5 h-2.5 bg-amber-500 rounded-full"></div>}
                    </div>
                  </button>
                ))}
              </div>

              {formData.paymentMethod !== 'Cash on Delivery' && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Transaction ID</label>
                  <input 
                    type="text"
                    className="w-full px-5 py-4 bg-black border border-white/10 rounded-2xl focus:outline-none focus:border-amber-500 transition-colors text-white"
                    placeholder="Enter TRX ID"
                    value={formData.transactionId}
                    onChange={(e) => setFormData({...formData, transactionId: e.target.value})}
                  />
                </motion.div>
              )}

              <div className="flex gap-4 pt-4">
                <button onClick={() => setStep(1)} className="flex-1 py-4 border border-white/10 text-white font-bold rounded-2xl hover:bg-white/5 transition-all uppercase tracking-widest text-xs">Back</button>
                <button 
                  onClick={placeOrder}
                  className="flex-[2] py-4 bg-amber-500 hover:bg-amber-600 text-black font-black rounded-2xl transition-all uppercase tracking-widest text-xs"
                >
                  Confirm Order
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Size Chart Modal */}
      <AnimatePresence>
        {showSizeChart && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-zinc-900 border border-white/10 w-full max-w-md rounded-[2.5rem] p-8 shadow-2xl"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-black text-white uppercase tracking-tight">Size Chart</h3>
                <button onClick={() => setShowSizeChart(false)} className="p-2 bg-white/5 rounded-full text-white hover:bg-white/10 transition-all">
                  <X size={20} />
                </button>
              </div>
              
              <div className="overflow-hidden rounded-2xl border border-white/5">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-white/5">
                      <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Size</th>
                      <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Chest (Inch)</th>
                      <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Length (Inch)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {[
                      { s: 'M', c: '38', l: '27' },
                      { s: 'L', c: '40', l: '28' },
                      { s: 'XL', c: '42', l: '29' },
                      { s: 'XXL', c: '44', l: '30' },
                      { s: '3XL', c: '46', l: '31' },
                      { s: '4XL', c: '48', l: '32' },
                    ].map((row) => (
                      <tr key={row.s} className="hover:bg-white/5 transition-colors">
                        <td className="p-4 font-black text-white">{row.s}</td>
                        <td className="p-4 text-gray-400 font-mono">{row.c}</td>
                        <td className="p-4 text-gray-400 font-mono">{row.l}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              <button 
                onClick={() => setShowSizeChart(false)}
                className="w-full mt-6 py-4 border border-white/10 text-white font-bold rounded-xl hover:bg-white/5 transition-all uppercase tracking-widest text-xs"
              >
                Close
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const AdminPanel = ({ 
  products, onUpdateProducts, 
  managementTeam, onUpdateManagement,
  players, onUpdatePlayers,
  formerPlayers, onUpdateFormerPlayers,
  orders, onUpdateOrders,
  achievements, onUpdateAchievements,
  reviews, onUpdateReviews,
  sizeChart, onUpdateSizeChart,
  onLogout 
}: { 
  products: Product[]; onUpdateProducts: (p: Product[]) => void; 
  managementTeam: ManagementMember[]; onUpdateManagement: (m: ManagementMember[]) => void;
  players: Player[]; onUpdatePlayers: (p: Player[]) => void;
  formerPlayers: Player[]; onUpdateFormerPlayers: (p: Player[]) => void;
  orders: Order[]; onUpdateOrders: (o: Order[]) => void;
  achievements: Achievement[]; onUpdateAchievements: (a: Achievement[]) => void;
  reviews: Review[]; onUpdateReviews: (r: Review[]) => void;
  sizeChart: SizeInfo[]; onUpdateSizeChart: (s: SizeInfo[]) => void;
  onLogout: () => void 
}) => {
  const [activeTab, setActiveTab] = useState<'products' | 'management' | 'players' | 'former-players' | 'orders' | 'achievements' | 'size-chart'>('products');
  
  // Product State
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    name: '',
    price: 550,
    image: 'https://picsum.photos/seed/new-prod/800/1000',
    description: '',
    category: 'jersey',
    availableSizes: ['S', 'M', 'L', 'XL', 'XXL'],
    stock: 0,
    isStockOut: false
  });

  // Management State
  const [editingMember, setEditingMember] = useState<ManagementMember | null>(null);
  const [isAddingMember, setIsAddingMember] = useState(false);
  const [newMember, setNewMember] = useState<Partial<ManagementMember>>({
    name: '',
    role: '',
    image: 'https://picsum.photos/seed/new-member/400/400'
  });

  // Player State
  const [editingPlayer, setEditingPlayer] = useState<Player | null>(null);
  const [isAddingPlayer, setIsAddingPlayer] = useState(false);
  const [isAddingFormerPlayer, setIsAddingFormerPlayer] = useState(false);
  const [newPlayer, setNewPlayer] = useState<Partial<Player>>({
    name: '',
    position: '',
    number: '',
    image: 'https://picsum.photos/seed/new-player/400/400',
    details: ''
  });

  // Achievement State
  const [editingAchievement, setEditingAchievement] = useState<Achievement | null>(null);
  const [isAddingAchievement, setIsAddingAchievement] = useState(false);
  const [newAchievement, setNewAchievement] = useState<Partial<Achievement>>({
    title: '',
    year: ''
  });

  // Review State
  const [editingReview, setEditingReview] = useState<Review | null>(null);
  const [isAddingReview, setIsAddingReview] = useState(false);
  const [newReview, setNewReview] = useState<Partial<Review>>({
    customerName: '',
    feedback: '',
    rating: 5
  });

  // Size Chart State
  const [editingSizeChart, setEditingSizeChart] = useState<SizeInfo[]>(sizeChart);

  // Toast State
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, setEntity: any, entity: any) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEntity({ ...entity, image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  // --- Product Handlers ---
  const handleSaveProduct = (product: Product) => {
    const updated = products.map(p => p.id === product.id ? product : p);
    onUpdateProducts(updated);
    setEditingProduct(null);
    showToast('Product updated successfully');
  };

  const handleDeleteProduct = (id: number) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      const updated = products.filter(p => p.id !== id);
      onUpdateProducts(updated);
      showToast('Product deleted successfully');
    }
  };

  const handleAddProduct = () => {
    const id = Math.max(0, ...products.map(p => p.id)) + 1;
    const productToAdd = { 
      ...newProduct, 
      id,
      stock: newProduct.stock || 0,
      isStockOut: newProduct.isStockOut || false
    } as Product;
    onUpdateProducts([...products, productToAdd]);
    setIsAddingProduct(false);
    setNewProduct({
      name: '',
      price: 550,
      image: 'https://picsum.photos/seed/new-prod/800/1000',
      description: '',
      category: 'jersey',
      availableSizes: ['S', 'M', 'L', 'XL', 'XXL'],
      stock: 0,
      isStockOut: false
    });
    showToast('Product added successfully');
  };

  // --- Management Handlers ---
  const handleSaveMember = (member: ManagementMember) => {
    const updated = managementTeam.map(m => m.id === member.id ? member : m);
    onUpdateManagement(updated);
    setEditingMember(null);
    showToast('Member updated successfully');
  };

  const handleDeleteMember = (id: number) => {
    if (window.confirm('Are you sure you want to delete this member?')) {
      const updated = managementTeam.filter(m => m.id !== id);
      onUpdateManagement(updated);
      showToast('Member deleted successfully');
    }
  };

  const handleAddMember = () => {
    const id = Math.max(0, ...managementTeam.map(m => m.id)) + 1;
    const memberToAdd = { ...newMember, id } as ManagementMember;
    onUpdateManagement([...managementTeam, memberToAdd]);
    setIsAddingMember(false);
    setNewMember({ name: '', role: '', image: 'https://picsum.photos/seed/new-member/400/400' });
    showToast('Member added successfully');
  };

  // --- Player Handlers ---
  const handleSavePlayer = (player: Player) => {
    if (activeTab === 'players') {
      const updated = players.map(p => p.id === player.id ? player : p);
      onUpdatePlayers(updated);
    } else {
      const updated = formerPlayers.map(p => p.id === player.id ? player : p);
      onUpdateFormerPlayers(updated);
    }
    setEditingPlayer(null);
    showToast('Player updated successfully');
  };

  const handleAcceptCoupon = (order: Order) => {
    let discount = 0;
    if (order.couponCode === 'PRAGATI50') {
      discount = 50;
    } else if (order.couponCode === 'OFF10') {
      discount = Math.round(order.originalPrice * 0.1);
    } else if (order.couponCode === 'ARITRO17') {
      discount = Math.round(order.originalPrice * 0.05);
    }
    
    const updatedOrders = orders.map(o => 
      o.id === order.id 
        ? { ...o, couponStatus: 'accepted' as const, total: o.originalPrice - discount } 
        : o
    );
    onUpdateOrders(updatedOrders);
    showToast('Coupon accepted');
  };

  const handleRejectCoupon = (order: Order) => {
    const updatedOrders = orders.map(o => 
      o.id === order.id 
        ? { ...o, couponStatus: 'rejected' as const, total: o.originalPrice } 
        : o
    );
    onUpdateOrders(updatedOrders);
    showToast('Coupon rejected');
  };

  const handleDeletePlayer = (id: number) => {
    if (window.confirm('Are you sure you want to delete this player?')) {
      if (activeTab === 'players') {
        const updated = players.filter(p => p.id !== id);
        onUpdatePlayers(updated);
      } else {
        const updated = formerPlayers.filter(p => p.id !== id);
        onUpdateFormerPlayers(updated);
      }
      showToast('Player deleted successfully');
    }
  };

  const handleAddPlayer = () => {
    if (activeTab === 'players') {
      const id = Math.max(0, ...players.map(p => p.id)) + 1;
      const playerToAdd = { ...newPlayer, id } as Player;
      onUpdatePlayers([...players, playerToAdd]);
      setIsAddingPlayer(false);
    } else {
      const id = Math.max(0, ...formerPlayers.map(p => p.id)) + 1;
      const playerToAdd = { ...newPlayer, id } as Player;
      onUpdateFormerPlayers([...formerPlayers, playerToAdd]);
      setIsAddingFormerPlayer(false);
    }
    setNewPlayer({ name: '', position: '', number: '', image: 'https://picsum.photos/seed/new-player/400/400', details: '' });
    showToast('Player added successfully');
  };

  // --- Achievement Handlers ---
  const handleSaveAchievement = (achievement: Achievement) => {
    const updated = achievements.map(a => a.id === achievement.id ? achievement : a);
    onUpdateAchievements(updated);
    setEditingAchievement(null);
    showToast('Achievement updated successfully');
  };

  const handleDeleteAchievement = (id: number) => {
    if (window.confirm('Are you sure you want to delete this achievement?')) {
      const updated = achievements.filter(a => a.id !== id);
      onUpdateAchievements(updated);
      showToast('Achievement deleted successfully');
    }
  };

  const handleAddAchievement = () => {
    const id = Math.max(0, ...achievements.map(a => a.id)) + 1;
    const achievementToAdd = { ...newAchievement, id } as Achievement;
    onUpdateAchievements([...achievements, achievementToAdd]);
    setIsAddingAchievement(false);
    setNewAchievement({ title: '', year: '' });
    showToast('Achievement added successfully');
  };

  // --- Review Handlers ---
  const handleSaveReview = (review: Review) => {
    const updated = reviews.map(r => r.id === review.id ? review : r);
    onUpdateReviews(updated);
    setEditingReview(null);
    showToast('Review updated successfully');
  };

  const handleDeleteReview = (id: number) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      const updated = reviews.filter(r => r.id !== id);
      onUpdateReviews(updated);
      showToast('Review deleted successfully');
    }
  };

  const handleAddReview = () => {
    const id = Math.max(0, ...reviews.map(r => r.id)) + 1;
    const reviewToAdd = { ...newReview, id } as Review;
    onUpdateReviews([...reviews, reviewToAdd]);
    setIsAddingReview(false);
    setNewReview({ customerName: '', feedback: '', rating: 5 });
    showToast('Review added successfully');
  };

  // --- Size Chart Handlers ---
  const handleSaveSizeChart = () => {
    onUpdateSizeChart(editingSizeChart);
    showToast('Size chart updated successfully');
  };

  const toggleSize = (product: any, setProduct: any, size: string) => {
    const currentSizes = product.availableSizes || [];
    if (currentSizes.includes(size)) {
      setProduct({ ...product, availableSizes: currentSizes.filter((s: string) => s !== size) });
    } else {
      setProduct({ ...product, availableSizes: [...currentSizes, size] });
    }
  };

  // --- Render Functions (Technical Requirement) ---
  const renderProductsTable = () => (
    <div className="grid grid-cols-1 gap-6">
      {products.map(product => (
        <div key={product.id} className="bg-zinc-900 border border-white/5 rounded-3xl p-6 flex flex-col md:flex-row items-center gap-8">
          <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0 relative">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            {(product.isStockOut || product.stock <= 0) && (
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                <span className="text-[10px] font-black text-white uppercase tracking-tighter">Out of Stock</span>
              </div>
            )}
          </div>
          
          <div className="flex-1 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-1">
              <h3 className="text-xl font-bold text-white">{product.name}</h3>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${product.isStockOut || product.stock <= 0 ? 'bg-red-500/20 text-red-500' : 'bg-green-500/20 text-green-500'}`}>
                {product.isStockOut || product.stock <= 0 ? 'Stock Out' : `In Stock: ${product.stock}`}
              </span>
            </div>
            <p className="text-amber-500 font-black">৳{product.price}</p>
          </div>

          <div className="flex gap-3">
            <button 
              onClick={() => setEditingProduct(product)}
              className="p-3 bg-white/5 hover:bg-white/10 text-white rounded-xl transition-all"
              title="Edit Product"
            >
              <Edit size={20} />
            </button>
            <button 
              onClick={() => handleDeleteProduct(product.id)}
              className="p-3 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-xl transition-all"
              title="Delete Product"
            >
              <Trash2 size={20} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );

  const renderAchievementsTable = () => (
    <div className="grid grid-cols-1 gap-6">
      {achievements.map(achievement => (
        <div key={achievement.id} className="bg-zinc-900 border border-white/5 rounded-3xl p-6 flex flex-col md:flex-row items-center gap-8">
          <div className="w-16 h-16 bg-amber-500/10 text-amber-500 rounded-2xl flex items-center justify-center shrink-0">
            <Star size={32} />
          </div>
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-xl font-bold text-white">{achievement.title}</h3>
            <p className="text-amber-500 font-black uppercase tracking-widest text-xs">{achievement.year}</p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => setEditingAchievement(achievement)}
              className="p-3 bg-white/5 hover:bg-white/10 text-white rounded-xl transition-all"
              title="Edit Achievement"
            >
              <Edit size={20} />
            </button>
            <button 
              onClick={() => handleDeleteAchievement(achievement.id)}
              className="p-3 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-xl transition-all"
              title="Delete Achievement"
            >
              <Trash2 size={20} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-zinc-950 pt-24 pb-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h2 className="text-4xl font-black text-white uppercase tracking-tight">Admin Dashboard</h2>
            <div className="flex flex-wrap gap-4 mt-4">
              {['products', 'management', 'players', 'former-players', 'orders', 'achievements', 'size-chart'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={`px-4 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${
                    activeTab === tab 
                      ? 'bg-amber-500 text-black' 
                      : 'bg-white/5 text-white/40 hover:bg-white/10'
                  }`}
                >
                  {tab.replace('-', ' ')}
                </button>
              ))}
            </div>
          </div>
          <div className="flex gap-4 w-full md:w-auto">
            {activeTab !== 'orders' && activeTab !== 'size-chart' && (
              <button 
                onClick={() => {
                  if (activeTab === 'products') setIsAddingProduct(true);
                  if (activeTab === 'management') setIsAddingMember(true);
                  if (activeTab === 'players') setIsAddingPlayer(true);
                  if (activeTab === 'former-players') setIsAddingFormerPlayer(true);
                  if (activeTab === 'achievements') setIsAddingAchievement(true);
                }}
                className="flex-1 md:flex-none px-6 py-3 bg-amber-500 text-black font-black rounded-xl flex items-center justify-center gap-2 hover:bg-amber-600 transition-all"
              >
                <Plus size={20} /> ADD {activeTab.replace('-', ' ').slice(0, -1).toUpperCase()}
              </button>
            )}
            <button 
              onClick={onLogout}
              className="px-6 py-3 border border-white/20 text-white font-bold rounded-xl flex items-center gap-2 hover:bg-white/10 transition-all"
            >
              <LogOut size={20} /> LOGOUT
            </button>
          </div>
        </div>

        {/* Toast Notification */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 50, x: '-50%' }}
              animate={{ opacity: 1, y: 0, x: '-50%' }}
              exit={{ opacity: 0, y: 50, x: '-50%' }}
              className={`fixed bottom-10 left-1/2 z-[200] px-6 py-3 rounded-2xl font-bold shadow-2xl flex items-center gap-3 border ${
                toast.type === 'success' 
                  ? 'bg-green-500 text-black border-green-400' 
                  : 'bg-red-500 text-white border-red-400'
              }`}
            >
              {toast.type === 'success' ? <CheckCircle size={20} /> : <X size={20} />}
              {toast.message}
            </motion.div>
          )}
        </AnimatePresence>

        {activeTab === 'products' && renderProductsTable()}

        {activeTab === 'management' && (
          <div className="grid grid-cols-1 gap-6">
            {managementTeam.map(member => (
              <div key={member.id} className="bg-zinc-900 border border-white/5 rounded-3xl p-6 flex flex-col md:flex-row items-center gap-8">
                <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-xl font-bold text-white">{member.name}</h3>
                  <p className="text-amber-500 font-black uppercase tracking-widest text-xs">{member.role}</p>
                </div>
                <div className="flex gap-3">
                  <button 
                    onClick={() => setEditingMember(member)}
                    className="p-3 bg-white/5 hover:bg-white/10 text-white rounded-xl transition-all"
                  >
                    <Edit size={20} />
                  </button>
                  <button 
                    onClick={() => handleDeleteMember(member.id)}
                    className="p-3 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-xl transition-all"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'players' && (
          <div className="grid grid-cols-1 gap-6">
            {players.map(player => (
              <div key={player.id} className="bg-zinc-900 border border-white/5 rounded-3xl p-6 flex flex-col md:flex-row items-center gap-8">
                <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0 relative">
                  <img src={player.image} alt={player.name} className="w-full h-full object-cover" />
                  <div className="absolute top-1 left-1 bg-amber-500 text-black text-[10px] font-black px-1.5 py-0.5 rounded">
                    #{player.number}
                  </div>
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-xl font-bold text-white">{player.name}</h3>
                  <p className="text-amber-500 font-black uppercase tracking-widest text-xs">{player.position}</p>
                  {player.details && <p className="text-gray-500 text-xs mt-1 line-clamp-1">{player.details}</p>}
                </div>
                <div className="flex gap-3">
                  <button 
                    onClick={() => setEditingPlayer(player)}
                    className="p-3 bg-white/5 hover:bg-white/10 text-white rounded-xl transition-all"
                  >
                    <Edit size={20} />
                  </button>
                  <button 
                    onClick={() => handleDeletePlayer(player.id)}
                    className="p-3 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-xl transition-all"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'former-players' && (
          <div className="grid grid-cols-1 gap-6">
            {formerPlayers.map(player => (
              <div key={player.id} className="bg-zinc-900 border border-white/5 rounded-3xl p-6 flex flex-col md:flex-row items-center gap-8">
                <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0 relative">
                  <img src={player.image} alt={player.name} className="w-full h-full object-cover" />
                  <div className="absolute top-1 left-1 bg-zinc-700 text-white text-[10px] font-black px-1.5 py-0.5 rounded">
                    #{player.number}
                  </div>
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-xl font-bold text-white">{player.name}</h3>
                  <p className="text-gray-500 font-black uppercase tracking-widest text-xs">{player.position}</p>
                  {player.details && <p className="text-gray-600 text-xs mt-1 line-clamp-1 italic">{player.details}</p>}
                </div>
                <div className="flex gap-3">
                  <button 
                    onClick={() => setEditingPlayer(player)}
                    className="p-3 bg-white/5 hover:bg-white/10 text-white rounded-xl transition-all"
                  >
                    <Edit size={20} />
                  </button>
                  <button 
                    onClick={() => handleDeletePlayer(player.id)}
                    className="p-3 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-xl transition-all"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="bg-zinc-900 border border-white/10 rounded-[2.5rem] p-8 overflow-x-auto">
            <h3 className="text-2xl font-black text-white mb-8 uppercase tracking-tight">Order Management</h3>
            {orders.length === 0 ? (
              <div className="text-center py-10">
                <p className="text-gray-500">No orders found.</p>
              </div>
            ) : (
              <table className="w-full text-left min-w-[800px]">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="pb-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Order ID</th>
                    <th className="pb-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Customer</th>
                    <th className="pb-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Product</th>
                    <th className="pb-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Payment</th>
                    <th className="pb-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Total</th>
                    <th className="pb-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Status</th>
                    <th className="pb-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {orders.map(order => (
                    <tr key={order.id}>
                      <td className="py-4 text-white font-mono text-xs">#{order.id}</td>
                      <td className="py-4">
                        <p className="text-white font-bold text-sm">{order.customer?.name || 'N/A'}</p>
                        <p className="text-gray-500 text-xs">{order.customer?.phone || 'N/A'}</p>
                      </td>
                      <td className="py-4 text-white/80 text-sm">
                        {order.productName || (order.items && order.items.length > 0 ? order.items[0].name : 'N/A')}
                      </td>
                      <td className="py-4">
                        <p className="text-white text-xs font-bold">{order.paymentMethod || 'COD'}</p>
                        {order.transactionId && <p className="text-amber-500 font-mono text-[10px]">{order.transactionId}</p>}
                      </td>
                      <td className="py-4 text-amber-500 font-black">৳{order.total}</td>
                      <td className="py-4">
                        <select 
                          className="bg-black border border-white/10 rounded-lg px-3 py-1.5 text-white text-[10px] font-bold uppercase outline-none focus:border-amber-500"
                          value={order.status}
                          onChange={(e) => {
                            const newOrders = orders.map(o => o.id === order.id ? {...o, status: e.target.value as any} : o);
                            onUpdateOrders(newOrders);
                          }}
                        >
                          <option value="pending">Pending</option>
                          <option value="approved">Approved</option>
                          <option value="processing">Processing</option>
                          <option value="delivered">Delivered</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>
                      <td className="py-4">
                        <button 
                          onClick={() => {
                            if (window.confirm('Delete this order?')) {
                              const filtered = orders.filter(o => o.id !== order.id);
                              onUpdateOrders(filtered);
                            }
                          }}
                          className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-lg transition-all"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {activeTab === 'achievements' && renderAchievementsTable()}

        {activeTab === 'size-chart' && (
          <div className="bg-zinc-900 border border-white/5 rounded-[2.5rem] p-8 md:p-12">
            <h3 className="text-2xl font-black text-white mb-8 uppercase tracking-tight">Edit Size Chart</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="pb-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Size</th>
                    <th className="pb-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Chest (Inch)</th>
                    <th className="pb-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Length (Inch)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {editingSizeChart.map((info, idx) => (
                    <tr key={info.size}>
                      <td className="py-4 font-black text-white">{info.size}</td>
                      <td className="py-4">
                        <input 
                          type="text" 
                          className="bg-black border border-white/10 rounded-lg px-3 py-2 text-white w-24 focus:border-amber-500 outline-none"
                          value={info.chest}
                          onChange={e => {
                            const updated = [...editingSizeChart];
                            updated[idx] = { ...info, chest: e.target.value };
                            setEditingSizeChart(updated);
                          }}
                        />
                      </td>
                      <td className="py-4">
                        <input 
                          type="text" 
                          className="bg-black border border-white/10 rounded-lg px-3 py-2 text-white w-24 focus:border-amber-500 outline-none"
                          value={info.length}
                          onChange={e => {
                            const updated = [...editingSizeChart];
                            updated[idx] = { ...info, length: e.target.value };
                            setEditingSizeChart(updated);
                          }}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <button 
              onClick={handleSaveSizeChart}
              className="mt-10 px-10 py-4 bg-amber-500 text-black font-black rounded-xl hover:bg-amber-600 transition-all flex items-center gap-2"
            >
              <Save size={20} /> SAVE SIZE CHART
            </button>
          </div>
        )}
      </div>

      {/* Edit Modals */}
      <AnimatePresence>
        {editingProduct && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-zinc-900 border border-white/10 w-full max-w-lg rounded-[2.5rem] p-8 overflow-y-auto max-h-[90vh]"
            >
              <h3 className="text-2xl font-black text-white mb-6">Edit Product</h3>
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Product Name</label>
                    <input 
                      type="text" 
                      className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none"
                      placeholder="Product Name"
                      value={editingProduct.name}
                      onChange={e => setEditingProduct({...editingProduct, name: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Price (BDT)</label>
                    <input 
                      type="number" 
                      className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none"
                      placeholder="Price"
                      value={editingProduct.price}
                      onChange={e => setEditingProduct({...editingProduct, price: Number(e.target.value)})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Stock Units</label>
                    <input 
                      type="number" 
                      className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none"
                      placeholder="Units"
                      value={editingProduct.stock}
                      onChange={e => setEditingProduct({...editingProduct, stock: Number(e.target.value)})}
                    />
                  </div>
                  <div className="flex flex-col justify-end">
                    <label className="flex items-center gap-3 cursor-pointer bg-black border border-white/10 rounded-xl p-4 text-white">
                      <input 
                        type="checkbox" 
                        className="w-5 h-5 accent-amber-500"
                        checked={editingProduct.isStockOut}
                        onChange={e => setEditingProduct({...editingProduct, isStockOut: e.target.checked})}
                      />
                      <span className="text-xs font-bold uppercase tracking-widest">Stock Out</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Category</label>
                  <select 
                    className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none appearance-none"
                    value={editingProduct.category}
                    onChange={e => setEditingProduct({...editingProduct, category: e.target.value as any})}
                  >
                    <option value="jersey">Jersey / Apparel</option>
                    <option value="flag">Flag / Accessory</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Product Image</label>
                  <div className="flex flex-col gap-3">
                    <input 
                      type="text" 
                      className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none"
                      placeholder="Image URL"
                      value={editingProduct.image}
                      onChange={e => setEditingProduct({...editingProduct, image: e.target.value})}
                    />
                    <div className="relative">
                      <input 
                        type="file" 
                        accept="image/*"
                        id="edit-image-upload"
                        className="hidden"
                        onChange={e => handleImageUpload(e, setEditingProduct, editingProduct)}
                      />
                      <label 
                        htmlFor="edit-image-upload"
                        className="w-full bg-white/5 border border-dashed border-white/20 rounded-xl p-4 text-white/60 text-center cursor-pointer hover:bg-white/10 transition-all flex items-center justify-center gap-2"
                      >
                        <Plus size={18} /> UPLOAD FROM DEVICE
                      </label>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Description</label>
                  <textarea 
                    className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none h-24"
                    placeholder="Description"
                    value={editingProduct.description}
                    onChange={e => setEditingProduct({...editingProduct, description: e.target.value})}
                  />
                </div>
                
                {editingProduct.category === 'jersey' && (
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Available Sizes</label>
                    <div className="flex flex-wrap gap-2">
                      {ALL_SIZES.map(size => (
                        <button
                          key={size}
                          onClick={() => toggleSize(editingProduct, setEditingProduct, size)}
                          className={`px-4 py-2 rounded-lg text-xs font-bold transition-all border ${
                            (editingProduct.availableSizes || ['S', 'M', 'L', 'XL', 'XXL']).includes(size)
                              ? 'bg-amber-500 border-amber-500 text-black'
                              : 'bg-transparent border-white/10 text-white/40 hover:border-white/30'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex gap-4 pt-4">
                  <button 
                    onClick={() => handleSaveProduct(editingProduct)}
                    className="flex-1 py-4 bg-amber-500 text-black font-black rounded-xl"
                  >
                    SAVE CHANGES
                  </button>
                  <button 
                    onClick={() => setEditingProduct(null)}
                    className="flex-1 py-4 border border-white/10 text-white font-bold rounded-xl"
                  >
                    CANCEL
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {editingMember && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-zinc-900 border border-white/10 w-full max-w-lg rounded-[2.5rem] p-8"
            >
              <h3 className="text-2xl font-black text-white mb-6">Edit Management Member</h3>
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none"
                    value={editingMember.name}
                    onChange={e => setEditingMember({...editingMember, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Role</label>
                  <input 
                    type="text" 
                    className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none"
                    value={editingMember.role}
                    onChange={e => setEditingMember({...editingMember, role: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Image</label>
                  <div className="flex flex-col gap-3">
                    <input 
                      type="text" 
                      className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none"
                      value={editingMember.image}
                      onChange={e => setEditingMember({...editingMember, image: e.target.value})}
                    />
                    <input 
                      type="file" 
                      accept="image/*"
                      id="edit-member-upload"
                      className="hidden"
                      onChange={e => handleImageUpload(e, setEditingMember, editingMember)}
                    />
                    <label 
                      htmlFor="edit-member-upload"
                      className="w-full bg-white/5 border border-dashed border-white/20 rounded-xl p-4 text-white/60 text-center cursor-pointer hover:bg-white/10 transition-all"
                    >
                      UPLOAD FROM DEVICE
                    </label>
                  </div>
                </div>
                <div className="flex gap-4 pt-4">
                  <button onClick={() => handleSaveMember(editingMember)} className="flex-1 py-4 bg-amber-500 text-black font-black rounded-xl">SAVE</button>
                  <button onClick={() => setEditingMember(null)} className="flex-1 py-4 border border-white/10 text-white font-bold rounded-xl">CANCEL</button>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {editingPlayer && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-zinc-900 border border-white/10 w-full max-w-lg rounded-[2.5rem] p-8 overflow-y-auto max-h-[90vh]"
            >
              <h3 className="text-2xl font-black text-white mb-6">Edit Player</h3>
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Name</label>
                    <input 
                      type="text" 
                      className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none"
                      value={editingPlayer.name}
                      onChange={e => setEditingPlayer({...editingPlayer, name: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Number</label>
                    <input 
                      type="text" 
                      className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none"
                      value={editingPlayer.number}
                      onChange={e => setEditingPlayer({...editingPlayer, number: e.target.value})}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Position</label>
                  <input 
                    type="text" 
                    className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none"
                    value={editingPlayer.position}
                    onChange={e => setEditingPlayer({...editingPlayer, position: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Details</label>
                  <textarea 
                    className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none h-20"
                    value={editingPlayer.details}
                    onChange={e => setEditingPlayer({...editingPlayer, details: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Image</label>
                  <div className="flex flex-col gap-3">
                    <input 
                      type="text" 
                      className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none"
                      value={editingPlayer.image}
                      onChange={e => setEditingPlayer({...editingPlayer, image: e.target.value})}
                    />
                    <input 
                      type="file" 
                      accept="image/*"
                      id="edit-player-upload"
                      className="hidden"
                      onChange={e => handleImageUpload(e, setEditingPlayer, editingPlayer)}
                    />
                    <label 
                      htmlFor="edit-player-upload"
                      className="w-full bg-white/5 border border-dashed border-white/20 rounded-xl p-4 text-white/60 text-center cursor-pointer hover:bg-white/10 transition-all"
                    >
                      UPLOAD FROM DEVICE
                    </label>
                  </div>
                </div>
                <div className="flex gap-4 pt-4">
                  <button onClick={() => handleSavePlayer(editingPlayer)} className="flex-1 py-4 bg-amber-500 text-black font-black rounded-xl">SAVE</button>
                  <button onClick={() => setEditingPlayer(null)} className="flex-1 py-4 border border-white/10 text-white font-bold rounded-xl">CANCEL</button>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {editingAchievement && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-zinc-900 border border-white/10 w-full max-w-lg rounded-[2.5rem] p-8"
            >
              <h3 className="text-2xl font-black text-white mb-6">Edit Achievement</h3>
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Title</label>
                  <input 
                    type="text" 
                    className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none"
                    value={editingAchievement.title}
                    onChange={e => setEditingAchievement({...editingAchievement, title: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Year</label>
                  <input 
                    type="text" 
                    className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none"
                    value={editingAchievement.year}
                    onChange={e => setEditingAchievement({...editingAchievement, year: e.target.value})}
                  />
                </div>
                <div className="flex gap-4 pt-4">
                  <button onClick={() => handleSaveAchievement(editingAchievement)} className="flex-1 py-4 bg-amber-500 text-black font-black rounded-xl">SAVE</button>
                  <button onClick={() => setEditingAchievement(null)} className="flex-1 py-4 border border-white/10 text-white font-bold rounded-xl">CANCEL</button>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {editingReview && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-zinc-900 border border-white/10 w-full max-w-lg rounded-[2.5rem] p-8"
            >
              <h3 className="text-2xl font-black text-white mb-6">Edit Review</h3>
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Customer Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none"
                    value={editingReview.customerName}
                    onChange={e => setEditingReview({...editingReview, customerName: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Rating (1-5)</label>
                  <input 
                    type="number" 
                    min="1" max="5"
                    className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none"
                    value={editingReview.rating}
                    onChange={e => setEditingReview({...editingReview, rating: Number(e.target.value)})}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Feedback</label>
                  <textarea 
                    className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none h-24"
                    value={editingReview.feedback}
                    onChange={e => setEditingReview({...editingReview, feedback: e.target.value})}
                  />
                </div>
                <div className="flex gap-4 pt-4">
                  <button onClick={() => handleSaveReview(editingReview)} className="flex-1 py-4 bg-amber-500 text-black font-black rounded-xl">SAVE</button>
                  <button onClick={() => setEditingReview(null)} className="flex-1 py-4 border border-white/10 text-white font-bold rounded-xl">CANCEL</button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Modals */}
      <AnimatePresence>
        {isAddingProduct && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-zinc-900 border border-white/10 w-full max-w-lg rounded-[2.5rem] p-8 overflow-y-auto max-h-[90vh]"
            >
              <h3 className="text-2xl font-black text-white mb-6">Add New Product</h3>
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Product Name</label>
                    <input 
                      type="text" 
                      className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none"
                      placeholder="Product Name"
                      value={newProduct.name}
                      onChange={e => setNewProduct({...newProduct, name: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Price (BDT)</label>
                    <input 
                      type="number" 
                      className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none"
                      placeholder="Price"
                      value={newProduct.price}
                      onChange={e => setNewProduct({...newProduct, price: Number(e.target.value)})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Stock Units</label>
                    <input 
                      type="number" 
                      className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none"
                      placeholder="Units"
                      value={newProduct.stock}
                      onChange={e => setNewProduct({...newProduct, stock: Number(e.target.value)})}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Category</label>
                    <select 
                      className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none appearance-none"
                      value={newProduct.category}
                      onChange={e => setNewProduct({...newProduct, category: e.target.value as any})}
                    >
                      <option value="jersey">Jersey / Apparel</option>
                      <option value="flag">Flag / Accessory</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Product Image</label>
                  <div className="flex flex-col gap-3">
                    <input 
                      type="text" 
                      className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none"
                      placeholder="Image URL"
                      value={newProduct.image}
                      onChange={e => setNewProduct({...newProduct, image: e.target.value})}
                    />
                    <div className="relative">
                      <input 
                        type="file" 
                        accept="image/*"
                        id="add-image-upload"
                        className="hidden"
                        onChange={e => handleImageUpload(e, setNewProduct, newProduct)}
                      />
                      <label 
                        htmlFor="add-image-upload"
                        className="w-full bg-white/5 border border-dashed border-white/20 rounded-xl p-4 text-white/60 text-center cursor-pointer hover:bg-white/10 transition-all flex items-center justify-center gap-2"
                      >
                        <Plus size={18} /> UPLOAD FROM DEVICE
                      </label>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Description</label>
                  <textarea 
                    className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none h-24"
                    placeholder="Description"
                    value={newProduct.description}
                    onChange={e => setNewProduct({...newProduct, description: e.target.value})}
                  />
                </div>

                {newProduct.category === 'jersey' && (
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Available Sizes</label>
                    <div className="flex flex-wrap gap-2">
                      {ALL_SIZES.map(size => (
                        <button
                          key={size}
                          onClick={() => toggleSize(newProduct, setNewProduct, size)}
                          className={`px-4 py-2 rounded-lg text-xs font-bold transition-all border ${
                            (newProduct.availableSizes || []).includes(size)
                              ? 'bg-amber-500 border-amber-500 text-black'
                              : 'bg-transparent border-white/10 text-white/40 hover:border-white/30'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex gap-4 pt-4">
                  <button 
                    onClick={handleAddProduct}
                    className="flex-1 py-4 bg-amber-500 text-black font-black rounded-xl"
                  >
                    ADD PRODUCT
                  </button>
                  <button 
                    onClick={() => setIsAddingProduct(false)}
                    className="flex-1 py-4 border border-white/10 text-white font-bold rounded-xl"
                  >
                    CANCEL
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {isAddingMember && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-zinc-900 border border-white/10 w-full max-w-lg rounded-[2.5rem] p-8"
            >
              <h3 className="text-2xl font-black text-white mb-6">Add Management Member</h3>
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none"
                    value={newMember.name}
                    onChange={e => setNewMember({...newMember, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Role</label>
                  <input 
                    type="text" 
                    className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none"
                    value={newMember.role}
                    onChange={e => setNewMember({...newMember, role: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Image</label>
                  <div className="flex flex-col gap-3">
                    <input 
                      type="text" 
                      className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none"
                      value={newMember.image}
                      onChange={e => setNewMember({...newMember, image: e.target.value})}
                    />
                    <input 
                      type="file" 
                      accept="image/*"
                      id="add-member-upload"
                      className="hidden"
                      onChange={e => handleImageUpload(e, setNewMember, newMember)}
                    />
                    <label 
                      htmlFor="add-member-upload"
                      className="w-full bg-white/5 border border-dashed border-white/20 rounded-xl p-4 text-white/60 text-center cursor-pointer hover:bg-white/10 transition-all"
                    >
                      UPLOAD FROM DEVICE
                    </label>
                  </div>
                </div>
                <div className="flex gap-4 pt-4">
                  <button onClick={handleAddMember} className="flex-1 py-4 bg-amber-500 text-black font-black rounded-xl">ADD MEMBER</button>
                  <button onClick={() => setIsAddingMember(false)} className="flex-1 py-4 border border-white/10 text-white font-bold rounded-xl">CANCEL</button>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {isAddingPlayer && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-zinc-900 border border-white/10 w-full max-w-lg rounded-[2.5rem] p-8 overflow-y-auto max-h-[90vh]"
            >
              <h3 className="text-2xl font-black text-white mb-6">Add New Player</h3>
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Name</label>
                    <input 
                      type="text" 
                      className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none"
                      value={newPlayer.name}
                      onChange={e => setNewPlayer({...newPlayer, name: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Number</label>
                    <input 
                      type="text" 
                      className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none"
                      value={newPlayer.number}
                      onChange={e => setNewPlayer({...newPlayer, number: e.target.value})}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Position</label>
                  <input 
                    type="text" 
                    className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none"
                    value={newPlayer.position}
                    onChange={e => setNewPlayer({...newPlayer, position: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Details</label>
                  <textarea 
                    className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none h-20"
                    value={newPlayer.details}
                    onChange={e => setNewPlayer({...newPlayer, details: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Image</label>
                  <div className="flex flex-col gap-3">
                    <input 
                      type="text" 
                      className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none"
                      value={newPlayer.image}
                      onChange={e => setNewPlayer({...newPlayer, image: e.target.value})}
                    />
                    <input 
                      type="file" 
                      accept="image/*"
                      id="add-player-upload"
                      className="hidden"
                      onChange={e => handleImageUpload(e, setNewPlayer, newPlayer)}
                    />
                    <label 
                      htmlFor="add-player-upload"
                      className="w-full bg-white/5 border border-dashed border-white/20 rounded-xl p-4 text-white/60 text-center cursor-pointer hover:bg-white/10 transition-all"
                    >
                      UPLOAD FROM DEVICE
                    </label>
                  </div>
                </div>
                <div className="flex gap-4 pt-4">
                  <button onClick={handleAddPlayer} className="flex-1 py-4 bg-amber-500 text-black font-black rounded-xl">ADD PLAYER</button>
                  <button onClick={() => setIsAddingPlayer(false)} className="flex-1 py-4 border border-white/10 text-white font-bold rounded-xl">CANCEL</button>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {isAddingFormerPlayer && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-zinc-900 border border-white/10 w-full max-w-lg rounded-[2.5rem] p-8 overflow-y-auto max-h-[90vh]"
            >
              <h3 className="text-2xl font-black text-white mb-6">Add Former Player</h3>
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Name</label>
                    <input 
                      type="text" 
                      className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none"
                      value={newPlayer.name}
                      onChange={e => setNewPlayer({...newPlayer, name: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Number</label>
                    <input 
                      type="text" 
                      className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none"
                      value={newPlayer.number}
                      onChange={e => setNewPlayer({...newPlayer, number: e.target.value})}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Position</label>
                  <input 
                    type="text" 
                    className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none"
                    value={newPlayer.position}
                    onChange={e => setNewPlayer({...newPlayer, position: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Details</label>
                  <textarea 
                    className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none h-20"
                    value={newPlayer.details}
                    onChange={e => setNewPlayer({...newPlayer, details: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Image</label>
                  <div className="flex flex-col gap-3">
                    <input 
                      type="text" 
                      className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none"
                      value={newPlayer.image}
                      onChange={e => setNewPlayer({...newPlayer, image: e.target.value})}
                    />
                    <input 
                      type="file" 
                      accept="image/*"
                      id="add-former-player-upload"
                      className="hidden"
                      onChange={e => handleImageUpload(e, setNewPlayer, newPlayer)}
                    />
                    <label 
                      htmlFor="add-former-player-upload"
                      className="w-full bg-white/5 border border-dashed border-white/20 rounded-xl p-4 text-white/60 text-center cursor-pointer hover:bg-white/10 transition-all"
                    >
                      UPLOAD FROM DEVICE
                    </label>
                  </div>
                </div>
                <div className="flex gap-4 pt-4">
                  <button onClick={handleAddPlayer} className="flex-1 py-4 bg-amber-500 text-black font-black rounded-xl">ADD PLAYER</button>
                  <button onClick={() => setIsAddingFormerPlayer(false)} className="flex-1 py-4 border border-white/10 text-white font-bold rounded-xl">CANCEL</button>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {isAddingAchievement && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-zinc-900 border border-white/10 w-full max-w-lg rounded-[2.5rem] p-8"
            >
              <h3 className="text-2xl font-black text-white mb-6">Add Achievement</h3>
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Title</label>
                  <input 
                    type="text" 
                    className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none"
                    placeholder="e.g. Runners-up"
                    value={newAchievement.title}
                    onChange={e => setNewAchievement({...newAchievement, title: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Year</label>
                  <input 
                    type="text" 
                    className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none"
                    placeholder="e.g. 2024"
                    value={newAchievement.year}
                    onChange={e => setNewAchievement({...newAchievement, year: e.target.value})}
                  />
                </div>
                <div className="flex gap-4 pt-4">
                  <button onClick={handleAddAchievement} className="flex-1 py-4 bg-amber-500 text-black font-black rounded-xl">ADD</button>
                  <button onClick={() => setIsAddingAchievement(false)} className="flex-1 py-4 border border-white/10 text-white font-bold rounded-xl">CANCEL</button>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {isAddingReview && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-zinc-900 border border-white/10 w-full max-w-lg rounded-[2.5rem] p-8"
            >
              <h3 className="text-2xl font-black text-white mb-6">Add Review</h3>
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Customer Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none"
                    value={newReview.customerName}
                    onChange={e => setNewReview({...newReview, customerName: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Rating (1-5)</label>
                  <input 
                    type="number" 
                    min="1" max="5"
                    className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none"
                    value={newReview.rating}
                    onChange={e => setNewReview({...newReview, rating: Number(e.target.value)})}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Feedback</label>
                  <textarea 
                    className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-amber-500 outline-none h-24"
                    value={newReview.feedback}
                    onChange={e => setNewReview({...newReview, feedback: e.target.value})}
                  />
                </div>
                <div className="flex gap-4 pt-4">
                  <button onClick={handleAddReview} className="flex-1 py-4 bg-amber-500 text-black font-black rounded-xl">ADD</button>
                  <button onClick={() => setIsAddingReview(false)} className="flex-1 py-4 border border-white/10 text-white font-bold rounded-xl">CANCEL</button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const AdminLogin = ({ onLogin }: { onLogin: () => void }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin24') {
      onLogin();
    } else {
      setError('Incorrect password');
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-zinc-900 border border-white/10 w-full max-w-md rounded-[2.5rem] p-10 text-center"
      >
        <div className="w-20 h-20 bg-amber-500/10 text-amber-500 rounded-full flex items-center justify-center mx-auto mb-8">
          <Lock size={40} />
        </div>
        <h2 className="text-3xl font-black text-white mb-2">Admin Access</h2>
        <p className="text-gray-500 mb-8">Enter password to manage Pragati 24</p>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <input 
            type="password" 
            autoFocus
            className="w-full bg-black border border-white/10 rounded-xl p-4 text-white text-center focus:border-amber-500 outline-none"
            placeholder="••••••••"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
          {error && <p className="text-red-500 text-xs font-bold uppercase">{error}</p>}
          <button 
            type="submit"
            className="w-full py-4 bg-amber-500 text-black font-black rounded-xl hover:bg-amber-600 transition-all"
          >
            ENTER DASHBOARD
          </button>
        </form>
      </motion.div>
    </div>
  );
};

const SizeChartModal = ({ isOpen, onClose, sizeChart }: { isOpen: boolean; onClose: () => void; sizeChart: SizeInfo[] }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="bg-zinc-900 border border-white/10 w-full max-w-2xl rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-2 bg-amber-500"></div>
            <button onClick={onClose} className="absolute top-8 right-8 text-white/40 hover:text-white transition-colors">
              <X size={32} />
            </button>

            <div className="text-center mb-10">
              <h2 className="text-4xl font-black text-white uppercase tracking-tight mb-2">Size Chart</h2>
              <p className="text-amber-500 font-bold uppercase tracking-widest text-xs">Standard Fit Measurements</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="pb-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Size</th>
                    <th className="pb-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Chest (Inch)</th>
                    <th className="pb-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Length (Inch)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {sizeChart.map((info) => (
                    <tr key={info.size} className="hover:bg-white/5 transition-colors">
                      <td className="py-4 font-black text-white text-lg">{info.size}</td>
                      <td className="py-4 text-white/80">{info.chest}"</td>
                      <td className="py-4 text-white/80">{info.length}"</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-10 p-6 bg-amber-500/5 rounded-2xl border border-amber-500/10">
              <p className="text-white/60 text-sm leading-relaxed">
                <span className="text-amber-500 font-bold">Note:</span> All measurements are in inches. Please allow for a 0.5-1 inch difference due to manual measurement. For a more relaxed fit, consider ordering one size up.
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const OurGlory = ({ achievements }: { achievements: Achievement[] }) => {
  return (
    <section className="py-24 bg-black relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-[120px]"></div>
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-amber-500 font-black text-sm uppercase tracking-[0.3em] mb-4 block"
          >
            Our History
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter"
          >
            OUR <span className="text-amber-500">GLORY</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {achievements.map((achievement, idx) => (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group bg-zinc-900/50 border border-white/5 p-10 rounded-[2.5rem] hover:border-amber-500/30 transition-all hover:translate-y-[-8px]"
            >
              <div className="w-16 h-16 bg-amber-500/10 text-amber-500 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Star size={32} className="fill-amber-500/20" />
              </div>
              <h3 className="text-2xl font-black text-white mb-2 leading-tight uppercase">{achievement.title}</h3>
              <p className="text-amber-500 font-black text-lg tracking-widest">{achievement.year}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CustomerReviews = ({ reviews }: { reviews: Review[] }) => {
  return (
    <section className="py-24 bg-zinc-950 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <span className="text-amber-500 font-black text-sm uppercase tracking-[0.3em] mb-4 block">Testimonials</span>
            <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter">CUSTOMER <span className="text-amber-500">REVIEWS</span></h2>
          </div>
          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-white/30 cursor-pointer transition-all">
              <ChevronRight className="rotate-180" />
            </div>
            <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-white/30 cursor-pointer transition-all">
              <ChevronRight />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-zinc-900 border border-white/5 p-10 rounded-[2.5rem] relative"
            >
              <div className="flex items-center gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className={i < review.rating ? "text-amber-500 fill-amber-500" : "text-gray-700"} />
                ))}
              </div>
              <p className="text-white/80 text-lg leading-relaxed mb-8 italic">"{review.feedback}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-amber-500/10 rounded-full flex items-center justify-center text-amber-500 font-black">
                  {review.customerName.charAt(0)}
                </div>
                <div>
                  <h4 className="text-white font-bold">{review.customerName}</h4>
                  <p className="text-gray-500 text-xs uppercase tracking-widest font-bold">Verified Buyer</p>
                </div>
              </div>
              <div className="absolute top-10 right-10 text-white/5">
                <Quote size={60} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
const Footer = ({ onHomeClick, onManagementClick, onPlayersClick, onAdminClick }: { onHomeClick: () => void; onManagementClick: () => void; onPlayersClick: () => void; onAdminClick: () => void }) => {
  return (
    <footer className="bg-zinc-950 text-white pt-20 pb-10 border-t border-amber-500/10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <a href="#" onClick={(e) => { e.preventDefault(); onAdminClick(); }} className="flex items-center gap-4 mb-6 group">
              <img 
                src="https://picsum.photos/seed/pragati-logo/120/120" 
                alt="Pragati 24 Logo" 
                width="60"
                height="60"
                className="object-contain brightness-110"
                referrerPolicy="no-referrer"
              />
              <span className="text-3xl font-black tracking-tighter text-white">
                PRAGATI <span className="text-amber-500">24</span>
              </span>
            </a>
            <p className="text-white/60 mb-8 leading-relaxed">
              The official store for Pragati 24 Football Club. Wear your pride, live the passion.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-amber-500 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-amber-500 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-amber-500 transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-amber-500 uppercase tracking-widest">Quick Links</h4>
            <ul className="space-y-4 text-white/70">
              <li><a href="#" onClick={(e) => { e.preventDefault(); onHomeClick(); }} className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#shop" onClick={(e) => { e.preventDefault(); onHomeClick(); }} className="hover:text-white transition-colors">Shop</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-amber-500 uppercase tracking-widest">Contact Info</h4>
            <ul className="space-y-4 text-white/70">
              <li className="flex items-start">
                <MapPin size={20} className="mr-3 text-amber-500 shrink-0" />
                <span>Tangail Sadar, Tangail</span>
              </li>
              <li className="flex items-center">
                <Mail size={20} className="mr-3 text-amber-500 shrink-0" />
                <span>store@pragati24.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-amber-500 uppercase tracking-widest">Management</h4>
            <p className="text-white/60 mb-6 text-sm">Meet the leaders driving Pragati 24 forward.</p>
            <button 
              onClick={onManagementClick}
              className="w-full py-4 bg-amber-500 hover:bg-amber-600 text-black font-black rounded-xl transition-all flex items-center justify-center group"
            >
              VIEW TEAM <ChevronRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-amber-500 uppercase tracking-widest">Players</h4>
            <p className="text-white/60 mb-6 text-sm">The stars of Pragati 24 on the field.</p>
            <button 
              onClick={onPlayersClick}
              className="w-full py-4 border border-amber-500/20 hover:border-amber-500/50 text-white font-bold rounded-xl transition-all flex items-center justify-center group"
            >
              VIEW PLAYERS <ChevronRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-white/40 text-sm">
          <p>© 2026 Pragati 24 Football Club. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Shipping Info</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const ProductDetail = ({ 
  product, 
  onBack, 
  onBuyNow,
  sizeChart 
}: { 
  product: Product; 
  onBack: () => void; 
  onBuyNow: (product: Product, size: string) => void;
  sizeChart: SizeInfo[] 
}) => {
  const defaultSizes = ['S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL'];
  const availableSizes = product.availableSizes || defaultSizes;
  const [selectedSize, setSelectedSize] = useState(availableSizes[0] || 'M');
  const [isSizeChartOpen, setIsSizeChartOpen] = useState(false);

  return (
    <div className="min-h-screen bg-black pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4">
        <button onClick={onBack} className="flex items-center text-amber-500 font-bold mb-8 hover:translate-x-[-4px] transition-transform">
          <ChevronRight className="rotate-180 mr-2" /> BACK TO SHOP
        </button>

        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/2">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-[2rem] overflow-hidden border border-amber-500/20 bg-zinc-900 aspect-[4/5]"
            >
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </motion.div>
          </div>
          <div className="lg:w-1/2">
            <div className="mb-8">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-amber-500 font-black text-sm uppercase tracking-widest block">Official Merchandise</span>
                {(product.isStockOut || product.stock <= 0) && (
                  <span className="bg-red-600 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-tighter">Stock Out</span>
                )}
              </div>
              <h1 className="text-4xl md:text-6xl font-black text-white mb-4 leading-tight">{product.name}</h1>
              <p className="text-3xl font-black text-amber-500">৳{product.price}</p>
            </div>

            <p className="text-gray-400 text-lg leading-relaxed mb-10">{product.description}</p>

            {product.category === 'jersey' && (
              <div className="mb-10">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-white font-bold uppercase tracking-widest text-sm">Select Size</h3>
                  <button 
                    onClick={() => setIsSizeChartOpen(true)}
                    className="text-amber-500 text-xs font-black uppercase tracking-widest hover:underline flex items-center gap-2"
                  >
                    <Ruler size={14} /> Size Chart
                  </button>
                </div>
                <div className="flex flex-wrap gap-3">
                  {availableSizes.map((size) => (
                    <button
                      key={size}
                      disabled={product.isStockOut || product.stock <= 0}
                      onClick={() => setSelectedSize(size)}
                      className={`w-14 h-14 rounded-2xl font-black transition-all flex items-center justify-center border-2 ${
                        selectedSize === size 
                          ? 'bg-amber-500 border-amber-500 text-black scale-110 shadow-[0_0_20px_rgba(212,175,55,0.3)]' 
                          : 'bg-transparent border-white/10 text-white hover:border-white/30'
                      } ${(product.isStockOut || product.stock <= 0) ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-col gap-4">
              <button 
                disabled={product.isStockOut || product.stock <= 0}
                onClick={() => onBuyNow(product, selectedSize)}
                className={`w-full py-5 bg-amber-500 hover:bg-amber-600 text-black font-black rounded-2xl transition-all transform hover:scale-[1.02] active:scale-95 shadow-xl shadow-amber-500/10 ${
                  (product.isStockOut || product.stock <= 0) ? 'opacity-50 cursor-not-allowed grayscale' : ''
                }`}
              >
                {product.isStockOut || product.stock <= 0 ? 'OUT OF STOCK' : 'BUY NOW'}
              </button>
            </div>
          </div>
        </div>
      </div>
      <SizeChartModal isOpen={isSizeChartOpen} onClose={() => setIsSizeChartOpen(false)} sizeChart={sizeChart} />
    </div>
  );
};
export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('pragati_cart');
      return saved ? JSON.parse(saved) || [] : [];
    } catch (e) {
      return [];
    }
  });
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [view, setView] = useState<'landing' | 'management' | 'players' | 'admin' | 'admin-login' | 'my-orders' | 'checkout' | 'profile' | 'auth'>('landing');
  
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
  };
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('pragati_products');
      return saved ? JSON.parse(saved) || PRODUCTS : PRODUCTS;
    } catch (e) {
      return PRODUCTS;
    }
  });

  const [managementTeam, setManagementTeam] = useState<ManagementMember[]>(() => {
    try {
      const saved = localStorage.getItem('pragati_management');
      return saved ? JSON.parse(saved) || MANAGEMENT_TEAM : MANAGEMENT_TEAM;
    } catch (e) {
      return MANAGEMENT_TEAM;
    }
  });

  const [players, setPlayers] = useState<Player[]>(() => {
    try {
      const saved = localStorage.getItem('pragati_players');
      return saved ? JSON.parse(saved) || PLAYERS : PLAYERS;
    } catch (e) {
      return PLAYERS;
    }
  });

  const [formerPlayers, setFormerPlayers] = useState<Player[]>(() => {
    try {
      const saved = localStorage.getItem('pragati_former_players');
      return saved ? JSON.parse(saved) || FORMER_PLAYERS : FORMER_PLAYERS;
    } catch (e) {
      return FORMER_PLAYERS;
    }
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem('pragati_orders');
      return saved ? JSON.parse(saved) || [] : [];
    } catch (e) {
      return [];
    }
  });

  const [achievements, setAchievements] = useState<Achievement[]>(() => {
    try {
      const saved = localStorage.getItem('pragati_achievements');
      return saved ? JSON.parse(saved) || ACHIEVEMENTS : ACHIEVEMENTS;
    } catch (e) {
      return ACHIEVEMENTS;
    }
  });

  const [reviews, setReviews] = useState<Review[]>(() => {
    try {
      const saved = localStorage.getItem('pragati_reviews');
      return saved ? JSON.parse(saved) || REVIEWS : REVIEWS;
    } catch (e) {
      return REVIEWS;
    }
  });

  const [sizeChart, setSizeChart] = useState<SizeInfo[]>(() => {
    try {
      const saved = localStorage.getItem('pragati_size_chart');
      return saved ? JSON.parse(saved) || SIZE_CHART : SIZE_CHART;
    } catch (e) {
      return SIZE_CHART;
    }
  });

  const handleUpdateProducts = (newProducts: Product[]) => {
    setProducts(newProducts);
    localStorage.setItem('pragati_products', JSON.stringify(newProducts));
  };

  const handleUpdateManagement = (newTeam: ManagementMember[]) => {
    setManagementTeam(newTeam);
    localStorage.setItem('pragati_management', JSON.stringify(newTeam));
  };

  const handleUpdatePlayers = (newPlayers: Player[]) => {
    setPlayers(newPlayers);
    localStorage.setItem('pragati_players', JSON.stringify(newPlayers));
  };

  const handleUpdateFormerPlayers = (newPlayers: Player[]) => {
    setFormerPlayers(newPlayers);
    localStorage.setItem('pragati_former_players', JSON.stringify(newPlayers));
  };

  const handleUpdateOrders = (newOrders: Order[]) => {
    setOrders(newOrders);
    localStorage.setItem('pragati_orders', JSON.stringify(newOrders));
  };

  const handleUpdateAchievements = (newAchievements: Achievement[]) => {
    setAchievements(newAchievements);
    localStorage.setItem('pragati_achievements', JSON.stringify(newAchievements));
  };

  const handleUpdateReviews = (newReviews: Review[]) => {
    setReviews(newReviews);
    localStorage.setItem('pragati_reviews', JSON.stringify(newReviews));
  };

  const handleUpdateSizeChart = (newSizeChart: SizeInfo[]) => {
    setSizeChart(newSizeChart);
    localStorage.setItem('pragati_size_chart', JSON.stringify(newSizeChart));
  };

  const handleUpdateCart = (newCart: CartItem[]) => {
    setCart(newCart);
    localStorage.setItem('pragati_cart', JSON.stringify(newCart));
  };

  // openCheckout function as requested
  const openCheckout = (pName: string, pPrice: number) => {
    const newItem: CartItem = {
      id: `direct-${Date.now()}`,
      productId: Date.now(),
      name: pName,
      price: pPrice,
      image: '',
      quantity: 1,
      category: 'jersey'
    };
    handleUpdateCart([newItem]);
    setView('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBuyNow = (product: Product, size?: string) => {
    openCheckout(product.name, product.price);
  };

  const handleOrderPlaced = (order: Order) => {
    const newOrders = [order, ...orders];
    handleUpdateOrders(newOrders);
    handleUpdateCart([]); // Clear cart after order
  };

  const handleHomeClick = () => {
    setSelectedProduct(null);
    setView('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleManagementClick = () => {
    setView('management');
    setSelectedProduct(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePlayersClick = () => {
    setView('players');
    setSelectedProduct(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAdminClick = () => {
    setView('admin-login');
    setSelectedProduct(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMyOrdersClick = () => {
    const isLoggedIn = localStorage.getItem('pragati_user_phone') !== null;
    if (isLoggedIn) {
      setView('profile');
    } else {
      setView('auth');
    }
    setSelectedProduct(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-black font-sans selection:bg-amber-500 selection:text-black">
      {view !== 'admin' && view !== 'admin-login' && (
        <Navbar 
          onHomeClick={handleHomeClick} 
          onMyOrdersClick={handleMyOrdersClick} 
          onManagementClick={handleManagementClick}
          onPlayersClick={handlePlayersClick}
        />
      )}
      <main>
        <AnimatePresence mode="wait">
          {view === 'admin-login' ? (
            <motion.div key="admin-login" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <AdminLogin onLogin={() => setView('admin')} />
            </motion.div>
          ) : view === 'admin' ? (
            <motion.div key="admin" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <AdminPanel 
                products={products} 
                onUpdateProducts={handleUpdateProducts} 
                managementTeam={managementTeam}
                onUpdateManagement={handleUpdateManagement}
                players={players}
                onUpdatePlayers={handleUpdatePlayers}
                formerPlayers={formerPlayers}
                onUpdateFormerPlayers={handleUpdateFormerPlayers}
                orders={orders}
                onUpdateOrders={handleUpdateOrders}
                achievements={achievements}
                onUpdateAchievements={handleUpdateAchievements}
                reviews={reviews}
                onUpdateReviews={handleUpdateReviews}
                sizeChart={sizeChart}
                onUpdateSizeChart={handleUpdateSizeChart}
                onLogout={handleHomeClick} 
              />
            </motion.div>
          ) : view === 'management' ? (
            <motion.div
              key="management"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <ManagementTeamView members={managementTeam} onBack={handleHomeClick} />
            </motion.div>
          ) : view === 'players' ? (
            <motion.div
              key="players"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <PlayersView players={players} formerPlayers={formerPlayers} onBack={handleHomeClick} />
            </motion.div>
          ) : view === 'profile' ? (
            <motion.div key="profile" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <UserProfile orders={orders} onLogout={handleHomeClick} />
            </motion.div>
          ) : view === 'auth' ? (
            <motion.div key="auth" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <AuthView onLoginSuccess={() => setView('profile')} onBack={handleHomeClick} />
            </motion.div>
          ) : view === 'checkout' ? (
            <motion.div key="checkout" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}>
              <CheckoutView 
                cart={cart} 
                onBack={() => setView('landing')} 
              />
            </motion.div>
          ) : !selectedProduct ? (
            <motion.div
              key="landing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Hero products={products} onProductClick={setSelectedProduct} />
              <OurGlory achievements={achievements} />
              <FeaturedPhoto />
              <Shop products={products} onProductClick={setSelectedProduct} />
            </motion.div>
          ) : (
            <motion.div
              key="detail"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
            >
              <ProductDetail 
                product={selectedProduct} 
                onBack={() => setSelectedProduct(null)} 
                onBuyNow={handleBuyNow}
                sizeChart={sizeChart}
              />
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 50, x: '-50%' }}
              animate={{ opacity: 1, y: 0, x: '-50%' }}
              exit={{ opacity: 0, y: 50, x: '-50%' }}
              className={`fixed bottom-10 left-1/2 z-[200] px-6 py-3 rounded-2xl font-bold shadow-2xl flex items-center gap-3 border ${
                toast.type === 'success' 
                  ? 'bg-green-500 text-black border-green-400' 
                  : 'bg-red-500 text-white border-red-400'
              }`}
            >
              {toast.type === 'success' ? <CheckCircle size={20} /> : <X size={20} />}
              {toast.message}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      {view !== 'admin' && view !== 'admin-login' && (
        <Footer 
          onHomeClick={handleHomeClick}
          onManagementClick={handleManagementClick} 
          onPlayersClick={handlePlayersClick}
          onAdminClick={handleAdminClick} 
        />
      )}
    </div>
  );
}
