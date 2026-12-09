/**
 * Data dummy untuk seluruh halaman Lynefox.
 *
 * Semua nilai di sini menggantikan data yang sebelumnya diambil dari
 * Laravel/MySQL/ZAP. Silakan ubah isinya untuk kebutuhan demo.
 */
import type { UserRole } from '@/types/auth';

import type {
    AuditRow,
    GlobalPageProps,
    TrendPoint,
} from '@/features/global/type/global';
import type {
    ManagementPageProps,
    TargetRow,
} from '@/features/management/type/management';
import type {
    ActiveScanData,
    RecentScanItem,
    ScanPageProps,
} from '@/features/scan/type/scan';
import type {
    VulnerabilityItem,
    VulnerabilityPageProps,
} from '@/features/vulnerability/type/vulnerability';
import type { ReportPageProps } from '@/features/report/type/report';

export const MOCK_AUTH_USER = {
    id: 1,
    name: 'Raka Pratama',
    email: 'raka@lynefox.local',
    role: 'admin_master' as UserRole,
};

export interface RegisteredUserRow {
    id: number;
    name: string;
    email: string;
    role: UserRole;
    createdAtFormatted: string;
}

export const MOCK_USERS: RegisteredUserRow[] = [
    {
        id: 1,
        name: 'Raka Pratama',
        email: 'raka@lynefox.local',
        role: 'admin_master',
        createdAtFormatted: '2026-01-12 09:14',
    },
    {
        id: 2,
        name: 'Nadya Kusuma',
        email: 'nadya@lynefox.local',
        role: 'admin_approver',
        createdAtFormatted: '2026-02-03 14:40',
    },
    {
        id: 3,
        name: 'Bima Saputra',
        email: 'bima@lynefox.local',
        role: 'admin_checker',
        createdAtFormatted: '2026-02-19 11:05',
    },
];

const AUDITS: AuditRow[] = [
    {
        id: 1,
        name: 'Core Banking API',
        scope: 'internal-api.local • 10.150.0.12',
        targetUrl: 'https://internal-api.local',
        icon: 'account_balance',
        high: 4,
        med: 9,
        low: 6,
        status: 'Active',
        statusStyle: 'green',
        score: 82,
        remediation: 68,
    },
    {
        id: 2,
        name: 'Customer Portal',
        scope: 'portal.corp.local • 10.150.0.21',
        targetUrl: 'https://portal.corp.local',
        icon: 'language',
        high: 2,
        med: 7,
        low: 8,
        status: 'Active',
        statusStyle: 'green',
        score: 71,
        remediation: 74,
    },
    {
        id: 3,
        name: 'Payment Gateway',
        scope: 'pay.corp.local • 10.150.0.33',
        targetUrl: 'https://pay.corp.local',
        icon: 'credit_card',
        high: 3,
        med: 5,
        low: 4,
        status: 'Review',
        statusStyle: 'amber',
        score: 76,
        remediation: 55,
    },
    {
        id: 4,
        name: 'HR Management System',
        scope: 'hr.corp.local • 10.150.0.44',
        targetUrl: 'https://hr.corp.local',
        icon: 'groups',
        high: 1,
        med: 3,
        low: 5,
        status: 'Active',
        statusStyle: 'green',
        score: 46,
        remediation: 81,
    },
    {
        id: 5,
        name: 'Legacy Admin Panel',
        scope: 'admin-legacy.local • 10.150.0.55',
        targetUrl: 'http://admin-legacy.local',
        icon: 'dns',
        high: 2,
        med: 3,
        low: 2,
        status: 'At Risk',
        statusStyle: 'red',
        score: 88,
        remediation: 32,
    },
];

const TREND_SERIES: TrendPoint[] = [
    { label: 'Jun', critical: 2, high: 14, medium: 31, low: 44 },
    { label: 'Jul', critical: 3, high: 15, medium: 30, low: 46 },
    { label: 'Aug', critical: 2, high: 13, medium: 32, low: 45 },
    { label: 'Sep', critical: 1, high: 12, medium: 29, low: 43 },
    { label: 'Oct', critical: 2, high: 12, medium: 28, low: 42 },
    { label: 'Nov', critical: 1, high: 11, medium: 27, low: 41 },
    { label: 'Dec', critical: 0, high: 10, medium: 26, low: 40 },
];

