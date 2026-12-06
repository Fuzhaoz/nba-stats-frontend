import { Link } from "react-router-dom";
import TodayGames from "../components/home/TodayGames";
import SeasonLeaders from "../components/home/SeasonLeaders";
import ConferenceStandings from "../components/home/ConferenceStandings";
import PredictionChallengePreview from "../components/home/PredictionChallengePreview";
export default function HomePage() {
    return (
        <div className="space-y-8">

            {/* Hero section */}
            <section
                className="relative overflow-hidden rounded-2xl bg-[#020812] bg-no-repeat p-6 md:px-10 md:py-6"
                style={{
                    // Extend the image toward the left
                    backgroundImage: `
        linear-gradient(
            to right,
            #020812 0%,
            #020812 15%,
            rgba(2, 8, 18, 0.85) 30%,
            rgba(2, 8, 18, 0.4) 50%,
            transparent 75%
        ),
        url('/images/hero-basketball.png')
    `,
                    backgroundSize: "100% 100%, auto 125%",
                    backgroundPosition: "center, right center"
                }}
            >
                

                {/* Main heading */}
                <h1 className="text-3xl font-bold md:text-4xl">
                    COURTSIDE
                </h1>

                {/* Subtitle */}
                <h2 className="mt-2 text-lg font-semibold md:text-xl">
                    NBA Stats · Analysis · Prediction
                </h2>

                {/* Description */}
                <p className="mt-2 text-sm text-slate-400">
                    Your courtside companion for NBA stats, matchups, and game predictions.
                </p>

                {/* Main navigation actions */}
                <div className="mt-5 flex flex-wrap gap-3">
                    <Link
                        to="/games"
                        className="rounded-lg bg-orange-500 px-5 py-3 font-semibold text-white hover:bg-orange-600"
                    >
                        Explore Today's Games
                    </Link>

                    <Link
                        to="/leaderboard"
                        className="rounded-lg border border-gray-600 px-5 py-3 font-semibold hover:border-orange-500"
                    >
                        Join Prediction Challenge
                    </Link>
                </div>

            </section>
            {/* Align dashboard panels */}
            <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2 xl:grid-cols-3">

                <div className="flex min-w-0 flex-col rounded-xl border border-slate-800 bg-slate-900 p-4">
                    <TodayGames />
                </div>

                <div className="flex min-w-0 flex-col rounded-xl border border-slate-800 bg-slate-900 p-4">
                    <SeasonLeaders />
                </div>

                <div className="flex min-w-0 flex-col rounded-xl border border-slate-800 bg-slate-900 p-4">
                    <ConferenceStandings />
                </div>

            </div>

            {/* Prediction challenge preview */}
            <PredictionChallengePreview />
        </div>
    );
}