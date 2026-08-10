import React from 'react';
import { Link } from 'react-router-dom';
import { translations } from '../i18n';
import useStore from '../store/useStore';

export default function NotFoundPage() {
  const language = useStore((state) => state.language);
  const t = translations[language] || translations.en;

  return (
    <div className="pb-20 text-center">
      <h1 className="text-6xl font-bold text-white">404</h1>
      <p className="mt-4 text-zinc-400">{t.notFound}</p>
      <Link to="/" className="mt-6 inline-block rounded-full bg-[#FF3B30] px-6 py-3 text-white">{t.home}</Link>
    </div>
  );
}
