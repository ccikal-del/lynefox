import { type FormEvent, type ReactNode, useState } from 'react';
import LayoutApp from '@/layouts/LayoutApp';
import { Head } from '@/lib/inertia-shim';
import type { UserRole } from '@/types/auth';
import {
    MOCK_USERS,
    type RegisteredUserRow,
} from '@/data/mock';

const ROLE_OPTIONS: {
    value: UserRole;
    label: string;
    description: string;
    badgeClass: string;
}[] = [
    {
        value: 'admin_checker',
        label: 'Admin Checker',
        description: 'Add targets and submit remediation fixes',
        badgeClass: 'bg-[#1e1e22] text-[#a1a1aa]',
    },
    {
        value: 'admin_approver',
        label: 'Admin Approver',
        description: 'Verify targets and approve or reject fixes',
        badgeClass: 'bg-[#3b1111]/60 text-[#fca5a5]',
    },
    {
        value: 'admin_master',
        label: 'Admin Master',
        description: 'Full access including account registration',
        badgeClass: 'bg-[#7c3aed]/20 text-[#a78bfa]',
    },
];

function getRoleMeta(role: UserRole) {
    return (
        ROLE_OPTIONS.find((item) => item.value === role) ?? {
            value: role,
            label: role,
            description: '',
            badgeClass: 'bg-[#1e1e22] text-[#a1a1aa]',
        }
    );
}

function nowFormatted() {
    const now = new Date();
    const pad = (value: number) => String(value).padStart(2, '0');

    return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(
        now.getDate(),
    )} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
}

