export function getTodayDate(): string {
    const now = new Date();

    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}
export function getLocalDateRange(dateString: string): {
    from: string;
    to: string;
} {
    const [year, month, day] = dateString.split("-").map(Number);

    const start = new Date(year, month - 1, day);
    const end = new Date(year, month - 1, day + 1);

    return {
        from: start.toISOString(),
        to: end.toISOString()
    };
}


export function formatGameTime(datetime: string): string {
    return new Date(datetime).toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true
    });
}

export function getNBASeason(dateString: string): number {
    const [year, month] = dateString.split("-").map(Number);

    return month >= 10 ? year : year - 1;
}

export function formatGameDate(datetime: string): string {
    return new Date(datetime).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric"
    });
}

// Get the current NBA season using New York time.
export function getCurrentSeason(): number {

    const nbaDate = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/New_York",
        year: "numeric",
        month: "numeric"
    }).formatToParts(new Date());

    const year = Number(
        nbaDate.find(part => part.type === "year")?.value
    );

    const month = Number(
        nbaDate.find(part => part.type === "month")?.value
    );

    return month >= 10 ? year : year - 1;
}
// Add or subtract days from a calendar date
export function addDays(date: string, amount: number): string {
    const result = new Date(`${date}T12:00:00Z`);
    result.setUTCDate(result.getUTCDate() + amount);
    return result.toISOString().slice(0, 10);
}

