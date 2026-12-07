interface InjuryStatusBadgeProps {
    status: string;
}

// Display a color-coded badge based on player injury status
export default function InjuryStatusBadge({
    status
}: InjuryStatusBadgeProps) {

    const statusStyles: Record<string, string> = {
        "out": "bg-red-500/10 text-red-400 border-red-500/30",
        "questionable": "bg-yellow-500/10 text-yellow-400 border-yellow-500/30",
        "doubtful": "bg-orange-500/10 text-orange-400 border-orange-500/30",
        "probable": "bg-green-500/10 text-green-400 border-green-500/30",
        "day-to-day": "bg-yellow-500/10 text-yellow-400 border-yellow-500/30",
        "suspension": "bg-red-500/10 text-red-400 border-red-500/30"
    };

    const normalizedStatus = status.trim().toLowerCase();

    const style = statusStyles[normalizedStatus]
        ?? "bg-slate-500/10 text-slate-400 border-slate-500/30";

    return (
        <span
            className={`inline-flex items-center rounded-md border
                px-2.5 py-1 text-xs font-semibold whitespace-nowrap
                ${style}`}
        >
            {status}
        </span>
    );
}