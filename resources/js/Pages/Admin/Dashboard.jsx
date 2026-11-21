import React from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import {
    Newspaper,
    Image as ImageIcon,
    Users,
    Calendar,
    FileText,
    Quote,
    Activity,
    ChevronRight,
    UserCheck,
    QrCode,
    Clock,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useRealtimeUpdates } from '@/Hooks/useRealtimeUpdates';

const ACTIVITY_ICONS = {
    Newspaper,
    Calendar,
    FileText,
    UserCheck,
};

const ACTIVITY_COLORS = {
    emerald: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400',
    blue: 'bg-sky-50 text-sky-700 dark:bg-sky-950/50 dark:text-sky-400',
    amber: 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400',
};

const ROLE_LABELS = {
    admin: 'Administrator',
    ketua: 'Ketua IPNU/IPPNU',
    departemen: 'Ketua Departemen',
};

export default function Dashboard({ stats, recentActivities }) {
    useRealtimeUpdates(null);
    const { auth } = usePage().props;
    const currentUser = auth?.user;

    const formattedDate = new Intl.DateTimeFormat('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    }).format(new Date());

    // Cohesive 3-tone palette aligned with organization identity
    const allStatCards = [
        { key: 'posts', title: 'Berita', count: stats?.posts, icon: Newspaper, color: 'from-emerald-600 to-teal-600', shadow: 'shadow-emerald-200', href: '/admin/posts' },
        { key: 'articles', title: 'Artikel', count: stats?.articles, icon: FileText, color: 'from-emerald-500 to-emerald-700', shadow: 'shadow-emerald-200', href: '/admin/articles' },
        { key: 'members', title: 'Anggota', count: stats?.members, icon: Users, color: 'from-sky-600 to-blue-700', shadow: 'shadow-sky-200', href: '/admin/members' },
        { key: 'agendas', title: 'Agenda', count: stats?.agendas, icon: Calendar, color: 'from-amber-500 to-orange-600', shadow: 'shadow-amber-200', href: '/admin/agendas' },
        { key: 'registrations', title: 'Pendaftar', count: stats?.registrations, icon: UserCheck, color: 'from-amber-600 to-orange-700', shadow: 'shadow-amber-200', href: '/admin/registrations' },
        { key: 'galleries', title: 'Galeri', count: stats?.galleries, icon: ImageIcon, color: 'from-teal-600 to-cyan-700', shadow: 'shadow-teal-200', href: '/admin/galleries' },
        { key: 'quotes', title: 'Quotes', count: stats?.quotes, icon: Quote, color: 'from-emerald-600 to-green-700', shadow: 'shadow-emerald-200', href: '/admin/quotes' },
        { key: 'statistics', title: 'Statistik', count: stats?.statistics, icon: Activity, color: 'from-slate-600 to-slate-800', shadow: 'shadow-slate-200', href: '/admin/statistics' },
    ];

    const statCards = allStatCards.filter((card) => card.count !== undefined);

    const gridCols = {
        1: 'xl:grid-cols-1',
        2: 'xl:grid-cols-2',
        3: 'xl:grid-cols-3',
        4: 'xl:grid-cols-4',
        5: 'xl:grid-cols-5',
        6: 'xl:grid-cols-3',
        7: 'xl:grid-cols-4',
        8: 'xl:grid-cols-4',
    }[statCards.length] || 'xl:grid-cols-4';

    const shortcuts = [];
    if (stats?.posts !== undefined) shortcuts.push({ title: 'Post Berita', href: '/admin/posts/create', icon: Newspaper });
    if (stats?.articles !== undefined) shortcuts.push({ title: 'Buat Artikel', href: '/admin/articles/create', icon: FileText });
    if (stats?.agendas !== undefined) shortcuts.push({ title: 'Agenda Baru', href: '/admin/agendas/create', icon: Calendar });
    if (stats?.galleries !== undefined) shortcuts.push({ title: 'Upload Galeri', href: '/admin/galleries/create', icon: ImageIcon });
    if (stats?.members !== undefined && stats?.posts === undefined) {
        shortcuts.push({ title: 'Tambah Anggota', href: '/admin/members/create', icon: Users });
        shortcuts.push({ title: 'Scan Presensi', href: '/admin/attendance', icon: QrCode });
    }
    if (stats?.quotes !== undefined) shortcuts.push({ title: 'Tambah Quote', href: '/admin/quotes/create', icon: Quote });

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.06 },
        },
    };

    const item = {
        hidden: { opacity: 0, y: 16 },
        show: { opacity: 1, y: 0 },
    };

    return (
        <AdminLayout>
            <Head title="Dashboard" />

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-8 md:mb-10">
                <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}>
                    <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight mb-1.5 tracking-tight">
                        Dashboard <span className="text-emerald-600 dark:text-emerald-400">Overview</span>
                    </h1>
                    <p className="text-xs md:text-sm text-slate-600 dark:text-slate-300 font-medium tracking-wide">
                        Monitoring performa dan aktivitas platform Anda secara real-time.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex items-center gap-3.5 px-4 md:px-5 py-3 bg-white/80 dark:bg-[#0a1320]/85 backdrop-blur-xl rounded-2xl border border-slate-200/70 dark:border-slate-800/70 shadow-lg shadow-slate-200/40 dark:shadow-none"
                >
                    <div className="w-10 h-10 md:w-11 md:h-11 bg-emerald-50 dark:bg-emerald-950/50 rounded-xl flex items-center justify-center text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 shrink-0">
                        <Clock size={19} />
                    </div>
                    <div className="min-w-0">
                        <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider leading-none mb-1 truncate">
                            {formattedDate}
                        </p>
                        <div className="flex items-center gap-2">
                            <span className="w-2 h-2 bg-emerald-500 rounded-full shrink-0" />
                            <p className="text-xs md:text-sm font-bold text-slate-800 dark:text-slate-200 truncate">
                                {currentUser?.name || 'Admin'} &bull;{' '}
                                <span className="text-emerald-700 dark:text-emerald-400">
                                    {ROLE_LABELS[currentUser?.role] || 'Administrator'}
                                </span>
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Stats Grid */}
            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className={`grid grid-cols-2 lg:grid-cols-4 ${gridCols} gap-3 sm:gap-4 lg:gap-5 mb-8 sm:mb-10`}
            >
                {statCards.map((card) => (
                    <motion.div
                        key={card.key}
                        variants={item}
                        whileHover={{ y: -3, transition: { duration: 0.15 } }}
                        className="group relative"
                    >
                        <Link
                            href={card.href}
                            className="block h-full bg-white/85 dark:bg-[#0a1320]/85 backdrop-blur-xl rounded-2xl p-4 sm:p-5 shadow-lg shadow-slate-200/40 dark:shadow-xl dark:shadow-black/30 border border-slate-200/70 dark:border-slate-800/70 hover:border-emerald-500/50 dark:hover:border-emerald-500/40 relative overflow-hidden transition-all duration-300"
                        >
                            <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${card.color} opacity-0 group-hover:opacity-10 transition-opacity rounded-bl-full pointer-events-none`} />

                            <div className="flex items-center justify-between gap-3 sm:gap-4 relative z-10">
                                <div className={`w-11 h-11 sm:w-13 sm:h-13 rounded-xl sm:rounded-2xl bg-gradient-to-br ${card.color} text-white flex items-center justify-center shrink-0 shadow-md ${card.shadow}/40 group-hover:scale-105 transition-transform duration-300`}>
                                    <card.icon size={21} className="sm:w-6 sm:h-6" />
                                </div>

                                <div className="flex-1 min-w-0">
                                    <p className="text-[11px] sm:text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider truncate mb-0.5">
                                        {card.title}
                                    </p>
                                    <h3 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 dark:text-white leading-none">
                                        {card.count}
                                    </h3>
                                </div>

                                <div className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 dark:text-slate-500 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all shrink-0">
                                    <ChevronRight size={16} />
                                </div>
                            </div>
                        </Link>
                    </motion.div>
                ))}
            </motion.div>

            {/* Bottom Section */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
                {/* Recent Activity */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 }}
                    className="lg:col-span-8 bg-white/85 dark:bg-[#0a1320]/85 backdrop-blur-xl rounded-2xl shadow-xl shadow-slate-200/40 dark:shadow-none border border-slate-200/70 dark:border-slate-800/70 overflow-hidden"
                >
                    <div className="px-6 md:px-8 py-5 md:py-6 border-b border-slate-100 dark:border-slate-800/70 flex justify-between items-center">
                        <div className="flex items-center gap-3.5">
                            <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 rounded-xl">
                                <Activity size={18} />
                            </div>
                            <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white">
                                Aktivitas Terakhir
                            </h3>
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest px-3 py-1 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200/70 dark:border-emerald-500/30 rounded-full">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            Live
                        </span>
                    </div>

                    <div className="p-6 md:p-8">
                        {recentActivities && recentActivities.length > 0 ? (
                            <div className="space-y-5">
                                {recentActivities.map((activity, idx) => {
                                    const IconComponent = ACTIVITY_ICONS[activity.icon] || Activity;
                                    const badgeClass = ACTIVITY_COLORS[activity.color] || ACTIVITY_COLORS.emerald;
                                    const isLast = idx === recentActivities.length - 1;

                                    return (
                                        <motion.div
                                            key={`${activity.type}-${idx}`}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.3 + idx * 0.06 }}
                                            className={isLast ? '' : 'border-b border-slate-100 dark:border-slate-800/60 pb-5'}
                                        >
                                            <Link
                                                href={activity.href || '/admin/dashboard'}
                                                className="flex gap-4 sm:gap-5 items-center group rounded-xl p-1.5 -m-1.5 hover:bg-slate-50/80 dark:hover:bg-white/[0.03] transition-colors"
                                            >
                                                <div className={`w-12 h-12 sm:w-13 sm:h-13 rounded-xl ${badgeClass} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform`}>
                                                    <IconComponent size={20} />
                                                </div>

                                                <div className="flex-1 min-w-0">
                                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-3 mb-1.5">
                                                        <h5 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors truncate">
                                                            {activity.title}
                                                        </h5>
                                                        <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 shrink-0">
                                                            {activity.time}
                                                        </span>
                                                    </div>

                                                    <div className="flex flex-wrap items-center gap-2">
                                                        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${badgeClass}`}>
                                                            {activity.type}
                                                        </span>
                                                        <span className="text-slate-300 dark:text-slate-600 font-bold">&bull;</span>
                                                        <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold leading-none">
                                                            Oleh {activity.user}
                                                        </p>
                                                    </div>
                                                </div>

                                                <ChevronRight
                                                    size={16}
                                                    className="text-slate-300 dark:text-slate-600 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all shrink-0 hidden sm:block"
                                                />
                                            </Link>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        ) : (
                            <div className="text-center py-16 bg-slate-50/80 dark:bg-slate-900/40 rounded-xl border border-dashed border-slate-200 dark:border-slate-800/70">
                                <div className="w-16 h-16 bg-white dark:bg-[#0a1320] rounded-xl flex items-center justify-center text-slate-400 dark:text-slate-500 mx-auto mb-4 shadow-sm border border-slate-200/70 dark:border-slate-800/70">
                                    <Activity size={32} />
                                </div>
                                <h4 className="text-base font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                                    Belum Ada Aktivitas
                                </h4>
                                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-1.5">
                                    Sistem akan menampilkan entri terbaru secara otomatis.
                                </p>
                            </div>
                        )}
                    </div>
                </motion.div>

                {/* Quick Shortcuts */}
                <motion.div
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.35 }}
                    className="lg:col-span-4 space-y-6 lg:space-y-8"
                >
                    <div className="bg-emerald-600 dark:bg-gradient-to-br dark:from-emerald-950/90 dark:via-[#064e3b]/90 dark:to-[#032e23] dark:border dark:border-emerald-500/30 p-6 md:p-8 rounded-2xl text-white shadow-2xl shadow-emerald-900/20 dark:shadow-xl dark:shadow-emerald-950/40 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-36 h-36 bg-white/10 rounded-full -mr-16 -mt-16 blur-3xl pointer-events-none" />
                        <div className="relative z-10">
                            <h4 className="text-xl md:text-2xl font-black mb-2.5 leading-tight">
                                Mulai Kelola<br />Konten Hari Ini
                            </h4>
                            <p className="text-emerald-50/90 text-xs md:text-sm font-medium leading-relaxed mb-6">
                                Gunakan pintasan di bawah untuk mengakses tugas utama dengan cepat.
                            </p>

                            <div className="grid grid-cols-2 gap-3">
                                {shortcuts.map((shortcut, idx) => {
                                    const isOddLast = shortcuts.length % 2 === 1 && idx === shortcuts.length - 1;
                                    return (
                                        <Link
                                            key={shortcut.href}
                                            href={shortcut.href}
                                            className={`p-3.5 bg-white/10 dark:bg-white/5 backdrop-blur-md border border-white/20 dark:border-white/10 rounded-xl flex flex-col items-center justify-center gap-2 hover:bg-white/20 dark:hover:bg-white/10 transition-all group ${
                                                isOddLast ? 'col-span-2' : ''
                                            }`}
                                        >
                                            <shortcut.icon size={19} className="group-hover:scale-110 transition-transform" />
                                            <span className="text-[10px] font-bold uppercase tracking-wider text-center leading-tight">
                                                {shortcut.title}
                                            </span>
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    <div className="bg-white/85 dark:bg-[#0a1320]/85 backdrop-blur-xl p-6 md:p-8 rounded-2xl border border-slate-200/70 dark:border-slate-800/70 shadow-xl shadow-slate-200/40 dark:shadow-none">
                        <h4 className="text-sm font-black text-slate-900 dark:text-white mb-4 uppercase tracking-widest">
                            Inspirasi Harian
                        </h4>
                        <div className="relative p-5 bg-slate-50 dark:bg-slate-900/50 rounded-xl italic text-slate-600 dark:text-slate-300 font-serif leading-relaxed border border-slate-200/60 dark:border-slate-800/60">
                            <span className="absolute -top-3 left-3 text-5xl text-emerald-200 dark:text-emerald-900/50 not-italic select-none">
                                &ldquo;
                            </span>
                            <p className="relative z-10 text-sm md:text-[15px]">
                                Tingkatkan kualitas organisasi dengan literasi dan penyebaran informasi yang positif dan konsisten.
                            </p>
                            <div className="mt-4 font-sans not-italic text-[10px] font-black uppercase tracking-[0.2em] text-emerald-700 dark:text-emerald-400">
                                PKPT IPNU IPPNU
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </AdminLayout>
    );
}
