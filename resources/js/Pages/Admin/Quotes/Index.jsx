import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import PageHeader from '@/Components/Admin/PageHeader';
import {
    Plus,
    Edit,
    Trash2,
    Quote as QuoteIcon,
    User,
    CheckCircle2,
    XCircle,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useRealtimeUpdates } from '@/Hooks/useRealtimeUpdates';
import { confirmDelete } from '@/Utils/confirmDelete';

export default function Index({ quotes }) {
    useRealtimeUpdates('Quote', 'quotes');
    const handleDelete = (id) => {
        confirmDelete('Apakah Anda yakin ingin menghapus kutipan ini?', () => {
            router.delete(route('admin.quotes.destroy', id), {
                preserveScroll: true,
            });
        });
    };

    return (
        <AdminLayout>
            <Head title="Kelola Kutipan" />

            <PageHeader
                title="Quote &"
                accent="Inspirasi"
                subtitle="Manajemen kutipan untuk ditampilkan di halaman depan."
                action={{ label: 'Tambah Quote', href: route('admin.quotes.create'), icon: Plus }}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {quotes.map((quote, idx) => (
                    <motion.div
                        key={quote.id}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className="bg-white/85 dark:bg-[#0a1320]/85 backdrop-blur-xl rounded-2xl border border-slate-200/70 dark:border-slate-800/70 shadow-xl shadow-slate-200/40 dark:shadow-none p-7 flex flex-col justify-between relative group hover:border-emerald-500/40 transition-all"
                    >
                        <div>
                            <div className="flex items-center justify-between gap-3 mb-5">
                                <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/50 rounded-xl text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                                    <QuoteIcon size={20} />
                                </div>

                                {quote.is_active ? (
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 rounded-full border border-emerald-200/70 dark:border-emerald-800 text-[10px] font-extrabold uppercase tracking-wider">
                                        <CheckCircle2 size={12} /> Active
                                    </span>
                                ) : (
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-full border border-slate-200/70 dark:border-slate-700 text-[10px] font-extrabold uppercase tracking-wider">
                                        <XCircle size={12} /> Inactive
                                    </span>
                                )}
                            </div>

                            <p className="text-slate-700 dark:text-slate-200 font-medium leading-relaxed italic mb-6">
                                &ldquo;{quote.content}&rdquo;
                            </p>
                        </div>

                        <div className="flex items-center justify-between gap-3 pt-5 border-t border-slate-100 dark:border-slate-800/70">
                            <div className="flex items-center gap-3 min-w-0">
                                <div className="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center overflow-hidden border border-slate-200/70 dark:border-slate-700 shrink-0">
                                    {quote.image ? (
                                        <img src={quote.image_url} className="w-full h-full object-cover" alt={quote.author || 'Author'} />
                                    ) : (
                                        <User size={18} className="text-slate-400" />
                                    )}
                                </div>
                                <div className="min-w-0">
                                    <p className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider truncate">
                                        {quote.author || 'Anonymous'}
                                    </p>
                                    <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 font-mono">
                                        Urutan: {quote.order}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-1.5 lg:opacity-70 lg:group-hover:opacity-100 transition-opacity shrink-0">
                                <Link
                                    href={route('admin.quotes.edit', quote.id)}
                                    className="p-2 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-xl transition-all"
                                    title="Edit"
                                >
                                    <Edit size={16} />
                                </Link>
                                <button
                                    type="button"
                                    onClick={() => handleDelete(quote.id)}
                                    className="p-2 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all"
                                    title="Hapus"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {quotes.length === 0 && (
                <div className="bg-white/85 dark:bg-[#0a1320]/85 backdrop-blur-xl rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 p-16 text-center shadow-sm">
                    <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-slate-400 dark:text-slate-500 mx-auto mb-4">
                        <QuoteIcon size={32} />
                    </div>
                    <h5 className="text-base font-bold text-slate-700 dark:text-slate-300">Belum Ada Quote</h5>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                        Simpan kata-kata inspiratif untuk penyemangat organisasi.
                    </p>
                </div>
            )}
        </AdminLayout>
    );
}
