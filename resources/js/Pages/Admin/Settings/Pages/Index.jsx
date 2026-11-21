import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import PageHeader from '@/Components/Admin/PageHeader';
import {
    Layout,
    Home,
    Info,
    Image as ImageIcon,
    Calendar,
    ChevronRight,
    Search,
} from 'lucide-react';
import { motion } from 'framer-motion';

const PAGE_ICONS = {
    home: Home,
    profile: Info,
    news: Search,
    articles: Layout,
    gallery: ImageIcon,
    agenda: Calendar,
    home_greeting: Home,
    home_agenda: Calendar,
};

const PAGE_LABELS = {
    home: 'Beranda',
    profile: 'Profil / Tentang',
    news: 'Berita & Warta',
    articles: 'Artikel & Opini',
    gallery: 'Galeri Foto',
    agenda: 'Agenda & Kegiatan',
    home_greeting: 'Beranda: Sambutan',
    home_agenda: 'Beranda: Agenda',
};

export default function Index({ settings }) {
    return (
        <AdminLayout>
            <Head title="Pengaturan Halaman" />

            <PageHeader
                title="Manajemen"
                accent="Halaman"
                subtitle="Atur konten dinamis, hero section, dan metadata tiap halaman publik."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {settings.map((page, idx) => {
                    const Icon = PAGE_ICONS[page.page_name] || Layout;
                    return (
                        <motion.div
                            key={page.id}
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            className="bg-white/85 dark:bg-[#0a1320]/85 backdrop-blur-xl rounded-2xl border border-slate-200/70 dark:border-slate-800/70 shadow-xl shadow-slate-200/40 dark:shadow-none p-7 relative group overflow-hidden flex flex-col h-full hover:border-emerald-500/40 transition-all"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full -mr-16 -mt-16 group-hover:bg-emerald-500/10 transition-colors pointer-events-none" />

                            <div className="relative z-10 flex flex-col h-full">
                                <div className="mb-6 p-3.5 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 rounded-xl w-fit border border-emerald-500/20 group-hover:scale-105 transition-transform duration-300">
                                    <Icon size={24} />
                                </div>

                                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mb-1 tracking-tight leading-tight">
                                    {PAGE_LABELS[page.page_name] || page.page_name}
                                </h3>
                                <p className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400 mb-6">
                                    /{page.page_name}
                                </p>

                                <div className="space-y-3 mb-auto pb-6">
                                    <div className="flex items-center justify-between text-xs font-bold">
                                        <span className="text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[11px]">
                                            Hero Title
                                        </span>
                                        <span className={page.hero_title ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400 dark:text-slate-500'}>
                                            {page.hero_title ? 'Tersedia' : 'Kosong'}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between text-xs font-bold">
                                        <span className="text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[11px]">
                                            Banner
                                        </span>
                                        <span className={page.hero_image ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400 dark:text-slate-500'}>
                                            {page.hero_image ? 'Tersedia' : 'Kosong'}
                                        </span>
                                    </div>
                                </div>

                                <Link
                                    href={route('admin.page-settings.edit', page.id)}
                                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs uppercase tracking-wider shadow-md shadow-emerald-600/20 hover:shadow-lg transition-all"
                                >
                                    Konfigurasi
                                    <ChevronRight size={14} />
                                </Link>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </AdminLayout>
    );
}
