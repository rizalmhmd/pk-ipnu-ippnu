import React from 'react';
import { motion } from 'framer-motion';
import { Link } from '@inertiajs/react';

export default function ElegantHero({
    title,
    description,
    subtitle,
    bgImage,
    primaryCta = { label: 'Lihat Kegiatan', href: '/kegiatan' },
    secondaryCta = { label: 'Tentang Kami', href: '/profil/visi-misi' },
    scrollTargetId,
}) {
    return (
        <section className="relative min-h-[100svh] flex items-center overflow-hidden bg-slate-950 pt-28 pb-20 md:pt-36 md:pb-24">
            {/* Background Image with Layered Dark Overlays */}
            <div className="absolute inset-0 z-0">
                <img
                    src={bgImage || 'https://images.unsplash.com/photo-1541339907198-e08756ebafe3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80'}
                    alt=""
                    aria-hidden="true"
                    className="w-full h-full object-cover opacity-55"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/20 to-slate-950/85" />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/70 to-emerald-950/15" />
            </div>

            <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                    className="max-w-3xl"
                >
                    {subtitle && (
                        <div className="flex items-center gap-4 mb-5">
                            <div className="w-8 h-[2px] bg-emerald-500" />
                            <span className="text-emerald-400 font-black uppercase tracking-[0.4em] text-[10px] md:text-xs">
                                {subtitle}
                            </span>
                        </div>
                    )}

                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white font-serif mb-6 leading-[1.12] tracking-tight">
                        {title}
                    </h1>

                    <div className="w-20 h-1.5 bg-emerald-600 mb-7 rounded-full shadow-[0_0_20px_rgba(5,150,105,0.5)]" />

                    {description && (
                        <p className="text-base sm:text-lg md:text-xl text-slate-200/90 leading-relaxed font-medium max-w-2xl border-l-4 border-emerald-500/30 pl-5 sm:pl-6 py-1.5 mb-9">
                            {description}
                        </p>
                    )}

                    {(primaryCta || secondaryCta) && (
                        <div className="flex flex-wrap items-center gap-4">
                            {primaryCta && (
                                <Link
                                    href={primaryCta.href}
                                    className="inline-flex items-center gap-3 px-7 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-sm sm:text-base transition-all shadow-lg shadow-emerald-900/40 hover:-translate-y-0.5 group"
                                >
                                    <span>{primaryCta.label}</span>
                                    <i className="fas fa-arrow-right text-xs group-hover:translate-x-1 transition-transform" />
                                </Link>
                            )}
                            {secondaryCta && (
                                <Link
                                    href={secondaryCta.href}
                                    className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/25 backdrop-blur-sm rounded-xl font-bold text-sm sm:text-base transition-all hover:-translate-y-0.5"
                                >
                                    <span>{secondaryCta.label}</span>
                                </Link>
                            )}
                        </div>
                    )}
                </motion.div>
            </div>

            {/* Scroll Down Indicator */}
            {scrollTargetId && (
                <a
                    href={`#${scrollTargetId}`}
                    aria-label="Gulir ke konten utama"
                    className="hidden sm:flex flex-col items-center gap-2 absolute bottom-6 left-1/2 -translate-x-1/2 z-20 text-white/60 hover:text-emerald-300 transition-colors group"
                >
                    <span className="text-[10px] font-bold uppercase tracking-[0.25em]">Gulir</span>
                    <motion.i
                        animate={{ y: [0, 5, 0] }}
                        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                        className="fas fa-chevron-down text-xs text-emerald-400"
                    />
                </a>
            )}
        </section>
    );
}
