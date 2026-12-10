import React, { useState, useEffect, useMemo } from 'react';
import { Plus, Pencil, Trash2, Snowflake, Search, RefreshCw, Loader2 } from 'lucide-react';
import { userService } from './api/userService';
import { THEMES, getAvatarStyle, getInitials } from './utils/themes';
import { Snowfall } from './components/Snowfall';
import { GeoLocationCell } from './components/GeoLocationCell';
import { UserFormModal } from './components/UserFormModal';
import { DeleteConfirmModal } from './components/DeleteConfirmModal';

export default function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeThemeKey, setActiveThemeKey] = useState('aurora');
  const currentTheme = THEMES[activeThemeKey] || THEMES.aurora;
  const [snowEnabled, setSnowEnabled] = useState(true);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const data = await userService.getAll();
      setUsers(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSaveUser = async (payload) => {
    setIsSubmitting(true);
    try {
      if (editingUser) {
        await userService.update(editingUser.id, payload);
        setUsers((prev) => prev.map((u) => (u.id === editingUser.id ? { ...u, ...payload } : u)));
      } else {
        await userService.create(payload);
        setUsers((prev) => [{ ...payload, id: Date.now() }, ...prev]);
      }
      setIsFormModalOpen(false);
      setEditingUser(null);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!userToDelete) return;
    setIsDeleting(true);
    try {
      await userService.remove(userToDelete.id);
      setUsers((prev) => prev.filter((u) => u.id !== userToDelete.id));
      setUserToDelete(null);
    } finally {
      setIsDeleting(false);
    }
  };

  const filteredUsers = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return users;
    return users.filter(
      (u) =>
        u.name?.toLowerCase().includes(q) ||
        u.username?.toLowerCase().includes(q) ||
        u.email?.toLowerCase().includes(q)
    );
  }, [users, searchQuery]);

  return (
    <div className={`min-h-screen transition-colors relative ${currentTheme.pageBg}`}>
      <Snowfall enabled={snowEnabled} theme={currentTheme} />
      <div className="max-w-6xl mx-auto px-4 py-8 relative z-10">
        <header className={`flex flex-wrap items-center justify-between gap-4 pb-6 border-b ${currentTheme.headerBorder}`}>
          <h1 className="text-2xl font-bold">Foydalanuvchilar boshqaruvi</h1>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setSnowEnabled((p) => !p)} className={`px-3 py-2 text-xs border rounded-xl ${currentTheme.secondaryBtn}`}>
              <Snowflake className="w-4 h-4 inline mr-1" /> Qor
            </button>
            <button type="button" onClick={() => { setEditingUser(null); setIsFormModalOpen(true); }} className={`px-4 py-2 text-sm font-medium rounded-xl ${currentTheme.primaryBtn}`}>
              <Plus className="w-4 h-4 inline mr-1" /> Yangi qo'shish
            </button>
          </div>
        </header>

        <div className="my-5 flex items-center justify-between gap-3">
          <div className="relative w-full max-w-xs">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Qidirish..." className={`w-full pl-9 pr-3 py-2 text-sm border rounded-xl ${currentTheme.inputBg}`} />
          </div>
          <button type="button" onClick={fetchUsers} className={`px-3 py-2 text-xs border rounded-lg ${currentTheme.secondaryBtn}`}>
            <RefreshCw className={`w-3.5 h-3.5 inline mr-1 ${loading ? 'animate-spin' : ''}`} /> Yangilash
          </button>
        </div>

        <div className={`border rounded-2xl overflow-hidden ${currentTheme.cardBg}`}>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className={`border-b text-xs uppercase ${currentTheme.tableHeadBg}`}>
                <th className="py-3 px-4">#</th>
                <th className="py-3 px-4">Name</th>
                <th className="py-3 px-4">Username</th>
                <th className="py-3 px-4">Email</th>
                <th className="py-3 px-4">Geo</th>
                <th className="py-3 px-4 text-right">Amallar</th>
              </tr>
            </thead>
            <tbody className={`divide-y text-sm ${currentTheme.rowDivider}`}>
              {loading ? (
                <tr><td colSpan={6} className="py-12 text-center"><Loader2 className="w-6 h-6 animate-spin inline" /></td></tr>
              ) : (
                filteredUsers.map((user, idx) => (
                  <tr key={user.id} className={currentTheme.rowHover}>
                    <td className="py-3 px-4 font-mono text-xs">{String(idx + 1).padStart(2, '0')}</td>
                    <td className="py-3 px-4 font-medium flex items-center gap-2.5">
                      <span className={`w-8 h-8 rounded-xl bg-gradient-to-br text-white text-xs font-bold flex items-center justify-center ${getAvatarStyle(user.name)}`}>
                        {getInitials(user.name)}
                      </span>
                      {user.name}
                    </td>
                    <td className="py-3 px-4"><span className={`px-2.5 py-0.5 rounded-full text-xs ${currentTheme.usernamePill}`}>@{user.username}</span></td>
                    <td className="py-3 px-4">{user.email}</td>
                    <td className="py-3 px-4"><GeoLocationCell geo={user.address?.geo} theme={currentTheme} /></td>
                    <td className="py-3 px-4 text-right space-x-1.5">
                      <button type="button" onClick={() => { setEditingUser(user); setIsFormModalOpen(true); }} className={`px-2.5 py-1.5 text-xs border rounded-lg ${currentTheme.editBtn}`}>
                        <Pencil className="w-3.5 h-3.5 inline mr-1" /> Edit
                      </button>
                      <button type="button" onClick={() => setUserToDelete(user)} className={`px-2.5 py-1.5 text-xs border rounded-lg ${currentTheme.deleteBtn}`}>
                        <Trash2 className="w-3.5 h-3.5 inline mr-1" /> Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <UserFormModal isOpen={isFormModalOpen} onClose={() => { setIsFormModalOpen(false); setEditingUser(null); }} onSubmit={handleSaveUser} initialData={editingUser} isSubmitting={isSubmitting} theme={currentTheme} />
      <DeleteConfirmModal user={userToDelete} onCancel={() => setUserToDelete(null)} onConfirm={handleConfirmDelete} isDeleting={isDeleting} />
    </div>
  );
}
