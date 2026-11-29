import React from 'react';
import { motion } from 'framer-motion';
import { Link } from '@inertiajs/react';

export default function ArticleCard({ article, idx }) {
    const detailHref = `/artikel/${article.slug}`;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.05 }}
            className="bg-white rounded-lg shadow-lg shadow-slate-200/50 overflow-hidden border border-slate-100 group hover:shadow-2xl hover:shadow-emerald-900/10 transition-all duration-500 flex flex-col h-full"
        >
            <Link href={detailHref} className="relative h-28 sm:h-56 overflow-hidden block">
                {article.image_url ? (
                    <img
                        src={article.image_url}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        alt={article.title}
                    />
                ) : (
                    <div className="w-full h-full bg-gradient-to-br from-emerald-800 to-blue-900 flex flex-col items-center justify-center text-white/20">
                        <i className="fas fa-file-alt text-3xl sm:text-6xl group-hover:scale-110 transition-transform duration-700"></i>
                    </div>
                )}
                <div className="absolute top-2 left-2 sm:top-4 sm:left-4">
                    <span className="px-2 py-0.5 sm:px-3 sm:py-1 bg-emerald-600/90 backdrop-blur-md text-white text-[8px] sm:text-[10px] font-black uppercase tracking-widest rounded-md shadow-lg border border-white/20">
                        Artikel
                    </span>
                </div>
            </Link>

            <div className="p-3 sm:p-6 flex flex-col flex-grow">
                <div className="flex flex-wrap items-center gap-x-2 sm:gap-x-3 gap-y-0.5 sm:gap-y-1 text-slate-400 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider sm:tracking-widest mb-1.5 sm:mb-3">
                    <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
                        <i className="far fa-calendar-alt text-emerald-500"></i>
                        {new Date(article.published_at || article.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </div>
                    <span className="hidden sm:inline-block w-1 h-1 bg-slate-200 rounded-full"></span>
                    <div className="flex items-center gap-1 sm:gap-1.5 min-w-0">
                        <i className="far fa-user text-emerald-500 shrink-0"></i>
                        <span className="truncate">{article.author || 'Admin'}</span>
                    </div>
                </div>
                <Link href={detailHref} className="block mb-2.5 sm:mb-4">
                    <h3 className="text-xs sm:text-lg font-bold text-slate-800 font-serif line-clamp-2 leading-snug sm:leading-tight group-hover:text-emerald-700 transition-colors">
                        {article.title}
                    </h3>
                </Link>
                <Link
                    href={detailHref}
                    className="inline-flex items-center gap-1.5 sm:gap-2 text-emerald-600 font-bold text-[10px] sm:text-xs group/btn mt-auto"
                >
                    Baca Selengkapnya
                    <i className="fas fa-arrow-right text-[9px] sm:text-[10px] group-hover/btn:translate-x-1 transition-transform"></i>
                </Link>
            </div>
        </motion.div>
    );
}
