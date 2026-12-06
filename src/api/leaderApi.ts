import { apiRequest } from "./apiClient";
import type { PlayerLeader, StatType } from "../types/leader";

const BASE_URL = "/api/leaders";

// Fetch the top players for the selected statistics category
export async function getLeaders(
    statType: StatType
): Promise<PlayerLeader[]> {

    return apiRequest<PlayerLeader[]>(
        `${BASE_URL}?statType=${statType}`
    );
}