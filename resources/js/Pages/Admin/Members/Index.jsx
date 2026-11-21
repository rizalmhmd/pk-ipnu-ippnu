import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import PageHeader from '@/Components/Admin/PageHeader';
import SearchBar from '@/Components/Admin/SearchBar';
import Pagination from '@/Components/Pagination';
import {
    Edit,
    Trash2,
    User,
    UserPlus,
    Instagram,
    Users,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useRealtimeUpdates } from '@/Hooks/useRealtimeUpdates';
import { confirmDelete } from '@/Utils/confirmDelete';

const TYPE_FILTERS = [
    { key: '', label: 'Semua' },
    { key: 'ipnu', label: 'IPNU' },
    { key: 'ippnu', label: 'IPPNU' },
];

export default function Index({ members, filters = {} }) {
    useRealtimeUpdates('Member', 'members');
    const [search, setSearch] = useState(filters.search || '');
    const activeType = filters.type || '';

    const applyFilters = (nextSearch, nextType) => {
        const params = {};
        if (nextSearch) params.search = nextSearch;
        if (nextType) params.type = nextType;
        router.get(route('admin.members.index'), params, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const handleDelete = (id) => {
        confirmDelete('Apakah Anda yakin ingin menghapus data anggota ini?', () => {
            router.delete(route('admin.members.destroy', id), {
                preserveScroll: true,
            });
        });
    };

    return (
        <AdminLayout>
            <Head title="Kelola Anggota" />

            <PageHeader
                title="Kelola"
                accent="Anggota"
                subtitle="Manajemen data personalia kepengurusan PKPT IPNU IPPNU."
                action={{ label: 'Tambah Anggota', href: route('admin.members.create'), icon: UserPlus }}
            />

            <SearchBar
                value={search}
                onChange={setSearch}
                onSubmit={(term) => applyFilters(term, activeType)}
                onClear={() => {
                    setSearch('');
                    applyFilters('', activeType);
                }}
                placeholder="Cari nama, jabatan, atau departemen..."
            >
                <div className="inline-flex p-1 bg-slate-100 dark:bg-slate-900 rounded-xl border border-slate-200/70 dark:border-slate-800">
                    {TYPE_FILTERS.map((opt) => (
                        <button
                            key={opt.key || 'all'}
                            type="button"
                            onClick={() => applyFilters(search, opt.key)}
                            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                                activeType === opt.key
                                    ? 'bg-white dark:bg-slate-800 text-emerald-700 dark:text-emerald-400 shadow-sm'
                                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                            }`}
                        >
                            {opt.label}
                        </button>
                    ))}
                </div>
            </SearchBar>

            <div className="bg-white/85 dark:bg-[#0a1320]/85 backdrop-blur-xl rounded-2xl border border-slate-200/70 dark:border-slate-800/70 shadow-xl shadow-slate-200/40 dark:shadow-none overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50/80 dark:bg-slate-900/60 border-b border-slate-200/70 dark:border-slate-800">
                                <th className="px-6 md:px-8 py-4 text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                                    Profil &amp; Jabatan
                                </th>
                                <th className="px-6 md:px-8 py-4 text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest hidden md:table-cell text-center">
                                    Organisasi
                                </th>
                                <th className="px-6 md:px-8 py-4 text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest text-right">
                                    Aksi
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                            {members.data.map((member) => {
                                const igHandle = (member.instagram || '').replace(/^@/, '').trim();
                                return (
                                    <motion.tr
                                        key={member.id}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="group hover:bg-slate-50/70 dark:hover:bg-white/[0.02] transition-colors"
                                    >
                                        <td className="px-6 md:px-8 py-5">
                                            <div className="flex items-center gap-4 sm:gap-5">
                                                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden shrink-0 border border-slate-200/70 dark:border-slate-800 shadow-sm relative group/photo">
                                                    {member.photo ? (
                                                        <img
                                                            src={member.photo_url}
                                                            className="w-full h-full object-cover group-hover/photo:scale-105 transition-transform duration-500"
                                                            alt={member.name}
                                                        />
                                                    ) : (
                                                        <div className="w-full h-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 dark:text-slate-600">
                                                            <User size={22} />
                                                        </div>
                                                    )}
                                                    {igHandle && (
                                                        <a
                                                            href={`https://instagram.com/${igHandle}`}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            aria-label={`Instagram ${member.name}`}
                                                            className="absolute bottom-1 right-1 w-5 h-5 bg-gradient-to-tr from-purple-500 to-pink-500 rounded-md flex items-center justify-center text-white opacity-90 sm:scale-0 sm:group-hover/photo:scale-100 transition-transform duration-200"
                                                        >
                                                            <Instagram size={10} />
                                                        </a>
                                                    )}
                                                </div>
                                                <div className="flex flex-col min-w-0">
                                                    <h4 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base truncate mb-1">
                                                        {member.name}
                                                    </h4>
                                                    <div className="flex flex-wrap items-center gap-2 text-xs">
                                                        <span className="font-bold text-emerald-700 dark:text-emerald-400">
                                                            {member.position}
                                                        </span>
                                                        {member.department && (
                                                            <>
                                                                <span className="text-slate-300 dark:text-slate-600">&bull;</span>
                                                                <span className="text-slate-500 dark:text-slate-400 font-medium">
                                                                    {member.department}
                                                                </span>
                                                            </>
                                                        )}
                                                        <span className="text-slate-300 dark:text-slate-600">&bull;</span>
                                                        <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 font-mono">
                                                            Urutan: {member.order || 0}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 md:px-8 py-5 hidden md:table-cell text-center">
                                            <span
                                                className={`inline-flex px-3 py-1 rounded-full text-[10px] font-extrabold tracking-widest uppercase border ${
                                                    member.type === 'ipnu'
                                                        ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border-emerald-200/70 dark:border-emerald-800'
                                                        : 'bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-400 border-blue-200/70 dark:border-blue-800'
                                                }`}
                                            >
                                                {member.type}
                                            </span>
                                        </td>
                                        <td className="px-6 md:px-8 py-5">
                                            <div className="flex items-center justify-end gap-2">
                                                <Link
                                                    href={route('admin.members.edit', member.id)}
                                                    className="p-2.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-xl transition-all"
                                                    title="Edit"
                                                >
                                                    <Edit size={17} />
                                                </Link>
                                                <button
                                                    type="button"
                                                    onClick={() => handleDelete(member.id)}
                                                    className="p-2.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all"
                                                    title="Hapus"
                                                >
                                                    <Trash2 size={17} />
                                                </button>
                                            </div>
                                        </td>
                                    </motion.tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>

                {members.data.length === 0 && (
                    <div className="py-16 px-6 text-center">
                        <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-slate-400 dark:text-slate-500 mx-auto mb-4">
                            <Users size={32} />
                        </div>
                        <h5 className="text-base font-bold text-slate-700 dark:text-slate-300">
                            {filters.search || filters.type ? 'Anggota Tidak Ditemukan' : 'Belum Ada Anggota'}
                        </h5>
                        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                            {filters.search || filters.type
                                ? 'Coba ubah kata kunci pencarian atau filter organisasi.'
                                : 'Input data kepengurusan pertama Anda sekarang.'}
                        </p>
                    </div>
                )}
            </div>

            <Pagination links={members.links} compact />
        </AdminLayout>
    );
}
