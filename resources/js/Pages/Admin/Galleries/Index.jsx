import React from 'react';
import { Head, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import PageHeader from '@/Components/Admin/PageHeader';
import Pagination from '@/Components/Pagination';
import { Plus, Trash2, FileImage } from 'lucide-react';
import { motion } from 'framer-motion';
import { useRealtimeUpdates } from '@/Hooks/useRealtimeUpdates';
import { confirmDelete } from '@/Utils/confirmDelete';

export default function Index({ galleries }) {
    useRealtimeUpdates('Gallery', 'galleries');
    const handleDelete = (id) => {
        confirmDelete('Apakah Anda yakin ingin menghapus foto ini dari galeri?', () => {
            router.delete(route('admin.galleries.destroy', id), {
                preserveScroll: true,
            });
        });
    };

    return (
        <AdminLayout>
            <Head title="Kelola Galeri" />

            <PageHeader
                title="Galeri"
                accent="Foto"
                subtitle="Manajemen dokumentasi visual kegiatan organisasi."
                action={{ label: 'Tambah Foto', href: route('admin.galleries.create'), icon: Plus }}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {galleries.data.map((item, idx) => (
                    <motion.div
                        key={item.id}
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.04 }}
                        className="group bg-white/85 dark:bg-[#0a1320]/85 backdrop-blur-xl rounded-2xl border border-slate-200/70 dark:border-slate-800/70 shadow-lg shadow-slate-200/40 dark:shadow-none overflow-hidden hover:border-emerald-500/40 transition-all duration-300"
                    >
                        <div className="aspect-square relative overflow-hidden">
                            <img
                                src={item.image_url}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                alt={item.title}
                            />
                            <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <button
                                    type="button"
                                    onClick={() => handleDelete(item.id)}
                                    className="w-11 h-11 bg-white/90 text-red-600 hover:bg-red-600 hover:text-white rounded-xl flex items-center justify-center transition-all shadow-lg"
                                    title="Hapus Foto"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                        <div className="p-5">
                            <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm line-clamp-2 leading-relaxed min-h-[2.75rem]">
                                {item.title}
                            </h4>
                            <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800/70 flex items-center justify-between gap-2">
                                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                                    {new Date(item.created_at).toLocaleDateString('id-ID', {
                                        month: 'short',
                                        year: 'numeric',
                                    })}
                                </span>
                                <button
                                    type="button"
                                    onClick={() => handleDelete(item.id)}
                                    className="lg:hidden inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-red-50 dark:bg-red-950/50 text-red-600 dark:text-red-400 text-[11px] font-bold"
                                >
                                    <Trash2 size={12} />
                                    Hapus
                                </button>
                                <span className="hidden lg:inline-block px-2.5 py-0.5 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 rounded-md text-[10px] font-bold uppercase tracking-wider">
                                    Dokumentasi
                                </span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {galleries.data.length === 0 && (
                <div className="bg-white/85 dark:bg-[#0a1320]/85 backdrop-blur-xl rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 p-16 text-center shadow-sm">
                    <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-slate-400 dark:text-slate-500 mx-auto mb-4">
                        <FileImage size={32} />
                    </div>
                    <h5 className="text-base font-bold text-slate-700 dark:text-slate-300">Belum Ada Foto</h5>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                        Galeri foto masih kosong, unggah dokumentasi pertama Anda.
                    </p>
                </div>
            )}

            {galleries.data.length > 0 && <Pagination links={galleries.links} compact />}
        </AdminLayout>
    );
}
