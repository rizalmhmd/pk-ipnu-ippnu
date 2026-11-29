import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePage } from '@inertiajs/react';

export default function QuotesSection({ quotes, fallbackBgImage }) {
    const { activeQuotes } = usePage().props;
    const quotesToDisplay = quotes?.length > 0 ? quotes : (activeQuotes?.length > 0 ? activeQuotes : []);
    const [currentQuote, setCurrentQuote] = useState(0);

    const totalQuotes = quotesToDisplay.length;
    const safeIndex = totalQuotes > 0 ? currentQuote % totalQuotes : 0;

    useEffect(() => {
        if (totalQuotes <= 1) {
            return undefined;
        }

        const timer = setTimeout(() => {
            setCurrentQuote((prev) => (prev + 1) % totalQuotes);
        }, 8000);

        return () => clearTimeout(timer);
    }, [safeIndex, totalQuotes]);

    if (totalQuotes === 0) {
        return null;
    }

    const activeItem = quotesToDisplay[safeIndex];
    const activeBgImage = activeItem?.image_url || fallbackBgImage;

    return (
        <section
            aria-label="Dawuh dan Kutipan Tokoh"
            className="relative min-h-[440px] md:min-h-[520px] w-full overflow-hidden flex flex-col justify-between bg-slate-950 pt-16 pb-8 md:pt-24 md:pb-10"
        >
            {/* Background Image with Cross-fade */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={activeItem?.image ? `quote-bg-${activeItem.image}` : `quote-fallback-${activeBgImage || 'none'}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.9, ease: 'easeOut' }}
                    className="absolute inset-0 z-0"
                >
                    {activeBgImage && (
                        <img
                            src={activeBgImage}
                            loading="lazy"
                            decoding="async"
                            alt=""
                            aria-hidden="true"
                            className="w-full h-full object-cover brightness-[0.35]"
                        />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-b from-slate-950/85 via-emerald-950/60 to-slate-950/90" />
                </motion.div>
            </AnimatePresence>

            {/* Centered Quote Content */}
            <div className="container mx-auto px-6 sm:px-10 relative z-20 flex-1 flex flex-col items-center justify-center text-center">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-6 h-[2px] bg-emerald-500" />
                    <span className="text-emerald-400 text-[10px] md:text-xs font-black uppercase tracking-[0.35em]">
                        Dawuh & Kutipan
                    </span>
                    <div className="w-6 h-[2px] bg-emerald-500" />
                </div>

                <AnimatePresence mode="wait">
                    <motion.figure
                        key={`quote-slide-${activeItem?.id ?? safeIndex}`}
                        initial={{ y: 16, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -16, opacity: 0 }}
                        transition={{ duration: 0.5, ease: 'easeOut' }}
                        className="max-w-4xl flex flex-col items-center"
                    >
                        <i className="fas fa-quote-left text-emerald-400/40 text-2xl md:text-4xl mb-5" aria-hidden="true" />

                        <blockquote className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-medium text-white mb-6 leading-relaxed font-serif italic max-w-4xl drop-shadow-xl">
                            {activeItem.content}
                        </blockquote>

                        {activeItem.author && (
                            <figcaption className="text-emerald-100/80 font-bold uppercase tracking-[0.25em] text-xs sm:text-sm">
                                — {activeItem.author}
                            </figcaption>
                        )}
                    </motion.figure>
                </AnimatePresence>
            </div>

            {/* Bottom Indicators inside Flex Flow */}
            {totalQuotes > 1 && (
                <div className="mt-12 md:mt-16 relative z-20 px-6 md:px-12 w-full">
                    <div className="flex flex-wrap justify-center gap-4 md:gap-8 max-w-6xl mx-auto">
                        {quotesToDisplay.map((quote, idx) => {
                            const isActive = idx === safeIndex;
                            return (
                                <button
                                    key={quote.id ?? idx}
                                    type="button"
                                    onClick={() => setCurrentQuote(idx)}
                                    aria-label={`Tampilkan kutipan ${quote.author || idx + 1}`}
                                    aria-current={isActive ? 'true' : undefined}
                                    className="w-[calc(50%-0.5rem)] sm:w-44 md:w-48 lg:w-52 group text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded"
                                >
                                    <div className="flex items-center gap-2 mb-2">
                                        <span
                                            className={`w-1.5 md:w-2 h-1.5 md:h-2 rounded-full shrink-0 transition-colors duration-300 ${
                                                isActive
                                                    ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]'
                                                    : 'bg-white/30 group-hover:bg-white/50'
                                            }`}
                                        />
                                        <span
                                            title={quote.author || `Quote ${idx + 1}`}
                                            className={`text-[10px] md:text-xs font-bold uppercase tracking-widest truncate transition-colors duration-300 ${
                                                isActive ? 'text-white' : 'text-white/45 group-hover:text-white/70'
                                            }`}
                                        >
                                            {quote.author || `Quote ${idx + 1}`}
                                        </span>
                                    </div>
                                    <div className="relative h-px md:h-0.5 bg-white/15 w-full overflow-hidden">
                                        {isActive && (
                                            <motion.div
                                                key={`quote-progress-${safeIndex}`}
                                                initial={{ scaleX: 0 }}
                                                animate={{ scaleX: 1 }}
                                                transition={{ duration: 8, ease: 'linear' }}
                                                className="absolute inset-0 bg-emerald-500 origin-left"
                                            />
                                        )}
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}
        </section>
    );
}
