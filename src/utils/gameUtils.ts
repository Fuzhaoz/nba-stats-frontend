import type { Game } from "../types/game";

export function formatGameClock(game: Game): string {
    if (game.status !== "Live") {
        return "";
    }

    if (game.time === "Half") {
        return "Half";
    }

    if (game.period === null || game.period <= 0) {
        return "";
    }

    const periodLabel =
        game.period <= 4
            ? `Q${game.period}`
            : game.period === 5
                ? "OT"
                : `${game.period - 4}OT`;

    if (!game.time) {
        return periodLabel;
    }

    if (game.time.startsWith(periodLabel)) {
        return game.time;
    }

    return `${periodLabel} ${game.time}`;
}

// Return a label for special NBA games
export function getGameStageLabel(game: Game): string | null {

    // NBA Cup games with a specific stage
    if (game.istStage) {
        return `NBA Cup · ${game.istStage}`;
    }

    switch (game.seasonType) {
        case "IST":
            return "NBA Cup";

        case "PLAY_IN":
            return "Play-In Tournament";

        case "PLAYOFFS":
            return "NBA Playoffs";

        case "PRESEASON":
            return "Preseason";

        default:
            return null;
    }
}