import { useParams } from "react-router-dom";

export default function PlayerDetailPage() {

    const { playerId } = useParams();

    return (
        <section className="space-y-6">
            <h1 className="text-3xl font-bold text-white">
                Player Detail
            </h1>

            <p className="text-gray-400">
                Player ID: {playerId}
            </p>
        </section>
    );
}