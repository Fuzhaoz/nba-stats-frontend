// Props for the win rate ring
interface WinRateRingProps {
    winRate: number;
}

// Display win rate as a circular progress indicator
export default function WinRateRing({
                                        winRate
                                    }: WinRateRingProps) {

    // Calculate circle circumference and progress
    const radius = 70;
    const circumference = 2 * Math.PI * radius;
    const progress = Math.min(100, Math.max(0, winRate));
    const offset = circumference * (1 - progress / 100);

    return (
        <svg
            viewBox="0 0 180 180"
            className="w-32 h-32 sm:w-40 sm:h-40"
            role="img"
            aria-label={`Win rate: ${progress.toFixed(1)}%`}
        >
            {/* Background circle */}
            <circle
                cx={90}
                cy={90}
                r={radius}
                fill="none"
                stroke="#374151"
                strokeWidth={10}
            />

            {/* Win rate progress ring */}
            {progress > 0 && (
                <circle
                    cx={90}
                    cy={90}
                    r={radius}
                    fill="none"
                    stroke="#f97316"
                    strokeWidth={10}
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    transform="rotate(-90 90 90)"
                    className="transition-all duration-500"
                />
            )}

            {/* Win rate percentage */}
            <text
                x={90}
                y={90}
                textAnchor="middle"
                fill="white"
                fontSize={32}
                fontWeight="bold"
            >
                {progress.toFixed(1)}%
            </text>

            {/* Win rate label */}
            <text
                x={90}
                y={112}
                textAnchor="middle"
                fill="#9ca3af"
                fontSize={12}
            >
                WIN RATE
            </text>
        </svg>
    );
}