export const MOCK_GLOBAL_PROPS: GlobalPageProps = {
    lastSyncedText: '2 minutes ago',
    selectedRange: '30d',
    metrics: {
        high: {
            count: 12,
            changePercent: 8,
            sparkline: [7, 9, 8, 11, 10, 12],
        },
        medium: {
            count: 27,
            changePercent: -4,
            sparkline: [32, 31, 30, 29, 28, 27],
        },
        low: {
            count: 41,
            changePercent: -6,
            sparkline: [47, 46, 45, 43, 42, 41],
        },
    },
    trendSeries: TREND_SERIES,
    audits: AUDITS,
    summary: {
        totalRepositories: AUDITS.length,
        averageRiskScore: 72.6,
        remediationVelocityPercent: 12,
    },
};

const TARGETS: TargetRow[] = [
    {
        id: 1,
        name: 'internal-api',
        address: 'https://internal-api.local',
        subtitle: '10.150.0.12 • API Service',
        icon: 'dns',
        targetType: 'api',
        environment: 'production',
        profile: 'Deep Active Scan',
        profileId: 2,
        status: 'verified',
        addedBy: 'Raka Pratama',
        initial: 'RP',
        latestScanStatus: null,
        latestScanId: 7,
    },
    {
        id: 2,
        name: 'customer-portal',
        address: 'https://portal.corp.local',
        subtitle: '10.150.0.21 • Web Application',
        icon: 'language',
        targetType: 'web',
        environment: 'production',
        profile: 'Baseline Passive',
        profileId: 1,
        status: 'verified',
        addedBy: 'Nadya Kusuma',
        initial: 'NK',
        latestScanStatus: null,
        latestScanId: 6,
    },
    {
        id: 3,
        name: 'payment-gateway',
        address: 'https://pay.corp.local',
        subtitle: '10.150.0.33 • Web Application',
        icon: 'credit_card',
        targetType: 'web',
        environment: 'staging',
        profile: 'API Focused',
        profileId: 3,
        status: 'pending',
        addedBy: 'Bima Saputra',
        initial: 'BS',
        latestScanStatus: null,
        latestScanId: null,
    },
    {
        id: 4,
        name: 'legacy-admin',
        address: 'http://admin-legacy.local',
        subtitle: '10.150.0.55 • Web Application',
        icon: 'database',
        targetType: 'web',
        environment: 'development',
        profile: 'Baseline Passive',
        profileId: 1,
        status: 'unverified',
        addedBy: 'Raka Pratama',
        initial: 'RP',
        latestScanStatus: null,
        latestScanId: null,
    },
];

const SCAN_PROFILES = [
    {
        id: 1,
        name: 'Baseline Passive',
        zapScanPolicy: 'PASSIVE',
        maxDurationMinutes: 25,
        spiderEnabled: true,
        activeScanEnabled: false,
    },
    {
        id: 2,
        name: 'Deep Active Scan',
        zapScanPolicy: 'ACTIVE_FULL',
        maxDurationMinutes: 60,
        spiderEnabled: true,
        activeScanEnabled: true,
    },
    {
        id: 3,
        name: 'API Focused',
        zapScanPolicy: 'API_SCAN',
        maxDurationMinutes: 45,
        spiderEnabled: true,
        activeScanEnabled: true,
    },
];

export const MOCK_MANAGEMENT_PROPS: ManagementPageProps = {
    targets: TARGETS,
    scanProfiles: SCAN_PROFILES,
    permissions: {
        canCreateTarget: true,
        canApproveTarget: true,
    },
    latestJobMeta: null,
};

export const MOCK_SCAN_TARGETS = TARGETS.map((target) => ({
    id: target.id,
    name: target.name,
    targetUrl: target.address,
    targetType: target.targetType,
    environment: target.environment,
    isVerified: target.status === 'verified',
}));

