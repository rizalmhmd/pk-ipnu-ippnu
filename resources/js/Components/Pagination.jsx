import React from 'react';
import { Link } from '@inertiajs/react';

export default function Pagination({ links, compact = false }) {
    if (!links || links.length <= 3) return null;

    const btnSize = compact ? 'w-9 h-9 md:w-10 md:h-10 text-xs' : 'w-10 h-10 md:w-12 md:h-12 text-sm';

    return (
        <div className={`${compact ? 'mt-6' : 'mt-20'} flex flex-wrap justify-center gap-2`}>
            {links.map((link, idx) => {
                if (link.url === null) {
                    return (
                        <span
                            key={idx}
                            className={`${btnSize} flex items-center justify-center rounded-xl bg-slate-50 dark:bg-slate-900/50 text-slate-400 dark:text-slate-600 cursor-not-allowed border border-slate-200/70 dark:border-slate-800`}
                            dangerouslySetInnerHTML={{ __html: link.label }}
                        />
                    );
                }

                return (
                    <Link
                        key={idx}
                        href={link.url}
                        className={`${btnSize} flex items-center justify-center rounded-xl border transition-all duration-200 font-bold ${
                            link.active
                                ? 'bg-emerald-600 border-emerald-500 text-white shadow-md shadow-emerald-600/25'
                                : 'bg-white/90 dark:bg-[#0a1320]/85 border-slate-200/80 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-emerald-300 dark:hover:border-emerald-500/40 hover:text-emerald-600 dark:hover:text-emerald-400'
                        }`}
                        dangerouslySetInnerHTML={{ __html: link.label }}
                    />
                );
            })}
        </div>
    );
}
