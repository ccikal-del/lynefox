import { type ReactNode, useMemo, useState } from 'react';
import LayoutApp from '@/layouts/LayoutApp';
import { Head } from '@/lib/inertia-shim';
import HeaderGlobalSection from '@/features/global/components/HeaderGlobalSection';
import MetricsGlobalSection from '@/features/global/components/MetricsSection';
import ProjectSecurityStatusGlobalSection from '@/features/global/components/ProjectSecurityStatusGlobalSection';
import VulnerabilityTrendGlobalSection from '@/features/global/components/VulnerabilityTrendGlobalSection';
import VulnerabilityTrendOverTimeGlobalSection from '@/features/global/components/VulnerabilityTrendOverTimeGlobalSection';
import {
    type MetricCard,
    type RiskMetric,
} from '@/features/global/type/global';
import { MOCK_GLOBAL_PROPS } from '@/data/mock';

const RANGES = [
    { value: '7d', label: 'Last 7 Days' },
    { value: '30d', label: 'Last 30 Days' },
    { value: '90d', label: 'Last 90 Days' },
    { value: 'ytd', label: 'Year to Date' },
] as const;

const RANGE_SCALE: Record<string, number> = {
    '7d': 0.72,
    '30d': 1,
    '90d': 1.18,
    ytd: 1.34,
};

function scaleMetric(metric: RiskMetric, factor: number): RiskMetric {
    return {
        ...metric,
        count: Math.round(metric.count * factor),
    };
}

export default function GlobalPage() {
    const { metrics, trendSeries, audits, summary } = MOCK_GLOBAL_PROPS;

    const [selectedRange, setSelectedRange] = useState('30d');

    const currentRangeIndex = Math.max(
        0,
        RANGES.findIndex((r) => r.value === selectedRange),
    );

    const handleCycleRange = () => {
        const nextRange = RANGES[(currentRangeIndex + 1) % RANGES.length];
        setSelectedRange(nextRange.value);
    };

    const scaledMetrics = useMemo(() => {
        const factor = RANGE_SCALE[selectedRange] ?? 1;

        return {
            high: scaleMetric(metrics.high, factor),
            medium: scaleMetric(metrics.medium, factor),
            low: scaleMetric(metrics.low, factor),
        };
    }, [metrics, selectedRange]);

    const metricCards: MetricCard[] = [
        {
            key: 'high',
            title: 'High Risks',
            icon: 'local_fire_department',
            accentText: 'text-[#ef4444]',
            iconBg: 'bg-[#ef4444]/15 text-[#ef4444]',
            gradient: 'from-[#3b1111]/40',
            data: scaledMetrics.high,
        },
        {
            key: 'medium',
            title: 'Medium Risks',
            icon: 'shield',
            accentText: 'text-amber-400',
            iconBg: 'bg-amber-400/15 text-amber-400',
            gradient: 'from-[#2e1f08]/60',
            data: scaledMetrics.medium,
        },
        {
            key: 'low',
            title: 'Low Risks',
            icon: 'lock_open',
            accentText: 'text-[#34d399]',
            iconBg: 'bg-[#34d399]/15 text-[#34d399]',
            gradient: 'from-[#065f46]/40',
            data: scaledMetrics.low,
        },
    ];

    return (
        <div className="flex w-full flex-col pb-12">
            <Head title="Dashboard" />

            <div className="mb-6 flex flex-col justify-between gap-4 pt-4 md:flex-row md:items-end">
                <HeaderGlobalSection />

                <VulnerabilityTrendGlobalSection
                    handleCycleRange={handleCycleRange}
                    currentRangeIndex={currentRangeIndex}
                    RANGES={RANGES}
                />
            </div>

            <div className="mb-6 grid grid-cols-1 gap-4 xl:grid-cols-12">
                <MetricsGlobalSection metricCards={metricCards} />

                <VulnerabilityTrendOverTimeGlobalSection
                    trendSeries={trendSeries ?? []}
                />
            </div>

            <ProjectSecurityStatusGlobalSection
                audits={audits ?? []}
                liveSummaries={{}}
                summary={summary}
            />
        </div>
    );
}

