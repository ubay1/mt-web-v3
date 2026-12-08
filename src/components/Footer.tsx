'use client';

import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t } = useTranslation();
  
  return (
    <footer className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 border-x border-b border-line">
      <div className="grid-cell border-line py-8">
        <p className="text-[10px] font-mono text-white/70 uppercase tracking-[2px]">
          {t('footer.rights', { year: new Date().getFullYear() })}
        </p>
      </div>
      <div className="grid-cell flex-row items-center gap-8 justify-end py-8 border-l border-line">
        <a
          href="https://github.com/ubay1"
          target="_blank"
          rel="noopener noreferrer"
          className="label-mono mb-0 text-white/75 hover:text-accent transition-colors"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/ubay-dillah-ba5219165"
          target="_blank"
          rel="noopener noreferrer"
          className="label-mono mb-0 text-white/75 hover:text-accent transition-colors"
        >
          LinkedIn
        </a>
      </div>
    </footer>
  );
}