export default function RegisterPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [users, setUsers] = useState<RegisteredUserRow[]>(MOCK_USERS);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);

    const [form, setForm] = useState({
        name: '',
        email: '',
        role: 'admin_checker' as UserRole,
        password: '',
        password_confirmation: '',
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [processing, setProcessing] = useState(false);

    const setField = <K extends keyof typeof form>(
        key: K,
        value: (typeof form)[K],
    ) => {
        setForm((current) => ({ ...current, [key]: value }));
    };

    const submit = (e: FormEvent) => {
        e.preventDefault();

        const nextErrors: Record<string, string> = {};

        if (!form.name.trim()) {
            nextErrors.name = 'The name field is required.';
        }

        if (!form.email.trim()) {
            nextErrors.email = 'The email field is required.';
        }

        if (form.password.length < 8) {
            nextErrors.password =
                'The password field must be at least 8 characters.';
        }

        if (form.password !== form.password_confirmation) {
            nextErrors.password_confirmation =
                'The password confirmation does not match.';
        }

        setErrors(nextErrors);

        if (Object.keys(nextErrors).length > 0) {
            return;
        }

        setProcessing(true);

        window.setTimeout(() => {
            const newUser: RegisteredUserRow = {
                id: Date.now(),
                name: form.name.trim(),
                email: form.email.trim(),
                role: form.role,
                createdAtFormatted: nowFormatted(),
            };

            setUsers((current) => [newUser, ...current]);
            setSuccessMessage(`Account ${newUser.email} created successfully.`);
            setForm({
                name: '',
                email: '',
                role: 'admin_checker',
                password: '',
                password_confirmation: '',
            });
            setProcessing(false);

            window.setTimeout(() => setSuccessMessage(null), 4000);
        }, 450);
    };

    return (
        <div className="flex w-full flex-col space-y-8 pb-16">
            <Head title="Register Account" />

            {/* Header */}
            <div className="space-y-1.5 pt-4">
                <h1 className="text-2xl font-bold tracking-tight text-[#fafafa] lg:text-3xl">
                    Account Registration &amp; Role Provisioning
                </h1>

                <p className="max-w-3xl text-sm text-[#a1a1aa]">
                    Create new platform accounts and assign access roles. Only{' '}
                    <span className="font-mono text-[#a78bfa]">
                        admin_master
                    </span>{' '}
                    can access this page.
                </p>
            </div>

            {/* Register Form Card */}
            <div className="relative overflow-hidden rounded-xl bg-[#121215] p-6 shadow-sm lg:p-7">
                <div className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-[#a78bfa]/5 blur-3xl" />

                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5">
                    <div className="flex items-center gap-2.5">
                        <span className="material-symbols-outlined text-[22px] text-[#a78bfa]">
                            person_add
                        </span>
                        <h2 className="text-lg font-semibold text-[#fafafa]">
                            Create New Admin Account
                        </h2>
                    </div>

                    <span className="rounded bg-[#09090b] px-2.5 py-1 font-mono text-[11px] text-[#34d399]">
                        Password hashed automatically
                    </span>
                </div>

                {successMessage && (
                    <div className="mb-5 flex items-center gap-2.5 rounded-lg border border-[#34d399]/30 bg-[#065f46]/25 px-4 py-3 text-xs font-medium text-[#34d399]">
                        <span className="material-symbols-outlined text-[18px]">
                            check_circle
                        </span>
                        <span>{successMessage}</span>
                    </div>
                )}

                <form onSubmit={submit} className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        {/* Name */}
                        <div>
                            <label className="mb-2 block text-xs font-medium text-[#fafafa]">
                                Full Name
                            </label>
                            <input
                                type="text"
                                value={form.name}
                                onChange={(e) =>
                                    setField('name', e.target.value)
                                }
                                placeholder="Enter full name"
                                autoComplete="name"
                                required
                                className="h-11 w-full rounded-lg bg-[#09090b] px-4 text-sm text-[#fafafa] transition-colors outline-none placeholder:text-[#71717a] focus:bg-[#18181b] focus:ring-1 focus:ring-[#a78bfa]"
                            />
                            {errors.name && (
                                <p className="mt-1.5 text-xs text-[#ef4444]">
                                    {errors.name}
                                </p>
                            )}
                        </div>

                        {/* Email */}
                        <div>
                            <label className="mb-2 block text-xs font-medium text-[#fafafa]">
                                Email Address
                            </label>
                            <input
                                type="email"
                                value={form.email}
                                onChange={(e) =>
                                    setField('email', e.target.value)
                                }
                                placeholder="name@example.com"
                                autoComplete="email"
                                required
                                className="h-11 w-full rounded-lg bg-[#09090b] px-4 text-sm text-[#fafafa] transition-colors outline-none placeholder:text-[#71717a] focus:bg-[#18181b] focus:ring-1 focus:ring-[#a78bfa]"
                            />
                            {errors.email && (
                                <p className="mt-1.5 text-xs text-[#ef4444]">
                                    {errors.email}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Role */}
                    <div>
                        <label className="mb-2 block text-xs font-medium text-[#fafafa]">
                            Admin Role
                        </label>
                        <div className="relative">
                            <select
                                value={form.role}
                                onChange={(e) =>
                                    setField(
                                        'role',
                                        e.target.value as UserRole,
                                    )
                                }
                                className="h-11 w-full cursor-pointer appearance-none rounded-lg bg-[#09090b] px-4 pr-10 text-sm text-[#fafafa] transition-colors outline-none focus:bg-[#18181b] focus:ring-1 focus:ring-[#a78bfa]"
                            >
                                {ROLE_OPTIONS.map((option) => (
                                    <option
                                        key={option.value}
                                        value={option.value}
                                    >
                                        {option.label} ({option.value}) —{' '}
                                        {option.description}
                                    </option>
                                ))}
                            </select>
                            <span className="material-symbols-outlined pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-[20px] text-[#a1a1aa]">
                                unfold_more
                            </span>
                        </div>
                        {errors.role && (
                            <p className="mt-1.5 text-xs text-[#ef4444]">
                                {errors.role}
                            </p>
                        )}
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        {/* Password */}
                        <div>
                            <label className="mb-2 block text-xs font-medium text-[#fafafa]">
                                Password
                            </label>
                            <div className="relative">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={form.password}
                                    onChange={(e) =>
                                        setField('password', e.target.value)
                                    }
                                    placeholder="Minimum 8 characters"
                                    autoComplete="new-password"
                                    required
                                    className="h-11 w-full rounded-lg bg-[#09090b] px-4 pr-16 text-sm text-[#fafafa] transition-colors outline-none placeholder:text-[#71717a] focus:bg-[#18181b] focus:ring-1 focus:ring-[#a78bfa]"
                                />
                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowPassword(!showPassword)
                                    }
                                    className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-xs font-medium text-[#a78bfa] hover:text-[#c4b5fd]"
                                >
                                    {showPassword ? 'Hide' : 'Show'}
                                </button>
                            </div>
                            {errors.password && (
                                <p className="mt-1.5 text-xs text-[#ef4444]">
                                    {errors.password}
                                </p>
                            )}
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <label className="mb-2 block text-xs font-medium text-[#fafafa]">
                                Confirm Password
                            </label>
                            <div className="relative">
                                <input
                                    type={
                                        showConfirmPassword
                                            ? 'text'
                                            : 'password'
                                    }
                                    value={form.password_confirmation}
                                    onChange={(e) =>
                                        setField(
                                            'password_confirmation',
                                            e.target.value,
                                        )
                                    }
                                    placeholder="Re-enter password"
                                    autoComplete="new-password"
                                    required
                                    className="h-11 w-full rounded-lg bg-[#09090b] px-4 pr-16 text-sm text-[#fafafa] transition-colors outline-none placeholder:text-[#71717a] focus:bg-[#18181b] focus:ring-1 focus:ring-[#a78bfa]"
                                />
                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowConfirmPassword(
                                            !showConfirmPassword,
                                        )
                                    }
                                    className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-xs font-medium text-[#a78bfa] hover:text-[#c4b5fd]"
                                >
                                    {showConfirmPassword ? 'Hide' : 'Show'}
                                </button>
                            </div>
                            {errors.password_confirmation && (
                                <p className="mt-1.5 text-xs text-[#ef4444]">
                                    {errors.password_confirmation}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="flex justify-end pt-2">
                        <button
                            type="submit"
                            disabled={processing}
                            className="flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#a78bfa] px-6 text-sm font-medium text-[#0a0012] shadow-sm transition-all hover:brightness-110 active:brightness-95 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            <span className="material-symbols-outlined text-[18px]">
                                person_add
                            </span>
                            <span>
                                {processing
                                    ? 'Creating Account...'
                                    : 'Create Account'}
                            </span>
                        </button>
                    </div>
                </form>
            </div>

            {/* Registered Accounts List */}
            <div className="flex flex-col overflow-hidden rounded-xl bg-[#121215] shadow-sm">
                <div className="flex items-center justify-between p-6 pb-4">
                    <div>
                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-[20px] text-[#a78bfa]">
                                group
                            </span>
                            <h2 className="text-lg font-semibold text-[#fafafa]">
                                Registered Admin Accounts
                            </h2>
                        </div>
                        <p className="mt-0.5 text-xs text-[#a1a1aa]">
                            {users.length} accounts registered in database
                        </p>
                    </div>
                </div>

                <div className="w-full overflow-x-auto">
                    <table className="w-full border-collapse text-left">
                        <thead>
                            <tr className="bg-[#0f0f12] text-[11px] font-semibold tracking-wider text-[#a1a1aa] uppercase">
                                <th className="px-6 py-3">Name</th>
                                <th className="px-6 py-3">Email</th>
                                <th className="px-6 py-3">Role</th>
                                <th className="px-6 py-3 text-right">
                                    Created At
                                </th>
                            </tr>
                        </thead>

                        <tbody className="text-sm">
                            {users.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={4}
                                        className="px-6 py-8 text-center font-mono text-xs text-[#71717a]"
                                    >
                                        No accounts found.
                                    </td>
                                </tr>
                            ) : (
                                users.map((user) => {
                                    const roleMeta = getRoleMeta(user.role);
                                    const initial =
                                        user.name
                                            .trim()
                                            .split(/\s+/)
                                            .map((w) => w[0])
                                            .join('')
                                            .slice(0, 2)
                                            .toUpperCase() || 'U';

                                    return (
                                        <tr
                                            key={user.id}
                                            className="transition-colors hover:bg-[#18181b]/40"
                                        >
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1e1e22] text-xs font-bold text-[#fafafa]">
                                                        {initial}
                                                    </div>
                                                    <span className="text-sm font-medium text-[#fafafa]">
                                                        {user.name}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 font-mono text-xs text-[#a1a1aa]">
                                                {user.email}
                                            </td>
                                            <td className="px-6 py-4">
                                                <span
                                                    className={`inline-flex items-center rounded-full px-2.5 py-1 font-mono text-xs font-medium ${roleMeta.badgeClass}`}
                                                >
                                                    {roleMeta.label} (
                                                    {roleMeta.value})
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right font-mono text-xs text-[#71717a]">
                                                {user.createdAtFormatted}
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

