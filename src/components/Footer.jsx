import React from 'react';
import { translations } from '../i18n';
import useStore from '../store/useStore';

export default function Footer() {
  const language = useStore((s) => s.language);
  const t = translations[language] || translations.en;

  return (
    <footer className="mt-20 border-t border-white/10 pt-10">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-semibold text-white">PITSA</p>
            <p className="mt-2 max-w-xl text-sm text-zinc-400">{t.footerText}</p>
          </div>
          <div className="flex items-center gap-4 text-sm text-zinc-400">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Help</a>
          </div>
        </div>
        <div className="mt-6 text-sm text-zinc-500">© {new Date().getFullYear()} PITSA. All rights reserved.</div>
      </div>
    </footer>
  );
}