export const MOCK_ACTIVE_SCAN: ActiveScanData = {
    id: 7,
    zapScanId: '9482',
    status: 'running',
    progress: 68,
    elapsedText: '04:12',
    targetId: 1,
    targetName: 'internal-api',
    targetUrl: 'https://internal-api.local',
    profileName: 'Deep Active Scan',
    summaryHigh: 4,
    summaryMedium: 9,
    summaryLow: 6,
    findings: [
        {
            id: 1,
            title: 'SQL Injection in /v1/transfer',
            severity: 'high',
            url: 'https://internal-api.local/v1/transfer',
            status: 'open',
        },
        {
            id: 2,
            title: 'Reflected XSS in search parameter',
            severity: 'medium',
            url: 'https://internal-api.local/v1/search',
            status: 'open',
        },
        {
            id: 3,
            title: 'Missing security headers',
            severity: 'low',
            url: 'https://internal-api.local',
            status: 'open',
        },
    ],
};

const RECENT_SCANS: RecentScanItem[] = [
    {
        id: 6,
        zapScanId: '9477',
        status: 'completed',
        progress: 100,
        targetId: 2,
        targetName: 'customer-portal',
        targetUrl: 'https://portal.corp.local',
        profileName: 'Baseline Passive',
        finishedAtHuman: '2 hours ago',
        summaryHigh: 2,
        summaryMedium: 7,
        summaryLow: 8,
    },
    {
        id: 5,
        zapScanId: '9469',
        status: 'completed',
        progress: 100,
        targetId: 4,
        targetName: 'legacy-admin',
        targetUrl: 'http://admin-legacy.local',
        profileName: 'Baseline Passive',
        finishedAtHuman: 'Yesterday',
        summaryHigh: 0,
        summaryMedium: 3,
        summaryLow: 5,
    },
    {
        id: 4,
        zapScanId: '9455',
        status: 'completed',
        progress: 100,
        targetId: 3,
        targetName: 'payment-gateway',
        targetUrl: 'https://pay.corp.local',
        profileName: 'API Focused',
        finishedAtHuman: '3 days ago',
        summaryHigh: 3,
        summaryMedium: 5,
        summaryLow: 4,
    },
];

export const MOCK_SCAN_PROPS: ScanPageProps = {
    targets: MOCK_SCAN_TARGETS,
    scanProfiles: SCAN_PROFILES,
    activeScan: MOCK_ACTIVE_SCAN,
    recentScans: RECENT_SCANS,
};

