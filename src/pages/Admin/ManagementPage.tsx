import { type ReactNode, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LayoutApp from '@/layouts/LayoutApp';
import { Head } from '@/lib/inertia-shim';

import ManagementHeaderSection from '@/features/management/components/ManagementHeaderSection';
import AddTargetSection from '@/features/management/components/AddTargetSection';
import TargetsListSection from '@/features/management/components/TargetsListSection';

import type {
    FilterTab,
    TargetRow,
} from '@/features/management/type/management';
import { MOCK_MANAGEMENT_PROPS } from '@/data/mock';

export default function ManagementPage() {
    const navigate = useNavigate();

    const {
        targets: initialTargets,
        scanProfiles,
        permissions,
    } = MOCK_MANAGEMENT_PROPS;

    const [targets, setTargets] = useState<TargetRow[]>(initialTargets);
    const [targetInput, setTargetInput] = useState('');
    const [inputError, setInputError] = useState(false);

    const [selectedProfileId, setSelectedProfileId] = useState<string>(
        scanProfiles[0] ? String(scanProfiles[0].id) : '',
    );

    const [activeTab, setActiveTab] = useState<FilterTab>('all');
    const [busyId, setBusyId] = useState<number | null>(null);
    const [submitting, setSubmitting] = useState(false);

    // Tambah target (disimpan di state lokal, tanpa backend)
    const handleAddTarget = () => {
        if (!permissions.canCreateTarget) {
            return;
        }

        const val = targetInput.trim();

        if (!val) {
            setInputError(true);
            setTimeout(() => setInputError(false), 1500);
            return;
        }

        if (submitting) {
            return;
        }

        setSubmitting(true);

        const selectedProfile = scanProfiles.find(
            (profile) => String(profile.id) === selectedProfileId,
        );

        let host = val;

        try {
            host = new URL(
                val.startsWith('http') ? val : `https://${val}`,
            ).hostname;
        } catch {
            host = val;
        }

        const newTarget: TargetRow = {
            id: Date.now(),
            name: host,
            address: val,
            subtitle: 'Manually added • Pending verification',
            icon: 'dns',
            targetType: 'web',
            environment: 'production',
            profile: selectedProfile?.name ?? 'Baseline Passive',
            profileId: selectedProfile?.id ?? null,
            status: 'pending',
            addedBy: 'Raka Pratama',
            initial: 'RP',
            latestScanStatus: null,
            latestScanId: null,
        };

        window.setTimeout(() => {
            setTargets((current) => [newTarget, ...current]);
            setTargetInput('');
            setSubmitting(false);
        }, 400);
    };

    // Mulai scan target -> pindah ke Scan Center
    const handleTriggerScan = (row: TargetRow) => {
        if (row.status !== 'verified') {
            return;
        }

        setBusyId(row.id);

        window.setTimeout(() => {
            setBusyId(null);
            navigate(`/scan?target=${row.id}`);
        }, 350);
    };

    // Verifikasi target
    const handleTriggerVerify = (id: number) => {
        setBusyId(id);

        window.setTimeout(() => {
            setTargets((current) =>
                current.map((target) =>
                    target.id === id
                        ? { ...target, status: 'verified' }
                        : target,
                ),
            );
            setBusyId(null);
        }, 450);
    };

    // Hapus target
    const handleRemove = (id: number) => {
        setBusyId(id);

        window.setTimeout(() => {
            setTargets((current) =>
                current.filter((target) => target.id !== id),
            );
            setBusyId(null);
        }, 300);
    };

    // Hitung jumlah target
    const verifiedCount = targets.filter((t) => t.status === 'verified').length;

    const actionCount = targets.filter((t) => t.status !== 'verified').length;

    // Filter target
    const filteredTargets = targets.filter((t) => {
        if (activeTab === 'verified') {
            return t.status === 'verified';
        }

        if (activeTab === 'action') {
            return t.status !== 'verified';
        }

        return true;
    });

    // Hitung persentase coverage
    const coveragePct =
        targets.length > 0
            ? Math.round((verifiedCount / targets.length) * 100)
            : 0;

    return (
        <div className="flex w-full flex-col space-y-8 pb-16">
            <Head title="Targets" />

            <ManagementHeaderSection targetCount={targets.length} />

            {permissions.canCreateTarget && (
                <AddTargetSection
                    scanProfiles={scanProfiles}
                    targetInput={targetInput}
                    setTargetInput={setTargetInput}
                    inputError={inputError}
                    selectedProfileId={selectedProfileId}
                    setSelectedProfileId={setSelectedProfileId}
                    submitting={submitting}
                    handleAddTarget={handleAddTarget}
                />
            )}

            <TargetsListSection
                targets={targets}
                scanProfiles={scanProfiles}
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                verifiedCount={verifiedCount}
                actionCount={actionCount}
                filteredTargets={filteredTargets}
                coveragePct={coveragePct}
                busyId={busyId}
                canApproveTarget={permissions.canApproveTarget}
                handleTriggerScan={handleTriggerScan}
                handleTriggerVerify={handleTriggerVerify}
                handleRemove={handleRemove}
            />
        </div>
    );
}

