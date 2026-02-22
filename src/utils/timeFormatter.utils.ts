/**
 * Formats time duration to readable format
 *
 * @param time String of time received from backend(eg. 02:30:00)
 * @returns String with formatted time(eg. 2h 30min)
 */
export const timeFormatter = (time: string) => {
    if (!time) return '';

    const [hours = 0, minutes = 0] = time.split(':').map(Number);

    const parts: string[] = [];
    if (hours) parts.push(`${hours}h`);
    if (minutes) parts.push(`${minutes}min`);

    return parts.join(' ');
};