const VULNERABILITIES: VulnerabilityItem[] = [
    {
        id: 101,
        code: 'VULN-2026-001',
        fingerprint: 'a1b2c3d4',
        title: 'SQL Injection in Transfer Endpoint',
        owaspCategory: 'A03:2021 - Injection',
        cweId: 89,
        severity: 'high',
        status: 'open',
        url: 'https://internal-api.local/v1/transfer',
        parameter: 'account_id',
        attackPayload: "account_id=1' OR '1'='1' --",
        evidenceRequest:
            'POST /v1/transfer HTTP/1.1\nHost: internal-api.local\nContent-Type: application/json\n\n{"account_id":"1\' OR \'1\'=\'1\' --","amount":150000}',
        evidenceResponse:
            'HTTP/1.1 500 Internal Server Error\nX-Powered-By: PHP/8.2\n\nSQLSTATE[42000]: Syntax error or access violation: 1064',
        remediationRecommendation:
            'Gunakan parameterized query / prepared statement pada seluruh input account_id. Tambahkan validasi angka pada layer controller dan nonaktifkan detail error SQL di production.',
        createdAtFormatted: '2026-12-02 10:14',
        approvedAtFormatted: null,
        approvedByName: null,
        target: {
            id: 1,
            name: 'internal-api',
            targetUrl: 'https://internal-api.local',
            environment: 'production',
            targetType: 'api',
        },
        scanJob: {
            id: 7,
            zapScanId: '9482',
            profileName: 'Deep Active Scan',
            startedAtFormatted: '2026-12-02 09:58',
            finishedAtFormatted: null,
        },
        reviews: [],
    },
    {
        id: 102,
        code: 'VULN-2026-002',
        fingerprint: 'e5f6a7b8',
        title: 'Reflected XSS in Search Field',
        owaspCategory: 'A03:2021 - Injection',
        cweId: 79,
        severity: 'medium',
        status: 'pending_approval',
        url: 'https://portal.corp.local/search',
        parameter: 'q',
        attackPayload: 'q=<img src=x onerror=alert(document.cookie)>',
        evidenceRequest:
            'GET /search?q=%3Cimg%20src%3Dx%20onerror%3Dalert(1)%3E HTTP/1.1\nHost: portal.corp.local',
        evidenceResponse:
            'HTTP/1.1 200 OK\nContent-Type: text/html\n\n<div class="result">Hasil untuk: <img src=x onerror=alert(1)></div>',
        remediationRecommendation:
            'Escape semua output user input menggunakan htmlspecialchars() dan terapkan Content-Security-Policy yang ketat.',
        createdAtFormatted: '2026-12-01 16:20',
        approvedAtFormatted: null,
        approvedByName: null,
        target: {
            id: 2,
            name: 'customer-portal',
            targetUrl: 'https://portal.corp.local',
            environment: 'production',
            targetType: 'web',
        },
        scanJob: {
            id: 6,
            zapScanId: '9477',
            profileName: 'Baseline Passive',
            startedAtFormatted: '2026-12-01 15:40',
            finishedAtFormatted: '2026-12-01 16:02',
        },
        reviews: [
            {
                id: 1,
                action: 'submitted_fix',
                proofNotes:
                    'Output search sudah di-escape dengan htmlspecialchars() dan CSP ditambahkan.',
                proofAttachmentPath: null,
                reviewerName: 'Bima Saputra',
                createdAtFormatted: '2026-12-02 08:30',
            },
        ],
    },
    {
        id: 103,
        code: 'VULN-2026-003',
        fingerprint: 'c9d0e1f2',
        title: 'Missing Security Headers',
        owaspCategory: 'A05:2021 - Security Misconfiguration',
        cweId: 693,
        severity: 'low',
        status: 'resolved',
        url: 'https://hr.corp.local',
        parameter: null,
        attackPayload: null,
        evidenceRequest: 'GET / HTTP/1.1\nHost: hr.corp.local',
        evidenceResponse:
            'HTTP/1.1 200 OK\n(no Strict-Transport-Security, no X-Frame-Options, no CSP)',
        remediationRecommendation:
            'Tambahkan header Strict-Transport-Security, X-Frame-Options: DENY, X-Content-Type-Options: nosniff, dan Content-Security-Policy.',
        createdAtFormatted: '2026-11-28 13:05',
        approvedAtFormatted: '2026-11-30 09:12',
        approvedByName: 'Nadya Kusuma',
        target: {
            id: 4,
            name: 'hr.corp.local',
            targetUrl: 'https://hr.corp.local',
            environment: 'production',
            targetType: 'web',
        },
        scanJob: {
            id: 5,
            zapScanId: '9469',
            profileName: 'Baseline Passive',
            startedAtFormatted: '2026-11-28 12:30',
            finishedAtFormatted: '2026-11-28 12:58',
        },
        reviews: [
            {
                id: 1,
                action: 'submitted_fix',
                proofNotes: 'Semua header keamanan sudah ditambahkan di reverse proxy.',
                proofAttachmentPath: null,
                reviewerName: 'Bima Saputra',
                createdAtFormatted: '2026-11-30 08:40',
            },
            {
                id: 2,
                action: 'approved',
                proofNotes: 'Diverifikasi lewat curl, header sudah terpasang.',
                proofAttachmentPath: null,
                reviewerName: 'Nadya Kusuma',
                createdAtFormatted: '2026-11-30 09:12',
            },
        ],
    },
];

export const MOCK_VULNERABILITY_PROPS: VulnerabilityPageProps = {
    vulnerabilities: VULNERABILITIES,
    targets: [
        { id: 1, name: 'internal-api' },
        { id: 2, name: 'customer-portal' },
        { id: 4, name: 'hr.corp.local' },
    ],
    permissions: {
        canSubmitRemediation: true,
        canApproveRemediation: true,
    },
    filters: {
        target_id: null,
        scan_job_id: null,
        vulnerability_id: 101,
    },
};

