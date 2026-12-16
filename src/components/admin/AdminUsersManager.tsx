import React, { useMemo, useState } from 'react';
import {
  Edit3,
  Plus,
  Search,
  Trash2,
  UserCheck,
  UserX,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  formatAccessDate,
  getDaysRemaining,
  getOneYearFrom,
  getPaymentExpiryDate,
  isPaymentActive,
} from '../../utils/access';
import type { UserProfile, UserRole, UserStatus } from '../../types/exam';

interface AdminUsersManagerProps {
  onOpenGrantForUser?: (userProfile: UserProfile) => void;
}

export function AdminUsersManager({ onOpenGrantForUser }: AdminUsersManagerProps) {
  const {
    user: currentUser,
    exams,
    adminUsers,
    adminPayments,
    adminAttempts,
    updateUserAdminFields,
    updateUserAdminProfile,
    deleteUserProfile,
  } = useApp();

  const [queryText, setQueryText] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | UserRole>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | UserStatus>('all');
  const [editingUser, setEditingUser] = useState<UserProfile | null>(null);
  const [editForm, setEditForm] = useState({
    displayName: '',
    role: 'student' as UserRole,
    status: 'active' as UserStatus,
    targetExamId: 'jee-main',
  });
  const [confirmDeleteUid, setConfirmDeleteUid] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const statsByUid = useMemo(() => {
    const map = new Map<
      string,
      { activePurchases: number; totalPurchases: number; attempts: number }
    >();
    for (const p of adminPayments) {
      const entry = map.get(p.userId) || {
        activePurchases: 0,
        totalPurchases: 0,
        attempts: 0,
      };
      entry.totalPurchases += 1;
      if (isPaymentActive(p)) entry.activePurchases += 1;
      map.set(p.userId, entry);
    }
    for (const a of adminAttempts) {
      const entry = map.get(a.userId) || {
        activePurchases: 0,
        totalPurchases: 0,
        attempts: 0,
      };
      entry.attempts += 1;
      map.set(a.userId, entry);
    }
    return map;
  }, [adminAttempts, adminPayments]);

  const counts = useMemo(() => {
    let active = 0;
    let admins = 0;
    let suspended = 0;
    for (const u of adminUsers) {
      if (u.status === 'suspended') suspended += 1;
      else active += 1;
      if (u.role === 'admin') admins += 1;
    }
    return { total: adminUsers.length, active, admins, suspended };
  }, [adminUsers]);

  const filteredUsers = useMemo(() => {
    const q = queryText.trim().toLowerCase();
    return adminUsers.filter((u) => {
      if (roleFilter !== 'all' && (u.role || 'student') !== roleFilter) return false;
      if (statusFilter !== 'all' && (u.status || 'active') !== statusFilter) return false;
      if (!q) return true;
      return (
        u.displayName.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.uid.toLowerCase().includes(q)
      );
    });
  }, [adminUsers, queryText, roleFilter, statusFilter]);

  const editingUserPayments = useMemo(() => {
    if (!editingUser) return [];
    return adminPayments.filter((p) => p.userId === editingUser.uid);
  }, [adminPayments, editingUser]);

  const openEditModal = (u: UserProfile) => {
    setEditingUser(u);
    setConfirmDeleteUid(null);
    setEditForm({
      displayName: u.displayName || '',
      role: u.role || 'student',
      status: u.status || 'active',
      targetExamId: u.targetExamId || exams[0]?.id || 'jee-main',
    });
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser || !editForm.displayName.trim()) return;
    setSaving(true);
    try {
      await updateUserAdminProfile(
        editingUser.uid,
        {
          displayName: editForm.displayName.trim(),
          role: editForm.role,
          status: editForm.status,
          targetExamId: editForm.targetExamId,
        },
        editingUser.email
      );
      setEditingUser(null);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (uid: string) => {
    setSaving(true);
    try {
      await deleteUserProfile(uid);
      setConfirmDeleteUid(null);
      if (editingUser?.uid === uid) {
        setEditingUser(null);
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* KPI Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="fluent-card p-4">
          <p className="text-xs font-medium text-[#616161] dark:text-[#ADADAD]">Total Accounts</p>
          <p className="mt-1 font-mono tabular-nums text-xl font-bold text-[#242424] dark:text-white">
            {counts.total}
          </p>
        </div>
        <div className="fluent-card p-4">
          <p className="text-xs font-medium text-[#616161] dark:text-[#ADADAD]">Active Accounts</p>
          <p className="mt-1 font-mono tabular-nums text-xl font-bold text-[#107C10] dark:text-[#54B054]">
            {counts.active}
          </p>
        </div>
        <div className="fluent-card p-4">
          <p className="text-xs font-medium text-[#616161] dark:text-[#ADADAD]">Admin Accounts</p>
          <p className="mt-1 font-mono tabular-nums text-xl font-bold text-[#0F6CBD] dark:text-[#479EF5]">
            {counts.admins}
          </p>
        </div>
        <div className="fluent-card p-4">
          <p className="text-xs font-medium text-[#616161] dark:text-[#ADADAD]">Suspended</p>
          <p className="mt-1 font-mono tabular-nums text-xl font-bold text-[#C50F1F] dark:text-[#F1707B]">
            {counts.suspended}
          </p>
        </div>
      </div>

      {/* Main Accounts Table Card */}
      <div className="fluent-card overflow-hidden">
        <div className="px-5 py-4 border-b border-[#E0E0E0] dark:border-[#383838] flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-[#242424] dark:text-white">
              Account Management
            </h2>
            <p className="text-xs text-[#616161] dark:text-[#ADADAD] mt-0.5">
              Edit profiles, change roles, suspend/restore access, or grant 1-year test series passes
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#616161] dark:text-[#ADADAD] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={queryText}
                onChange={(e) => setQueryText(e.target.value)}
                placeholder="Search name, email, UID..."
                aria-label="Search accounts"
                className="fluent-input h-8 pl-8 pr-3 text-xs w-52 sm:w-60"
              />
            </div>

            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value as 'all' | UserRole)}
              aria-label="Filter accounts by role"
              className="fluent-input h-8 px-2.5 text-xs"
            >
              <option value="all">All Roles</option>
              <option value="student">Students</option>
              <option value="admin">Admins</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'all' | UserStatus)}
              aria-label="Filter accounts by status"
              className="fluent-input h-8 px-2.5 text-xs"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="suspended">Suspended</option>
            </select>
          </div>
        </div>

        {filteredUsers.length === 0 ? (
          <p className="p-8 text-center text-sm text-[#616161] dark:text-[#ADADAD]">
            {adminUsers.length === 0
              ? 'No user profiles synced yet.'
              : 'No accounts match your current search or filters.'}
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-[13px]">
              <thead>
                <tr className="bg-[#FAFAFA] dark:bg-[#1F1F1F] border-b border-[#E0E0E0] dark:border-[#383838] text-xs text-[#616161] dark:text-[#ADADAD]">
                  <th className="text-left px-5 py-2.5 font-semibold">Account</th>
                  <th className="text-left px-4 py-2.5 font-semibold">Target &amp; Joined</th>
                  <th className="text-right px-4 py-2.5 font-semibold">Purchases / Attempts</th>
                  <th className="text-left px-4 py-2.5 font-semibold">Role</th>
                  <th className="text-left px-4 py-2.5 font-semibold">Status</th>
                  <th className="text-right px-5 py-2.5 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E0E0E0] dark:divide-[#383838]">
                {filteredUsers.map((u) => {
                  const userStats = statsByUid.get(u.uid) || {
                    activePurchases: 0,
                    totalPurchases: 0,
                    attempts: 0,
                  };
                  const targetExam = exams.find((ex) => ex.id === u.targetExamId);
                  const isSelf = u.uid === currentUser?.uid;
                  return (
                    <tr
                      key={u.uid}
                      className="hover:bg-[#F5F5F5] dark:hover:bg-[#2E2E2E] transition-colors"
                    >
                      <td className="px-5 py-3">
                        <p className="font-semibold text-[#242424] dark:text-white">
                          {u.displayName}
                          {isSelf && (
                            <span className="ml-2 text-[11px] font-medium text-[#0F6CBD] dark:text-[#479EF5]">
                              (You)
                            </span>
                          )}
                        </p>
                        <p className="text-[11px] text-[#616161] dark:text-[#ADADAD]">{u.email}</p>
                      </td>
                      <td className="px-4 py-3 text-xs text-[#616161] dark:text-[#ADADAD]">
                        <p className="text-[#242424] dark:text-[#E0E0E0]">
                          {targetExam ? targetExam.shortName : u.targetExamId || 'JEE Main'}
                        </p>
                        <p className="text-[11px] font-mono tabular-nums">
                          Joined {formatAccessDate(u.createdAt)}
                        </p>
                      </td>
                      <td className="px-4 py-3 text-right font-mono tabular-nums text-xs text-[#424242] dark:text-[#D6D6D6]">
                        <span className="font-semibold text-[#242424] dark:text-white">
                          {userStats.activePurchases}
                        </span>{' '}
                        active · {userStats.attempts} att
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={u.role || 'student'}
                          aria-label={`Role for ${u.displayName}`}
                          onChange={(e) =>
                            void updateUserAdminFields(
                              u.uid,
                              e.target.value as UserRole,
                              u.status || 'active'
                            )
                          }
                          className="fluent-input h-8 px-2 text-xs"
                        >
                          <option value="student">Student</option>
                          <option value="admin">Admin</option>
                        </select>
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={u.status || 'active'}
                          aria-label={`Status for ${u.displayName}`}
                          onChange={(e) =>
                            void updateUserAdminFields(
                              u.uid,
                              u.role || 'student',
                              e.target.value as UserStatus
                            )
                          }
                          className={`fluent-input h-8 px-2 text-xs font-medium ${
                            u.status === 'suspended'
                              ? 'text-[#C50F1F] dark:text-[#F1707B]'
                              : 'text-[#107C10] dark:text-[#54B054]'
                          }`}
                        >
                          <option value="active">Active</option>
                          <option value="suspended">Suspended</option>
                        </select>
                      </td>
                      <td className="px-5 py-3 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          {onOpenGrantForUser && (
                            <button
                              type="button"
                              onClick={() => onOpenGrantForUser(u)}
                              title="Grant 1-year series access"
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-medium text-[#0F6CBD] dark:text-[#479EF5] hover:bg-[#EBF3FC] dark:hover:bg-[#0E2A47] whitespace-nowrap cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                              <span>Grant</span>
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => openEditModal(u)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-medium text-[#242424] dark:text-white hover:bg-[#EAEAEA] dark:hover:bg-[#383838] whitespace-nowrap cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Edit Account Modal */}
      {editingUser && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-account-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget && !saving) setEditingUser(null);
          }}
        >
          <div className="w-full max-w-xl max-h-[90vh] overflow-y-auto bg-white dark:bg-[#292929] border border-[#E0E0E0] dark:border-[#424242] rounded-lg shadow-[0_12px_28px_rgba(0,0,0,0.22)] p-5 sm:p-6 space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[#616161] dark:text-[#ADADAD] font-mono">
                  UID: {editingUser.uid}
                </p>
                <h3
                  id="edit-account-modal-title"
                  className="mt-1 text-lg font-bold text-[#242424] dark:text-white"
                >
                  Edit Account · {editingUser.displayName}
                </h3>
                <p className="text-xs text-[#616161] dark:text-[#ADADAD] mt-0.5">
                  {editingUser.email}
                </p>
              </div>
              <button
                type="button"
                disabled={saving}
                onClick={() => setEditingUser(null)}
                aria-label="Close edit account modal"
                className="p-1.5 rounded text-[#616161] dark:text-[#ADADAD] hover:bg-[#F0F0F0] dark:hover:bg-[#383838] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={(e) => void handleSaveEdit(e)} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-medium text-[#424242] dark:text-[#D6D6D6] mb-1">
                    Display Name
                  </label>
                  <input
                    required
                    value={editForm.displayName}
                    onChange={(e) =>
                      setEditForm((p) => ({ ...p, displayName: e.target.value }))
                    }
                    className="fluent-input w-full h-9 px-3 text-[13px]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#424242] dark:text-[#D6D6D6] mb-1">
                    Target Exam
                  </label>
                  <select
                    value={editForm.targetExamId}
                    onChange={(e) =>
                      setEditForm((p) => ({ ...p, targetExamId: e.target.value }))
                    }
                    className="fluent-input w-full h-9 px-3 text-[13px]"
                  >
                    {exams.map((ex) => (
                      <option key={ex.id} value={ex.id}>
                        {ex.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-medium text-[#424242] dark:text-[#D6D6D6] mb-1">
                    Account Role
                  </label>
                  <select
                    value={editForm.role}
                    onChange={(e) =>
                      setEditForm((p) => ({ ...p, role: e.target.value as UserRole }))
                    }
                    className="fluent-input w-full h-9 px-3 text-[13px]"
                  >
                    <option value="student">Student</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#424242] dark:text-[#D6D6D6] mb-1">
                    Account Status
                  </label>
                  <select
                    value={editForm.status}
                    onChange={(e) =>
                      setEditForm((p) => ({ ...p, status: e.target.value as UserStatus }))
                    }
                    className="fluent-input w-full h-9 px-3 text-[13px]"
                  >
                    <option value="active">Active (Full Access)</option>
                    <option value="suspended">Suspended (Access Blocked)</option>
                  </select>
                </div>
              </div>

              {/* Account Purchase Summary */}
              <div className="pt-3 border-t border-[#E0E0E0] dark:border-[#383838]">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-[#242424] dark:text-white">
                    Purchases &amp; 1-Year Passes ({editingUserPayments.length})
                  </p>
                  {onOpenGrantForUser && (
                    <button
                      type="button"
                      onClick={() => {
                        const target = editingUser;
                        setEditingUser(null);
                        onOpenGrantForUser(target);
                      }}
                      className="text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5] hover:underline cursor-pointer"
                    >
                      + Grant 1-Year Pass
                    </button>
                  )}
                </div>

                {editingUserPayments.length === 0 ? (
                  <p className="mt-2 text-xs text-[#616161] dark:text-[#ADADAD]">
                    No purchases recorded for this account yet.
                  </p>
                ) : (
                  <div className="mt-2 divide-y divide-[#EBEBEB] dark:divide-[#383838] border border-[#E0E0E0] dark:border-[#383838] rounded-md">
                    {editingUserPayments.map((p) => {
                      const active = isPaymentActive(p);
                      const exp = getPaymentExpiryDate(p) || getOneYearFrom();
                      const days = getDaysRemaining(exp);
                      return (
                        <div
                          key={p.id}
                          className="px-3 py-2 flex items-center justify-between gap-3 text-xs"
                        >
                          <div className="min-w-0">
                            <p className="font-medium text-[#242424] dark:text-white truncate">
                              {p.seriesTitle}
                            </p>
                            <p className="text-[11px] font-mono tabular-nums text-[#616161] dark:text-[#ADADAD]">
                              ₹{p.amount.toLocaleString()} · {p.paymentMethod} · Valid until{' '}
                              {formatAccessDate(exp)}
                            </p>
                          </div>
                          <span
                            className={`text-[11px] font-semibold shrink-0 inline-flex items-center gap-1 ${
                              p.status === 'refunded'
                                ? 'text-[#C50F1F] dark:text-[#F1707B]'
                                : active
                                ? 'text-[#107C10] dark:text-[#54B054]'
                                : 'text-[#BC4B09] dark:text-[#F4A261]'
                            }`}
                          >
                            {p.status === 'refunded' ? (
                              <>
                                <UserX className="w-3 h-3" />
                                <span>Refunded</span>
                              </>
                            ) : active ? (
                              <>
                                <UserCheck className="w-3 h-3" />
                                <span>Active{days !== null ? ` (${days}d)` : ''}</span>
                              </>
                            ) : (
                              <span>Expired</span>
                            )}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-[#E0E0E0] dark:border-[#383838] flex flex-wrap items-center justify-between gap-3">
                {editingUser.uid !== currentUser?.uid ? (
                  confirmDeleteUid === editingUser.uid ? (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={saving}
                        onClick={() => void handleDelete(editingUser.uid)}
                        className="px-3 py-1.5 rounded text-xs font-semibold bg-[#C50F1F] text-white hover:bg-[#A80D1A] cursor-pointer disabled:opacity-50"
                      >
                        Confirm Delete Account
                      </button>
                      <button
                        type="button"
                        disabled={saving}
                        onClick={() => setConfirmDeleteUid(null)}
                        className="text-xs text-[#616161] dark:text-[#ADADAD] hover:underline cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => setConfirmDeleteUid(editingUser.uid)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C50F1F] dark:text-[#F1707B] hover:underline cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete Profile</span>
                    </button>
                  )
                ) : (
                  <span className="text-xs text-[#616161] dark:text-[#ADADAD]">
                    Current signed-in admin
                  </span>
                )}

                <div className="flex items-center gap-2 ml-auto">
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => setEditingUser(null)}
                    className="fluent-btn-secondary px-4 py-2 text-xs cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="fluent-btn-primary px-4 py-2 text-xs cursor-pointer disabled:opacity-50"
                  >
                    {saving ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
