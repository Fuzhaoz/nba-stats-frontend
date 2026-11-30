const NBA_TEAM_IDS: Record<string, number> = {
    ATL: 1610612737,
    BOS: 1610612738,
    BKN: 1610612751,
    CHA: 1610612766,
    CHI: 1610612741,
    CLE: 1610612739,
    DAL: 1610612742,
    DEN: 1610612743,
    DET: 1610612765,
    GSW: 1610612744,
    HOU: 1610612745,
    IND: 1610612754,
    LAC: 1610612746,
    LAL: 1610612747,
    MEM: 1610612763,
    MIA: 1610612748,
    MIL: 1610612749,
    MIN: 1610612750,
    NOP: 1610612740,
    NYK: 1610612752,
    OKC: 1610612760,
    ORL: 1610612753,
    PHI: 1610612755,
    PHX: 1610612756,
    POR: 1610612757,
    SAC: 1610612758,
    SAS: 1610612759,
    TOR: 1610612761,
    UTA: 1610612762,
    WAS: 1610612764
};

export function getTeamLogo(abbreviation: string): string {
    const nbaTeamId = NBA_TEAM_IDS[abbreviation.toUpperCase()];

    if (!nbaTeamId) {
        return "";
    }

    return `https://cdn.nba.com/logos/nba/${nbaTeamId}/global/L/logo.svg`;
}
const NBA_TEAM_COLORS: Record<string, string> = {
    ATL: "#E03A3E",
    BOS: "#007A33",
    BKN: "#202020",
    CHA: "#1D1160",
    CHI: "#CE1141",
    CLE: "#860038",
    DAL: "#00538C",
    DEN: "#0E2240",
    DET: "#C8102E",
    GSW: "#1D428A",
    HOU: "#CE1141",
    IND: "#002D62",
    LAC: "#C8102E",
    LAL: "#552583",
    MEM: "#5D76A9",
    MIA: "#98002E",
    MIL: "#00471B",
    MIN: "#0C2340",
    NOP: "#0C2340",
    NYK: "#006BB6",
    OKC: "#007AC1",
    ORL: "#0077C0",
    PHI: "#006BB6",
    PHX: "#1D1160",
    POR: "#E03A3E",
    SAC: "#5A2D81",
    SAS: "#55565A",
    TOR: "#CE1141",
    UTA: "#4F2683",
    WAS: "#002B5C"
};

// Get the team theme color by abbreviation.
export function getTeamColor(
    abbreviation: string | null
): string {

    if (!abbreviation) {
        return "#1F2937";
    }

    return NBA_TEAM_COLORS[abbreviation.toUpperCase()]
        ?? "#1F2937";
}