export const MOCK_REPORT_PROPS: ReportPageProps = {
    selectedRange: '30d',
    lastUpdatedText: 'Synced 2 minutes ago',
    overview: {
        overallRemediationPercent: 74,
        remediationChangePercent: 6,
        totalMitigated: 128,
        avgSpeedToPatchDays: 4.2,
        openCriticalHigh: 12,
        openMediumLow: 29,
        totalUnresolved: 41,
    },
    progressSeries: [
        { label: 'Jun', mitigated: 62, open: 48 },
        { label: 'Jul', mitigated: 70, open: 44 },
        { label: 'Aug', mitigated: 79, open: 39 },
        { label: 'Sep', mitigated: 92, open: 34 },
        { label: 'Oct', mitigated: 108, open: 30 },
        { label: 'Nov', mitigated: 128, open: 25 },
    ],
    projects: [
        {
            id: 1,
            name: 'Core Banking API',
            subtitle: 'internal-api.local',
            icon: 'account_balance',
            owner: 'Raka Pratama',
            progress: 68,
            vulnerabilities: ['4 High', '9 Medium'],
            due: '2 hours ago',
            status: 'In Progress',
            statusTone: 'purple',
        },
        {
            id: 2,
            name: 'Customer Portal',
            subtitle: 'portal.corp.local',
            icon: 'language',
            owner: 'Nadya Kusuma',
            progress: 74,
            vulnerabilities: ['2 High', '7 Medium'],
            due: '2 hours ago',
            status: 'In Progress',
            statusTone: 'purple',
        },
        {
            id: 3,
            name: 'Payment Gateway',
            subtitle: 'pay.corp.local',
            icon: 'credit_card',
            owner: 'Bima Saputra',
            progress: 55,
            vulnerabilities: ['3 High', '5 Medium'],
            due: '3 days ago',
            status: 'Needs Review',
            statusTone: 'amber',
        },
        {
            id: 4,
            name: 'HR Management System',
            subtitle: 'hr.corp.local',
            icon: 'groups',
            owner: 'Nadya Kusuma',
            progress: 100,
            vulnerabilities: ['All Cleared'],
            due: 'Yesterday',
            status: 'Mitigated',
            statusTone: 'green',
        },
        {
            id: 5,
            name: 'Legacy Admin Panel',
            subtitle: 'admin-legacy.local',
            icon: 'dns',
            owner: 'Raka Pratama',
            progress: 32,
            vulnerabilities: ['2 Critical', '3 High'],
            due: '5 days ago',
            status: 'At Risk',
            statusTone: 'red',
        },
        {
            id: 6,
            name: 'Support Ticketing',
            subtitle: 'support.corp.local',
            icon: 'support_agent',
            owner: 'Bima Saputra',
            progress: 88,
            vulnerabilities: ['1 Medium', '2 Low'],
            due: '1 week ago',
            status: 'In Progress',
            statusTone: 'purple',
        },
    ],
    reports: [
        {
            id: 1,
            title: 'Executive Security Report - December 2026',
            scopeType: 'All Targets',
            format: 'PDF',
            filePath: '/reports/lynefox-exec-2026-12.pdf',
            executiveSummary:
                'Postur keamanan meningkat 6% dibanding periode sebelumnya. Fokus utama ada pada penyelesaian temuan High pada Core Banking API.',
            targetId: null,
            targetName: 'All Targets',
            generatedByName: 'Raka Pratama',
            createdAtFormatted: '2026-12-08 17:20',
        },
        {
            id: 2,
            title: 'Core Banking API - Remediation Summary',
            scopeType: 'Single Target',
            format: 'PDF',
            filePath: '/reports/core-banking-api-2026-12.pdf',
            executiveSummary:
                'Empat temuan High berhasil diturunkan menjadi dua setelah perbaikan prepared statement.',
            targetId: 1,
            targetName: 'internal-api',
            generatedByName: 'Nadya Kusuma',
            createdAtFormatted: '2026-12-05 10:02',
        },
        {
            id: 3,
            title: 'Payment Gateway - Vulnerability Export',
            scopeType: 'Single Target',
            format: 'JSON',
            filePath: '/reports/payment-gateway-2026-11.json',
            executiveSummary: null,
            targetId: 3,
            targetName: 'payment-gateway',
            generatedByName: 'Bima Saputra',
            createdAtFormatted: '2026-11-24 14:45',
        },
    ],
};
