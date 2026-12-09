import { type ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import LayoutApp from '@/layouts/LayoutApp';
import { Head } from '@/lib/inertia-shim';
import ActiveScanSection from '@/features/scan/components/ActiveScanSection';
import OwaspAlertsSection from '@/features/scan/components/OwaspAlertsSection';
import RecentScansSection from '@/features/scan/components/RecentScansSection';
import ScanConfigurationSection from '@/features/scan/components/ScanConfigurationSection';
import type {
    ActiveScanData,
    RecentScanItem,
} from '@/features/scan/type/scan';
import { MOCK_SCAN_PROPS } from '@/data/mock';

function formatElapsed(totalSeconds: number) {
    const minutes = Math.floor(totalSeconds / 60)
        .toString()
        .padStart(2, '0');
    const seconds = (totalSeconds % 60).toString().padStart(2, '0');

    return `${minutes}:${seconds}`;
}

export default function ScanPage() {
    const { targets, scanProfiles } = MOCK_SCAN_PROPS;

    const [searchParams] = useSearchParams();
    const requestedTargetId = searchParams.get('target');

    const [selectedTargetId, setSelectedTargetId] = useState<string>(() => {
        if (
            requestedTargetId &&
            targets.some((target) => String(target.id) === requestedTargetId)
        ) {
            return requestedTargetId;
        }

        const firstTarget =
            targets.find((target) => target.isVerified) ?? targets[0];

        return firstTarget ? String(firstTarget.id) : '';
    });

    const [selectedProfileId, setSelectedProfileId] = useState<string>(
        scanProfiles[0] ? String(scanProfiles[0].id) : '',
    );
    const [throttle, setThrottle] = useState(50);
    const [submitting, setSubmitting] = useState(false);
    const [scanStartedNotice, setScanStartedNotice] = useState(false);
    const [updatingStatus, setUpdatingStatus] = useState(false);
    const [scanError, setScanError] = useState<string | null>(null);
    const [activeScan, setActiveScan] = useState<ActiveScanData | null>(null);
    const [recentScans, setRecentScans] = useState<RecentScanItem[]>(
        MOCK_SCAN_PROPS.recentScans,
    );
    const [completedScanId, setCompletedScanId] = useState<number | null>(null);

    const elapsedRef = useRef(0);
    const scanCounter = useRef(9483);

    // Simulasi progres scan selama status "running".
    useEffect(() => {
        if (!activeScan || activeScan.status !== 'running') {
            return;
        }

        const timer = window.setInterval(() => {
            setActiveScan((current) => {
                if (!current || current.status !== 'running') {
                    return current;
                }

                elapsedRef.current += 2;

                const nextProgress = Math.min(
                    100,
                    current.progress +
                        Math.max(1, Math.round(Math.random() * 4)),
                );

                if (nextProgress >= 100) {
                    const finished: RecentScanItem = {
                        id: current.id,
                        zapScanId: current.zapScanId,
                        status: 'completed',
                        progress: 100,
                        targetId: current.targetId,
                        targetName: current.targetName,
                        targetUrl: current.targetUrl,
                        profileName: current.profileName,
                        finishedAtHuman: 'Just now',
                        summaryHigh: current.summaryHigh,
                        summaryMedium: current.summaryMedium,
                        summaryLow: current.summaryLow,
                    };

                    window.setTimeout(() => {
                        setRecentScans((scans) => [finished, ...scans]);
                        setCompletedScanId(finished.id);
                        setActiveScan(null);
                    }, 0);

                    return null;
                }

                return {
                    ...current,
                    progress: nextProgress,
                    elapsedText: formatElapsed(elapsedRef.current),
                };
            });
        }, 2000);

        return () => window.clearInterval(timer);
    }, [activeScan?.id, activeScan?.status]);

    const completedScan = useMemo(() => {
        if (activeScan || completedScanId === null) {
            return null;
        }

        return recentScans.find((scan) => scan.id === completedScanId) ?? null;
    }, [activeScan, completedScanId, recentScans]);

    const handleStartScan = () => {
        const target = targets.find(
            (item) => String(item.id) === selectedTargetId,
        );
        const profile = scanProfiles.find(
            (item) => String(item.id) === selectedProfileId,
        );

        if (!target || !target.isVerified || !profile || submitting) {
            return;
        }

        setSubmitting(true);
        setScanError(null);
        setCompletedScanId(null);

        window.setTimeout(() => {
            elapsedRef.current = 0;
            scanCounter.current += 1;

            setActiveScan({
                id: scanCounter.current,
                zapScanId: String(scanCounter.current),
                status: 'running',
                progress: 0,
                elapsedText: '00:00',
                targetId: target.id,
                targetName: target.name,
                targetUrl: target.targetUrl,
                profileName: profile.name,
                summaryHigh: 0,
                summaryMedium: 0,
                summaryLow: 0,
                findings: [],
            });

            setSubmitting(false);
            setScanStartedNotice(true);
            window.setTimeout(() => setScanStartedNotice(false), 2500);
        }, 500);
    };

    const handleUpdateStatus = (nextStatus: string) => {
        if (!activeScan || updatingStatus) {
            return;
        }

        setUpdatingStatus(true);

        window.setTimeout(() => {
            setActiveScan((current) =>
                current ? { ...current, status: nextStatus } : current,
            );
            setUpdatingStatus(false);
        }, 350);
    };

    return (
        <div className="flex w-full flex-col pb-16">
            <Head title="Scan Center" />

            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
                <div className="flex flex-col gap-6 lg:col-span-7">
                    <ScanConfigurationSection
                        targets={targets}
                        scanProfiles={scanProfiles}
                        selectedTargetId={selectedTargetId}
                        selectedProfileId={selectedProfileId}
                        throttle={throttle}
                        submitting={submitting}
                        scanStartedNotice={scanStartedNotice}
                        onTargetChange={setSelectedTargetId}
                        onProfileChange={setSelectedProfileId}
                        onThrottleChange={setThrottle}
                        onStartScan={handleStartScan}
                    />
                </div>

                <div className="flex flex-col gap-6 lg:col-span-5">
                    <ActiveScanSection
                        activeScan={activeScan}
                        completedScan={completedScan}
                        updatingStatus={updatingStatus}
                        onUpdateStatus={handleUpdateStatus}
                        onDismissCompleted={() => setCompletedScanId(null)}
                    />

                    <OwaspAlertsSection result={null} error={scanError} />

                    <RecentScansSection recentScans={recentScans} />
                </div>
            </div>
        </div>
    );
}

