import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import PageHeader from '@/Components/Admin/PageHeader';
import { UserCog, Plus, Edit, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { confirmDelete } from '@/Utils/confirmDelete';

const ROLE_BADGES = {
    admin: { bg: 'bg-red-100 dark:bg-red-900/30', text: 'text-red-700 dark:text-red-400', label: 'Administrator' },
    ketua: { bg: 'bg-blue-100 dark:bg-blue-900/30', text: 'text-blue-700 dark:text-blue-400', label: 'Ketua IPNU/IPPNU' },
    departemen: { bg: 'bg-amber-100 dark:bg-amber-900/30', text: 'text-amber-700 dark:text-amber-400', label: 'Ketua Departemen' },
};

export default function UsersIndex({ users }) {
    const handleDelete = (user) => {
        confirmDelete(`Hapus user "${user.name}"? Tindakan ini tidak bisa dibatalkan.`, () => {
            router.delete(`/admin/users/${user.id}`);
        });
    };

    return (
        <AdminLayout>
            <Head title="Manajemen User" />

            <PageHeader
                title="Manajemen"
                accent="User"
                subtitle="Kelola akun dan hak akses pengguna sistem."
                action={{ label: 'Tambah User', href: '/admin/users/create', icon: Plus }}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {users.map((user, idx) => {
                    const badge = ROLE_BADGES[user.role] || ROLE_BADGES.admin;
                    return (
                        <motion.div
                            key={user.id}
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            className="bg-white/85 dark:bg-[#0a1320]/85 backdrop-blur-xl rounded-2xl p-6 sm:p-7 shadow-xl shadow-slate-200/40 dark:shadow-none border border-slate-200/70 dark:border-slate-800/70 group hover:border-emerald-500/40 transition-all duration-300"
                        >
                            <div className="flex items-start justify-between mb-5">
                                <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-emerald-500/20">
                                    {user.name.charAt(0).toUpperCase()}
                                </div>
                                <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-lg ${badge.bg} ${badge.text}`}>
                                    {badge.label}
                                </span>
                            </div>

                            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                                {user.name}
                            </h3>
                            <p className="text-sm text-slate-600 dark:text-slate-300 mb-1 truncate">{user.email}</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">Bergabung {user.created_at}</p>

                            <div className="flex gap-2 mt-6 pt-5 border-t border-slate-100 dark:border-slate-800/70">
                                <Link
                                    href={`/admin/users/${user.id}/edit`}
                                    className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 text-slate-700 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-400 rounded-xl text-xs font-bold transition-all"
                                >
                                    <Edit size={14} />
                                    Edit
                                </Link>
                                <button
                                    type="button"
                                    onClick={() => handleDelete(user)}
                                    className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-slate-100 dark:bg-slate-800 hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-700 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400 rounded-xl text-xs font-bold transition-all"
                                >
                                    <Trash2 size={14} />
                                    Hapus
                                </button>
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {users.length === 0 && (
                <div className="text-center py-16 bg-white/85 dark:bg-[#0a1320]/85 backdrop-blur-xl rounded-2xl border border-dashed border-slate-200 dark:border-slate-800">
                    <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-slate-400 dark:text-slate-500 mx-auto mb-4">
                        <UserCog size={32} />
                    </div>
                    <h4 className="text-base font-bold text-slate-700 dark:text-slate-300">Belum Ada User</h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                        Tambahkan user baru untuk mengelola sistem.
                    </p>
                </div>
            )}
        </AdminLayout>
    );
}
