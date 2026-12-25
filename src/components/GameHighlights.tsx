import { useState } from "react";
import { Play, ExternalLink } from "lucide-react";

interface GameHighlightsProps {
    videoId: string | null;
}

export default function GameHighlights({
    videoId
}: GameHighlightsProps) {

    const [isPlaying, setIsPlaying] = useState(false);

    // Do not render unavailable or invalid video IDs
    if (!videoId || !/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
        return null;
    }

    const thumbnailUrl =
        `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

    const embedUrl =
        `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`;

    const watchUrl =
        `https://www.youtube.com/watch?v=${videoId}`;

    return (
        <section className="w-full min-w-0 rounded-xl border border-gray-800 bg-gray-900 p-4 md:p-5">

            {/* Section heading */}
            <div className="mb-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                <h2 className="text-lg font-semibold md:text-xl">
                    Game Highlights
                </h2>

                <span className="text-sm text-gray-400">
                    NBA · YouTube
                </span>
            </div>
            {/* Video player */}
            <div className="mx-auto w-full max-w-2xl">

                <div className={`
    relative w-full min-w-0 max-w-full
    aspect-video overflow-hidden rounded-lg bg-black
    ${isPlaying ? "min-h-[200px]" : ""}
`}>

                    {isPlaying ? (

                        <iframe
                            src={embedUrl}
                            title="NBA Game Highlights"
                            className="absolute inset-0 h-full w-full border-0"
                            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                        />

                    ) : (

                        <button
                            type="button"
                            onClick={() => setIsPlaying(true)}
                            aria-label="Play game highlights"
                            className="group absolute inset-0 w-full cursor-pointer"
                        >

                            <img
                                src={thumbnailUrl}
                                alt="NBA Game Highlights"
                                loading="lazy"
                                className="h-full w-full object-cover"
                            />

                            <div className="absolute inset-0 flex items-center justify-center bg-black/20 transition group-hover:bg-black/40">

                                <span className="flex h-14 w-20 items-center justify-center rounded-xl bg-red-600 transition group-hover:scale-110">

                                    <Play
                                        size={30}
                                        fill="white"
                                        className="text-white"
                                    />

                                </span>

                            </div>

                        </button>

                    )}

                </div>

                {/* External playback fallback */}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">

                    <span className="text-sm text-gray-400">
                        Full Game Highlights
                    </span>

                    <a
                        href={watchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-gray-300 transition hover:text-white"
                    >
                        Watch on YouTube
                        <ExternalLink size={15} />
                    </a>

                </div>

            </div>

        </section>
    );
}