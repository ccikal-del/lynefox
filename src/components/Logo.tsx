export function FoxMark({ className = 'h-5 w-5' }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 64 64"
            fill="none"
            className={className}
            aria-hidden="true"
        >
            <path
                d="M12 14l11 5 9-7 9 7 11-5-3 15v9c0 9-8 16-17 16S15 47 15 38v-9l-3-15z"
                fill="currentColor"
            />
            <path
                d="M22 41l7 6 3-3 3 3 7-6-2 7-8 6-8-6-2-7z"
                fill="#7c3aed"
            />
            <circle cx="25" cy="35" r="3" fill="#7c3aed" />
            <circle cx="39" cy="35" r="3" fill="#7c3aed" />
        </svg>
    );
}

export default function Logo({
    compact = false,
    className = '',
}: {
    compact?: boolean;
    className?: string;
}) {
    return (
        <div className={`flex items-center gap-3 ${className}`}>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#7c3aed] text-[#ede9fe]">
                <FoxMark className="h-5 w-5" />
            </div>

            {!compact && (
                <div className="flex flex-col">
                    <span className="text-base leading-none font-bold tracking-tight text-[#fafafa]">
                        Lynefox
                    </span>

                    <span className="mt-1 text-[11px] tracking-wider text-[#34d399] uppercase">
                        Lynefox v1.0
                    </span>
                </div>
            )}
        </div>
    );
}
