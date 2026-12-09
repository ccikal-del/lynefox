import { useEffect } from 'react';
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import LayoutApp from '@/layouts/LayoutApp';
import { bindRouter } from '@/lib/inertia-shim';

import LoginPage from '@/pages/Auth/LoginPage';
import GlobalPage from '@/pages/Admin/GlobalPage';
import ManagementPage from '@/pages/Admin/ManagementPage';
import ScanPage from '@/pages/Admin/ScanPage';
import VulnerabilityPage from '@/pages/Admin/VulnerabilityPage';
import ReportPage from '@/pages/Admin/ReportPage';
import RegisterPage from '@/pages/Admin/RegisterPage';

function withLayout(page: React.ReactNode) {
    return <LayoutApp>{page}</LayoutApp>;
}

export default function App() {
    const navigate = useNavigate();

    // Hubungkan shim `router` (warisan Inertia) ke React Router.
    useEffect(() => {
        bindRouter(navigate);
    }, [navigate]);

    return (
        <Routes>
            <Route path="/login" element={<LoginPage />} />

            <Route path="/" element={withLayout(<GlobalPage />)} />
            <Route
                path="/management"
                element={withLayout(<ManagementPage />)}
            />
            <Route path="/scan" element={withLayout(<ScanPage />)} />
            <Route path="/scan-jobs" element={withLayout(<ScanPage />)} />
            <Route
                path="/vulnerability"
                element={withLayout(<VulnerabilityPage />)}
            />
            <Route
                path="/vulnerabilities"
                element={withLayout(<VulnerabilityPage />)}
            />
            <Route path="/report" element={withLayout(<ReportPage />)} />
            <Route path="/reports" element={withLayout(<ReportPage />)} />
            <Route path="/register" element={withLayout(<RegisterPage />)} />

            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
}
