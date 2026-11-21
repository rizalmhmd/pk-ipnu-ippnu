import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import PageHeader from '@/Components/Admin/PageHeader';
import SearchBar from '@/Components/Admin/SearchBar';
import Pagination from '@/Components/Pagination';
import {
    Plus,
    Edit,
    Trash2,
    MapPin,
    Clock,
    ClipboardList,
    Users,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useRealtimeUpdates } from '@/Hooks/useRealtimeUpdates';
import { confirmDelete } from '@/Utils/confirmDelete';

const CATEGORY_STYLES = {
    nasional: 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 border-red-200/70 dark:border-red-800',
    organisasi: 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 border-emerald-200/70 dark:border-emerald-800',
    keagamaan: 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 border-blue-200/70 dark:border-blue-800',
    khusus: 'bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 border-amber-200/70 dark:border-amber-800',
};

export default function Index({ agendas, filters = {} }) {
    useRealtimeUpdates('Agenda', 'agendas');
    const [search, setSearch] = useState(filters.search || '');

    const applySearch = (term) => {
        router.get(
            route('admin.agendas.index'),
            term ? { search: term } : {},
            { preserveState: true, preserveScroll: true }
        );
    };

    const handleDelete = (id) => {
        confirmDelete('Apakah Anda yakin ingin menghapus agenda ini?', () => {
            router.delete(route('admin.agendas.destroy', id), {
                preserveScroll: true,
            });
        });
    };

    return (
        <AdminLayout>
            <Head title="Kelola Agenda" />

            <PageHeader
                title="Agenda &"
                accent="Kegiatan"
                subtitle="Manajemen jadwal program kerja dan kegiatan organisasi."
                action={{ label: 'Tambah Agenda', href: route('admin.agendas.create'), icon: Plus }}
            />

            <SearchBar
                value={search}
                onChange={setSearch}
                onSubmit={applySearch}
                onClear={() => {
                    setSearch('');
                    applySearch('');
                }}
                placeholder="Cari nama agenda atau lokasi..."
            />

            <div className="bg-white/85 dark:bg-[#0a1320]/85 backdrop-blur-xl rounded-2xl border border-slate-200/70 dark:border-slate-800/70 shadow-xl shadow-slate-200/40 dark:shadow-none overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50/80 dark:bg-slate-900/60 border-b border-slate-200/70 dark:border-slate-800">
                                <th className="px-6 md:px-8 py-4 text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                                    Waktu &amp; Agenda
                                </th>
                                <th className="px-6 md:px-8 py-4 text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest hidden md:table-cell">
                                    Kategori
                                </th>
                                <th className="px-6 md:px-8 py-4 text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest text-right">
                                    Aksi
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                            {agendas.data.map((agenda) => (
                                <motion.tr
                                    key={agenda.id}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="group hover:bg-slate-50/70 dark:hover:bg-white/[0.02] transition-colors"
                                >
                                    <td className="px-6 md:px-8 py-5">
                                        <div className="flex items-start gap-4 sm:gap-5">
                                            <div className="w-14 h-14 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 flex flex-col items-center justify-center text-emerald-700 dark:text-emerald-400 shrink-0 border border-emerald-200/70 dark:border-emerald-800/50">
                                                <span className="text-base font-black leading-none">
                                                    {new Date(agenda.event_date).getDate()}
                                                </span>
                                                <span className="text-[10px] font-bold uppercase tracking-wider mt-0.5">
                                                    {new Date(agenda.event_date).toLocaleDateString('id-ID', { month: 'short' })}
                                                </span>
                                            </div>
                                            <div className="flex flex-col min-w-0">
                                                <h4 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base truncate mb-1.5 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                                                    {agenda.title}
                                                </h4>
                                                <div className="flex flex-wrap items-center gap-3.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                                                    <span className="inline-flex items-center gap-1.5">
                                                        <Clock size={13} className="text-emerald-600 dark:text-emerald-400" />
                                                        {agenda.event_time ? agenda.event_time.substring(0, 5) : '--:--'} WIB
                                                    </span>
                                                    <span className="inline-flex items-center gap-1.5">
                                                        <MapPin size={13} className="text-emerald-600 dark:text-emerald-400" />
                                                        {agenda.location || 'Lokasi Belum Ditentukan'}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 md:px-8 py-5 hidden md:table-cell">
                                        <span className={`inline-flex px-3 py-1 rounded-full text-[10px] font-extrabold tracking-widest uppercase border ${CATEGORY_STYLES[agenda.category] || CATEGORY_STYLES.organisasi}`}>
                                            {agenda.category}
                                        </span>
                                    </td>
                                    <td className="px-6 md:px-8 py-5">
                                        <div className="flex items-center justify-end gap-2">
                                            {agenda.is_registration_open && (
                                                <Link
                                                    href={route('admin.registrations.index', { agenda_id: agenda.id })}
                                                    className="p-2.5 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 rounded-xl transition-all"
                                                    title="Lihat Pendaftar"
                                                >
                                                    <Users size={17} />
                                                </Link>
                                            )}
                                            <Link
                                                href={route('admin.agendas.edit', agenda.id)}
                                                className="p-2.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-xl transition-all"
                                                title="Edit"
                                            >
                                                <Edit size={17} />
                                            </Link>
                                            <button
                                                type="button"
                                                onClick={() => handleDelete(agenda.id)}
                                                className="p-2.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all"
                                                title="Hapus"
                                            >
                                                <Trash2 size={17} />
                                            </button>
                                        </div>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {agendas.data.length === 0 && (
                    <div className="py-16 px-6 text-center">
                        <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-slate-400 dark:text-slate-500 mx-auto mb-4">
                            <ClipboardList size={32} />
                        </div>
                        <h5 className="text-base font-bold text-slate-700 dark:text-slate-300">
                            {filters.search ? 'Agenda Tidak Ditemukan' : 'Belum Ada Agenda'}
                        </h5>
                        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                            {filters.search
                                ? `Tidak ada agenda yang cocok dengan "${filters.search}".`
                                : 'Mulai rencanakan kegiatan organisasi kedepan.'}
                        </p>
                    </div>
                )}
            </div>

            <Pagination links={agendas.links} compact />
        </AdminLayout>
    );
}
