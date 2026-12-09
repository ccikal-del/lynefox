/**
 * Shim API Inertia -> React Router.
 *
 * Komponen hasil porting memakai `Head`, `Link`, `router`, `usePage`, dan
 * `useForm` dari Inertia. File ini menyediakan API yang sama supaya
 * tampilan/komponen tidak perlu ditulis ulang, tetapi tanpa backend.
 */
import {
    type AnchorHTMLAttributes,
    type ReactNode,
    useCallback,
    useEffect,
    useMemo,
    useState,
} from 'react';
import {
    Link as RouterLink,
    useLocation,
    useNavigate,
} from 'react-router-dom';
import type { NavigateFunction, To } from 'react-router-dom';
import { MOCK_AUTH_USER } from '@/data/mock';

let navigateRef: NavigateFunction | null = null;

export function bindRouter(navigate: NavigateFunction) {
    navigateRef = navigate;
}

export function Head({ title }: { title?: string; children?: ReactNode }) {
    useEffect(() => {
        document.title = title ? `${title} - Lynefox` : 'Lynefox';
    }, [title]);

    return null;
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
    href?: string;
    to?: string;
    children?: ReactNode;
};

export function Link({ href, to, children, ...rest }: LinkProps) {
    const target = (href ?? to ?? '/') as To;
    const isExternal = /^(https?:|mailto:|tel:)/i.test(String(target));

    if (isExternal) {
        return (
            <a href={String(target)} {...rest}>
                {children}
            </a>
        );
    }

    return (
        <RouterLink to={target} {...rest}>
            {children}
        </RouterLink>
    );
}

export interface VisitOptions {
    preserveScroll?: boolean;
    preserveState?: boolean;
    replace?: boolean;
    only?: string[];
    onSuccess?: () => void;
    onError?: () => void;
    onFinish?: () => void;
}

function finish(options?: VisitOptions) {
    window.setTimeout(() => {
        options?.onSuccess?.();
        options?.onFinish?.();
    }, 0);
}

export const router = {
    get(url: string, params?: Record<string, unknown>, options?: VisitOptions) {
        const entries = Object.entries(params ?? {}).filter(
            ([, value]) =>
                value !== undefined && value !== null && value !== '',
        );
        const query =
            entries.length > 0
                ? `?${new URLSearchParams(
                      entries.map(([key, value]) => [key, String(value)]),
                  ).toString()}`
                : '';

        navigateRef?.(`${url}${query}`, { replace: options?.replace });
        finish(options);
    },
    post(_url: string, _data?: unknown, options?: VisitOptions) {
        finish(options);
    },
    put(_url: string, _data?: unknown, options?: VisitOptions) {
        finish(options);
    },
    patch(_url: string, _data?: unknown, options?: VisitOptions) {
        finish(options);
    },
    delete(_url: string, options?: VisitOptions) {
        finish(options);
    },
    reload(options?: VisitOptions) {
        finish(options);
    },
    visit(url: string, options?: VisitOptions) {
        navigateRef?.(url, { replace: options?.replace });
        finish(options);
    },
};

function usePage() {
    const location = useLocation();

    return useMemo(
        () => ({
            url: `${location.pathname}${location.search}`,
            component: '',
            props: {
                auth: { user: MOCK_AUTH_USER },
                flash: { success: null as string | null },
            },
        }),
        [location.pathname, location.search],
    );
}

export { usePage };

type FormErrors = Record<string, string>;

/**
 * Versi ringan `useForm` milik Inertia. Cukup untuk form demo (login/register)
 * karena tidak ada request backend yang benar-benar dikirim.
 */
export function useForm<T extends Record<string, unknown>>(initial: T) {
    const [data, setData] = useState<T>(initial);
    const [processing, setProcessing] = useState(false);
    const [errors] = useState<FormErrors>({});

    const setField = useCallback(<K extends keyof T>(key: K, value: T[K]) => {
        setData((current) => ({ ...current, [key]: value }));
    }, []);

    const reset = useCallback(
        (...keys: (keyof T)[]) => {
            setData((current) => {
                const next = { ...current };

                for (const key of keys.length > 0
                    ? keys
                    : (Object.keys(initial) as (keyof T)[])) {
                    next[key] = initial[key];
                }

                return next;
            });
        },
        // `initial` sengaja tidak masuk dependency agar referensi objek baru
        // tidak mereset form pada setiap render.
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [],
    );

    const submit = useCallback(
        (_method: 'post' | 'put' | 'patch' | 'delete', options?: VisitOptions) => {
            setProcessing(true);
            window.setTimeout(() => {
                setProcessing(false);
                options?.onSuccess?.();
                options?.onFinish?.();
            }, 400);
        },
        [],
    );

    return {
        data,
        setData: setField,
        processing,
        errors,
        reset,
        post: (url: string, options?: VisitOptions) => submit('post', options),
        put: (url: string, options?: VisitOptions) => submit('put', options),
        patch: (url: string, options?: VisitOptions) => submit('patch', options),
        delete: (url: string, options?: VisitOptions) => submit('delete', options),
    };
}
