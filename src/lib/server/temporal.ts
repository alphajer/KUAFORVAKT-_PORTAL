/**
 * Temporal API Utility — Server-Side Only
 * Node.js 26.0.0+ ile birlikte global Temporal API kullanır
 * Tüm tarihler UTC+3 (Europe/Istanbul) timezone'unda işlenir
 * DB'de VARCHAR(25) olarak ISO 8601 formatında saklanır
 * Format: "2026-06-05T13:30:00+03:00" (24 chars, fits in VARCHAR(25))
 */

// Timezone sabiti
const TIMEZONE = 'Europe/Istanbul';

/**
 * Mevcut UTC+3 zamanı ZonedDateTime olarak döner
 */
export function nowUTC3(): Temporal.ZonedDateTime {
	return Temporal.Now.zonedDateTimeISO(TIMEZONE);
}

/**
 * Mevcut zamanı DB string formatında döner
 * Format: "2026-06-05T13:30:00+03:00" (24 chars)
 */
export function nowDBString(): string {
	return toDBString(nowUTC3());
}

/**
 * Temporal.ZonedDateTime'i DB string'e çevirir
 * Format: "2026-06-05T13:30:00+03:00"
 */
export function toDBString(zdt: Temporal.ZonedDateTime): string {
	// Use offset string without nanoseconds for DB storage
	const offset = zdt.offset;
	const dateTimeStr = `${zdt.year}-${pad(zdt.month)}-${pad(zdt.day)}T${pad(zdt.hour)}:${pad(zdt.minute)}:${pad(zdt.second)}${offset}`;
	return dateTimeStr;
}

/**
 * DB string'den Temporal.Instant'a çevirir
 */
export function fromDBString(dbString: string): Temporal.Instant {
	// DB string'i normalize et ve Instant'a çevir
	const normalized = dbString.replace(' ', 'T');
	return Temporal.Instant.from(normalized);
}

/**
 * DB string'den ZonedDateTime'e çevirir (UTC+3)
 */
export function fromDBToZonedDateTime(dbString: string): Temporal.ZonedDateTime {
	return fromDBString(dbString).toZonedDateTimeISO(TIMEZONE);
}

/**
 * Belirli bir tarih + saat için ZonedDateTime oluşturur
 */
export function createZonedDateTime(
	year: number,
	month: number,
	day: number,
	hour: number = 0,
	minute: number = 0,
	second: number = 0
): Temporal.ZonedDateTime {
	return Temporal.ZonedDateTime.from({
		year,
		month,
		day,
		hour,
		minute,
		second,
		timeZone: TIMEZONE,
	});
}

/**
 * Şimdiki zamana belirli bir süre ekler
 */
export function addDuration(duration: {
	days?: number;
	months?: number;
	years?: number;
	hours?: number;
	minutes?: number;
}): Temporal.ZonedDateTime {
	return nowUTC3().add(duration);
}

/**
 * Şimdiki zamana süre ekle ve DB string olarak döner
 */
export function addDurationToNow(duration: {
	days?: number;
	months?: number;
	years?: number;
	hours?: number;
	minutes?: number;
}): Temporal.ZonedDateTime {
	return nowUTC3().add(duration);
}

/**
 * İki tarih arasındaki farkı gün olarak hesaplar
 */
export function daysBetween(start: string, end: string): number {
	const startDate = fromDBToZonedDateTime(start);
	const endDate = fromDBToZonedDateTime(end);
	return startDate.until(endDate, { largestUnit: 'days' }).days;
}

/**
 * Bir abonelik expiring date kontrolü yapar
 */
export function isExpired(expiresAt: string): boolean {
	const expiry = fromDBToZonedDateTime(expiresAt);
	return Temporal.Instant.compare(expiry.toInstant(), Temporal.Now.instant()) < 0;
}

/**
 * ISO formatında basit tarih string'i döner (PlainDate)
 */
export function todayISO(): string {
	return Temporal.Now.plainDateISO().toString();
}

// Helper: pad single digits with leading zero
function pad(n: number): string {
	return n < 10 ? `0${n}` : `${n}`;
}