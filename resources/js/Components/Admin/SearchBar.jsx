import React from 'react';
import { Search, X } from 'lucide-react';

export default function SearchBar({
    value,
    onChange,
    onSubmit,
    onClear,
    placeholder = 'Cari data...',
    children,
}) {
    return (
        <div className="bg-white/85 dark:bg-[#0a1320]/85 backdrop-blur-xl rounded-2xl border border-slate-200/70 dark:border-slate-800/70 p-3.5 sm:p-4 mb-6 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        onSubmit(value);
                    }}
                    className="flex-1 flex items-center gap-2"
                >
                    <div className="relative flex-1">
                        <Search
                            size={17}
                            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                        />
                        <input
                            type="text"
                            value={value}
                            onChange={(e) => onChange(e.target.value)}
                            placeholder={placeholder}
                            className="w-full pl-10 pr-9 py-2.5 bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-700/80 rounded-xl text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 transition-colors"
                        />
                        {value && (
                            <button
                                type="button"
                                onClick={onClear}
                                aria-label="Bersihkan pencarian"
                                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                            >
                                <X size={15} />
                            </button>
                        )}
                    </div>
                    <button
                        type="submit"
                        className="px-4 py-2.5 bg-slate-900 dark:bg-emerald-600 hover:bg-emerald-600 dark:hover:bg-emerald-700 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-colors shrink-0"
                    >
                        Cari
                    </button>
                </form>

                {children && (
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {children}
                    </div>
                )}
            </div>
        </div>
    );
}
