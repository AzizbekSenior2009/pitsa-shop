import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading';
import HomeSection from '../components/HomeSection';
import FeaturedSection from '../components/FeaturedSection';
import MenuSection from '../components/MenuSection';
import InfoSection from '../components/InfoSection';
import { translations } from '../i18n';
import useStore from '../store/useStore';
import { loginWithGoogle } from '../lib/firebase';

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const addToCart = useStore((state) => state.addToCart);
  const toggleFavorite = useStore((state) => state.toggleFavorite);
  const favorites = useStore((state) => state.favorites);
  const openCart = useStore((state) => state.openCart);
  const language = useStore((state) => state.language);
  const products = useStore((state) => state.products);
  const t = translations[language] || translations.en;
  const categories = useMemo(() => ['All', ...new Set(products.map((item) => item.category))], [products]);
  const user = useStore((state) => state.user);
  const setUser = useStore((state) => state.setUser);
  const setToast = useStore((state) => state.setToast);
  const navigate = useNavigate();
  const [authLoading, setAuthLoading] = useState(false);

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return products;
    return products.filter((item) => item.category === activeCategory);
  }, [activeCategory, products]);

  const handleGoogleLogin = async () => {
    setAuthLoading(true);
    try {
      const result = await loginWithGoogle();
      const authUser = result.user || result;
      const email = authUser.email || `user-${Date.now()}@demo.com`;
      setUser({
        id: authUser.uid || email,
        name: authUser.displayName || email.split('@')[0],
        lastName: '',
        email,
        phone: authUser.phoneNumber || '',
        provider: authUser.providerData?.[0]?.providerId || 'google',
      });
      setToast(t.googleSignedIn || 'Google sign in successful.');
      navigate('/account');
    } catch (error) {
      console.error(error);
      setToast(t.authFailed || 'Authentication failed.');
    } finally {
      setAuthLoading(false);
    }
  };

  return (
    <div className="space-y-28 pb-20">
       
      

      <HomeSection t={t} openCart={openCart} language={language} user={user} />

      <FeaturedSection />

      <MenuSection />

      <InfoSection />

      <section className="rounded-[36px] border border-white/10 bg-zinc-900/80 p-8 shadow-[0_25px_70px_rgba(0,0,0,0.28)]">
        <SectionHeading eyebrow="Customer love" title="What people say after the first bite" description="Luxury service, bold flavor, and a delivery experience that feels effortless." align="center" />
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {[
            ['Anya', 'The best pizza I’ve had in years. It feels like a premium restaurant experience at home.'],
            ['Milo', 'Beautiful design, gorgeous packaging, and the flavors are unbelievably balanced.'],
            ['Sasha', 'The tracking, heat retention, and speed are incredible. I order weekly.'],
          ].map(([name, text]) => (
            <div key={name} className="rounded-[24px] border border-white/10 bg-white/5 p-6">
              <div className="flex items-center gap-1 text-[#FFD60A]">
                {Array.from({ length: 5 }).map((_, index) => <span key={index} className="inline-block h-4 w-4 bg-[#FFD60A] rounded-sm" />)}
              </div>
              <p className="mt-4 text-sm leading-7 text-zinc-400">“{text}”</p>
              <p className="mt-5 font-semibold text-white">{name}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
