import { type ReactNode, useState } from 'react';
import LayoutApp from '@/layouts/LayoutApp';
import { Head } from '@/lib/inertia-shim';

import HeaderReportSection from '@/features/report/components/HeaderReportSection';
import RemediationSection from '@/features/report/components/RemediationSection';
import GeneratedReportsSection from '@/features/report/components/GeneratedReportsSection';
import ProjectSummarySection from '@/features/report/components/ProjectSummarySection';

import { MOCK_REPORT_PROPS } from '@/data/mock';

export default function ReportPage() {
    const { overview, progressSeries, projects, reports } = MOCK_REPORT_PROPS;

    const [selectedRange, setSelectedRange] = useState(
        MOCK_REPORT_PROPS.selectedRange ?? '30d',
    );

    return (
        <div className="flex w-full flex-col pb-12">
            <Head title="Executive Reporting & PM Summary" />

            <HeaderReportSection
                selectedRange={selectedRange}
                onRangeChange={setSelectedRange}
                reportsCount={reports.length}
            />

            <RemediationSection
                overview={overview}
                progressSeries={progressSeries}
                lastUpdatedText={MOCK_REPORT_PROPS.lastUpdatedText}
            />

            <GeneratedReportsSection reports={reports} />

            <ProjectSummarySection projects={projects} />
        </div>
    );
}

