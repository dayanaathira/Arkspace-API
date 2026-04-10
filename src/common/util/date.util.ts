// Malaysia Standard Time is UTC+8 with no DST
const KL_OFFSET_MS = 8 * 60 * 60 * 1000;

/**
 * Returns the current time adjusted to Asia/Kuala Lumpur (UTC+8).
 * Stored as-is in timestamp without timezone columns.
 */
export const nowKL = (): Date => new Date(Date.now() + KL_OFFSET_MS);
