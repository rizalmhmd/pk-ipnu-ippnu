import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import PageHeader from '@/Components/Admin/PageHeader';
import { Plus, Pencil, Trash2, CheckCircle, XCircle, BarChart3 } from 'lucide-react';
import { useRealtimeUpdates } from '@/Hooks/useRealtimeUpdates';
import { confirmDelete } from '@/Utils/confirmDelete';

const COLOR_CLASSES = {
    emerald: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300',
    blue: 'bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300',
    amber: 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
    red: 'bg-red-100 text-red-800 dark:bg-red-950/60 dark:text-red-300',
    purple: 'bg-purple-100 text-purple-800 dark:bg-purple-950/60 dark:text-purple-300',
    pink: 'bg-pink-100 text-pink-800 dark:bg-pink-950/60 dark:text-pink-300',
    indigo: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300',
    cyan: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-950/60 dark:text-cyan-300',
    teal: 'bg-teal-100 text-teal-800 dark:bg-teal-950/60 dark:text-teal-300',
    orange: 'bg-orange-100 text-orange-800 dark:bg-orange-950/60 dark:text-orange-300',
};

export default function Index({ statistics }) {
    useRealtimeUpdates('Statistic', 'statistics');

    const handleDelete = (id) => {
        confirmDelete('Data statistik ini akan dihapus permanen!', () => {
            router.delete(route('admin.statistics.destroy', id), {
                preserveScroll: true,
            });
        });
    };

    return (
        <AdminLayout>
            <Head title="Manajemen Statistik" />

            <PageHeader
                title="Kelola"
                accent="Statistik"
                subtitle="Kelola data angka statistik yang ditampilkan di halaman beranda."
                action={{ label: 'Tambah Statistik', href: route('admin.statistics.create'), icon: Plus }}
            />

            <div className="bg-white/85 dark:bg-[#0a1320]/85 backdrop-blur-xl rounded-2xl shadow-xl shadow-slate-200/40 dark:shadow-none border border-slate-200/70 dark:border-slate-800/70 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50/80 dark:bg-slate-900/60 border-b border-slate-200/70 dark:border-slate-800">
                                <th className="px-6 py-4 text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                                    Urutan
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                                    Judul
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                                    Nilai
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest hidden sm:table-cell">
                                    Warna
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest text-center">
                                    Status
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest text-right">
                                    Aksi
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                            {statistics.length > 0 ? (
                                statistics.map((stat) => (
                                    <tr key={stat.id} className="hover:bg-slate-50/70 dark:hover:bg-white/[0.02] transition-colors">
                                        <td className="px-6 py-4 font-mono font-bold text-slate-600 dark:text-slate-300">
                                            #{stat.order}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="font-bold text-slate-900 dark:text-white">{stat.title}</div>
                                            {stat.subtitle && (
                                                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{stat.subtitle}</div>
                                            )}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="font-mono font-bold text-slate-800 dark:text-slate-200">
                                                {stat.value} {stat.unit}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 hidden sm:table-cell">
                                            <span className={`px-2.5 py-1 rounded-md text-xs font-bold uppercase ${COLOR_CLASSES[stat.color] || 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300'}`}>
                                                {stat.color}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            {stat.is_active ? (
                                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400 border border-emerald-200/70 dark:border-emerald-800 rounded-full text-xs font-bold">
                                                    <CheckCircle size={13} /> Aktif
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400 border border-slate-200/70 dark:border-slate-700 rounded-full text-xs font-bold">
                                                    <XCircle size={13} /> Nonaktif
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center justify-end gap-2">
                                                <Link
                                                    href={route('admin.statistics.edit', stat.id)}
                                                    className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-blue-900/20 transition-all"
                                                    title="Edit"
                                                >
                                                    <Pencil size={16} />
                                                </Link>
                                                <button
                                                    type="button"
                                                    onClick={() => handleDelete(stat.id)}
                                                    className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20 transition-all"
                                                    title="Hapus"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="px-6 py-16 text-center">
                                        <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-slate-400 dark:text-slate-500 mx-auto mb-4">
                                            <BarChart3 size={32} />
                                        </div>
                                        <h5 className="text-base font-bold text-slate-700 dark:text-slate-300">
                                            Belum Ada Data Statistik
                                        </h5>
                                        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                                            Tambahkan metrik organisasi untuk ditampilkan di beranda.
                                        </p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </AdminLayout>
    );
}
