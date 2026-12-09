"use client";

import { useTranslation } from "react-i18next";
import { Download, ExternalLink } from "lucide-react";

export default function PortfolioView() {
  const { t, i18n } = useTranslation();
  const isId = (i18n.language || "en").startsWith("id");
  const pdfSrc = isId ? "/Portofolio.pdf" : "/PORTOFOLIO%20English.pdf";
  const fileName = isId ? "Portofolio-Ubay-Dillah-ID.pdf" : "Portfolio-Ubay-Dillah-EN.pdf";

  return (
    <div className="min-h-[calc(100vh-73px)] flex flex-col">
      <section className="border-b border-line bg-white/5 px-6 md:px-10 py-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="label-mono italic text-accent/90">
            {t("portfolio_page.label")}
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-[-0.04em] leading-[0.9] uppercase">
            {t("portfolio_page.title")}
          </h1>
          <p className="text-sm text-white/75 mt-3 max-w-xl">
            {t("portfolio_page.description")}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex border border-line" role="group" aria-label="Document language">
            <button
              type="button"
              onClick={() => i18n.changeLanguage("id")}
              className={`px-3 py-2 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                isId ? "bg-accent text-black font-bold" : "text-white/75 hover:text-accent"
              }`}
            >
              ID · PDF
            </button>
            <button
              type="button"
              onClick={() => i18n.changeLanguage("en")}
              className={`px-3 py-2 font-mono text-[10px] uppercase tracking-wider border-l border-line transition-colors ${
                !isId ? "bg-accent text-black font-bold" : "text-white/75 hover:text-accent"
              }`}
            >
              EN · PDF
            </button>
          </div>

          <a
            href={pdfSrc}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 border border-line font-mono text-[10px] uppercase tracking-wider text-white/85 hover:border-accent hover:text-accent transition-colors"
          >
            {t("portfolio_page.open")}
            <ExternalLink size={12} />
          </a>

          <a
            href={pdfSrc}
            download={fileName}
            className="inline-flex items-center gap-2 px-4 py-2 bg-accent text-black font-mono font-bold text-[10px] uppercase tracking-wider hover:opacity-90 transition-opacity"
          >
            {t("portfolio_page.download")}
            <Download size={12} />
          </a>
        </div>
      </section>

      <section className="flex-1 flex flex-col bg-bg">
        <iframe
          key={pdfSrc}
          src={`${pdfSrc}#view=FitH`}
          title={isId ? "Portofolio PDF (Bahasa Indonesia)" : "Portfolio PDF (English)"}
          className="w-full flex-1 min-h-[75vh] border-0 bg-[#111]"
        />
        <div className="px-6 py-4 border-t border-line flex flex-wrap items-center justify-between gap-4 text-xs text-white/70 font-mono">
          <span>
            {t("portfolio_page.active_file")}: {isId ? "Portofolio.pdf" : "PORTOFOLIO English.pdf"}
          </span>
          <a
            href={pdfSrc}
            download={fileName}
            className="underline hover:text-accent transition-colors"
          >
            {t("portfolio_page.fallback")}
          </a>
        </div>
      </section>
    </div>
  );
}
