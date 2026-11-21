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
    Eye,
    FileText,
    Calendar,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useRealtimeUpdates } from '@/Hooks/useRealtimeUpdates';
import { confirmDelete } from '@/Utils/confirmDelete';

export default function Index({ articles, filters = {} }) {
    useRealtimeUpdates('Article', 'articles');
    const [search, setSearch] = useState(filters.search || '');

    const applySearch = (term) => {
        router.get(
            route('admin.articles.index'),
            term ? { search: term } : {},
            { preserveState: true, preserveScroll: true }
        );
    };

    const handleDelete = (id) => {
        confirmDelete('Apakah Anda yakin ingin menghapus artikel ini?', () => {
            router.delete(route('admin.articles.destroy', id), {
                preserveScroll: true,
            });
        });
    };

    return (
        <AdminLayout>
            <Head title="Kelola Artikel" />

            <PageHeader
                title="Kelola"
                accent="Artikel"
                subtitle="Manajemen seluruh konten artikel, opini, dan kajian kader."
                action={{ label: 'Tambah Artikel', href: route('admin.articles.create'), icon: Plus }}
            />

            <SearchBar
                value={search}
                onChange={setSearch}
                onSubmit={applySearch}
                onClear={() => {
                    setSearch('');
                    applySearch('');
                }}
                placeholder="Cari judul artikel atau penulis..."
            />

            <div className="bg-white/85 dark:bg-[#0a1320]/85 backdrop-blur-xl rounded-2xl border border-slate-200/70 dark:border-slate-800/70 shadow-xl shadow-slate-200/40 dark:shadow-none overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50/80 dark:bg-slate-900/60 border-b border-slate-200/70 dark:border-slate-800">
                                <th className="px-6 md:px-8 py-4 text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                                    Informasi Artikel
                                </th>
                                <th className="px-6 md:px-8 py-4 text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest hidden md:table-cell">
                                    Status
                                </th>
                                <th className="px-6 md:px-8 py-4 text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest text-right">
                                    Aksi
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                            {articles.data.map((article) => (
                                <motion.tr
                                    key={article.id}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="group hover:bg-slate-50/70 dark:hover:bg-white/[0.02] transition-colors"
                                >
                                    <td className="px-6 md:px-8 py-5">
                                        <div className="flex items-center gap-4 sm:gap-5">
                                            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden shrink-0 border border-slate-200/70 dark:border-slate-800 shadow-sm">
                                                {article.image ? (
                                                    <img
                                                        src={article.image_url}
                                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                        alt={article.title}
                                                    />
                                                ) : (
                                                    <div className="w-full h-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 dark:text-slate-600">
                                                        <FileText size={22} />
                                                    </div>
                                                )}
                                            </div>
                                            <div className="flex flex-col min-w-0">
                                                <h4 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base truncate mb-1.5 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                                                    {article.title}
                                                </h4>
                                                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-500 dark:text-slate-400">
                                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-slate-100 dark:bg-slate-800 rounded-lg text-[11px]">
                                                        <Calendar size={12} className="text-emerald-600 dark:text-emerald-400" />
                                                        {new Date(article.published_at).toLocaleDateString('id-ID', {
                                                            day: 'numeric',
                                                            month: 'short',
                                                            year: 'numeric',
                                                        })}
                                                    </span>
                                                    <span className="truncate max-w-[180px]">
                                                        Oleh: {article.author || 'Admin'}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 md:px-8 py-5 hidden md:table-cell">
                                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200/70 dark:border-emerald-800/60 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                                            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                                            Published
                                        </span>
                                    </td>
                                    <td className="px-6 md:px-8 py-5">
                                        <div className="flex items-center justify-end gap-2">
                                            <a
                                                href={route('articles.show', article.slug)}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="p-2.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 rounded-xl transition-all"
                                                title="Lihat di Website"
                                            >
                                                <Eye size={17} />
                                            </a>
                                            <Link
                                                href={route('admin.articles.edit', article.id)}
                                                className="p-2.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-xl transition-all"
                                                title="Edit"
                                            >
                                                <Edit size={17} />
                                            </Link>
                                            <button
                                                type="button"
                                                onClick={() => handleDelete(article.id)}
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

                {articles.data.length === 0 && (
                    <div className="py-16 px-6 text-center">
                        <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-slate-400 dark:text-slate-500 mx-auto mb-4">
                            <FileText size={32} />
                        </div>
                        <h5 className="text-base font-bold text-slate-700 dark:text-slate-300">
                            {filters.search ? 'Artikel Tidak Ditemukan' : 'Belum Ada Artikel'}
                        </h5>
                        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                            {filters.search
                                ? `Tidak ada artikel yang cocok dengan "${filters.search}".`
                                : 'Mulai dengan menambahkan artikel pertama Anda.'}
                        </p>
                    </div>
                )}
            </div>

            <Pagination links={articles.links} compact />
        </AdminLayout>
    );
}
