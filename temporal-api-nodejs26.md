# Temporal API — Node.js 26 Tam Referans Dökümanı

> **Node.js 26.0.0** (5 Mayıs 2026) ile birlikte Temporal API artık herhangi bir flag ya da polyfill gerektirmeden global olarak aktiftir.  
> TC39 Stage 4 (ECMAScript 2026). Kaynak: [MDN Temporal](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal)

---

## İçindekiler

1. [Neden Temporal?](#1-neden-temporal)
2. [Tip Sistemi Haritası](#2-tip-sistemi-haritası)
3. [Temporal.Now — Anlık Zaman](#3-temporalnow--anlık-zaman)
4. [Temporal.Instant](#4-temporalinstant)
5. [Temporal.ZonedDateTime](#5-temporalzoneddatetime)
6. [Temporal.PlainDateTime](#6-temporalplaindatetime)
7. [Temporal.PlainDate](#7-temporalplaindate)
8. [Temporal.PlainTime](#8-temporalplaintime)
9. [Temporal.PlainYearMonth](#9-temporalplainyearmonth)
10. [Temporal.PlainMonthDay](#10-temporalplainmonthday)
11. [Temporal.Duration](#11-temporalduration)
12. [Tipler Arası Dönüşüm Tablosu](#12-tipler-arası-dönüşüm-tablosu)
13. [Karşılaştırma ve Sıralama](#13-karşılaştırma-ve-sıralama)
14. [Takvim Sistemleri](#14-takvim-sistemleri)
15. [Saat Dilimleri (Time Zones)](#15-saat-dilimleri-time-zones)
16. [Biçimlendirme (Formatting)](#16-biçimlendirme-formatting)
17. [Hata Yönetimi](#17-hata-yönetimi)
18. [Gerçek Dünya Kullanım Örüntüleri](#18-gerçek-dünya-kullanım-örüntüleri)
19. [Date → Temporal Göç Rehberi](#19-date--temporal-göç-rehberi)
20. [AI Agent için Karar Ağacı](#20-ai-agent-için-karar-ağacı)
21. [Tüm Özellikler Hızlı Referans](#21-tüm-özellikler-hızlı-referans)

---

## 1. Neden Temporal?

`Date` nesnesinin yıllardır süregelen sorunları:

| Sorun | `Date` | `Temporal` |
|---|---|---|
| Mutability | Setter'lar mevcut nesneyi değiştirir | Tüm nesneler **immutable** |
| Time zone | Yalnızca UTC ve local | Herhangi bir IANA time zone |
| Takvim | Yalnızca Gregorian | 12+ takvim sistemi |
| Tip ayrımı | Her şey tek Date | 8 özelleşmiş tip |
| Nanosecond desteği | Hayır (ms) | Evet (ns) |
| Ay indeksi | 0-tabanlı (0=Ocak) | 1-tabanlı (1=Ocak) |
| Parsing tutarlılığı | Tutarsız | ISO 8601 standartı |
| DST yönetimi | Manuel | Otomatik |

```js
// Date — ne kadar tehlikeli
const d = new Date(2026, 0, 1); // 0 = Ocak — ay indeksi hatası
d.setMonth(13);                 // Sessizce yanlış hesaplar

// Temporal — güvenli
const pd = Temporal.PlainDate.from({ year: 2026, month: 1, day: 1 }); // 1 = Ocak
const next = pd.add({ months: 13 }); // Yeni nesne döner, orijinal değişmez
```

---

## 2. Tip Sistemi Haritası

```
Temporal
├── Now                    ← Mevcut zamanı almak için yardımcı namespace
│
├── Instant                ← UTC'de kesin bir an (nanosecond hassasiyeti)
├── ZonedDateTime          ← Kesin an + time zone + takvim (en kapsamlı)
│
├── PlainDateTime          ← Tarih + saat, time zone yok
├── PlainDate              ← Sadece tarih (yıl/ay/gün)
│   ├── PlainYearMonth     ← Sadece yıl + ay
│   └── PlainMonthDay      ← Sadece ay + gün (tekrarlayan etkinlikler)
├── PlainTime              ← Sadece saat
│
└── Duration               ← İki zaman noktası arasındaki süre
```

### Ne zaman hangi tip?

| Senaryo | Kullanılacak Tip |
|---|---|
| Log timestamp, veritabanı kaydı, UTC anı | `Temporal.Instant` |
| Toplantı/randevu (saat dilimi önemli) | `Temporal.ZonedDateTime` |
| Doğum günü, son tarih (saat yok) | `Temporal.PlainDate` |
| Alarm, uyku saati (tarih yok) | `Temporal.PlainTime` |
| Form girişi (kullanıcı tz bilmiyoruz) | `Temporal.PlainDateTime` |
| Aylık rapor, abonelik dönemi | `Temporal.PlainYearMonth` |
| Tatil günleri (yıl bağımsız) | `Temporal.PlainMonthDay` |
| Hesaplama farkı | `Temporal.Duration` |

---

## 3. Temporal.Now — Anlık Zaman

`Temporal.Now` bir namespace'dir, constructor değildir.

```js
// Mevcut UTC anı (Instant)
const now = Temporal.Now.instant();
console.log(now.toString()); // "2026-06-05T10:30:00.123456789Z"

// Sistem time zone'unda ZonedDateTime
const zdt = Temporal.Now.zonedDateTimeISO();
console.log(zdt.toString()); // "2026-06-05T13:30:00.123456789+03:00[Europe/Istanbul]"

// Belirli bir time zone'da ZonedDateTime
const zdtNY = Temporal.Now.zonedDateTimeISO('America/New_York');

// Saat dilimi olmadan PlainDateTime (local saat)
const pdt = Temporal.Now.plainDateTimeISO();
console.log(pdt.toString()); // "2026-06-05T13:30:00.123456789"

// Sadece tarih
const today = Temporal.Now.plainDateISO();
console.log(today.toString()); // "2026-06-05"

// Sadece saat
const time = Temporal.Now.plainTimeISO();
console.log(time.toString()); // "13:30:00.123456789"

// Sistem time zone kimliği
const tz = Temporal.Now.timeZoneId();
console.log(tz); // "Europe/Istanbul"
```

### Temporal.Now Metod Özeti

| Metod | Dönüş Tipi | Açıklama |
|---|---|---|
| `Now.instant()` | `Instant` | UTC anı |
| `Now.zonedDateTimeISO(tz?)` | `ZonedDateTime` | Gregorian, tz ile |
| `Now.zonedDateTime(cal, tz?)` | `ZonedDateTime` | Özel takvim ile |
| `Now.plainDateTimeISO(tz?)` | `PlainDateTime` | Gregorian, tz yok |
| `Now.plainDateTime(cal, tz?)` | `PlainDateTime` | Özel takvim |
| `Now.plainDateISO(tz?)` | `PlainDate` | Sadece tarih |
| `Now.plainDate(cal, tz?)` | `PlainDate` | Özel takvim |
| `Now.plainTimeISO(tz?)` | `PlainTime` | Sadece saat |
| `Now.timeZoneId()` | `string` | Sistem tz kimliği |

---

## 4. Temporal.Instant

UTC'de kesin bir an. Nanosecond hassasiyetiyle Unix epoch'tan itibaren hesaplanır. Takvim veya time zone bilgisi taşımaz.

### Oluşturma

```js
// Mevcut an
const now = Temporal.Now.instant();

// ISO 8601 string'den (Z veya offset zorunlu)
const i1 = Temporal.Instant.from('2026-06-05T10:30:00Z');
const i2 = Temporal.Instant.from('2026-06-05T13:30:00+03:00');

// Epoch değerlerinden
const i3 = Temporal.Instant.fromEpochMilliseconds(Date.now());
const i4 = Temporal.Instant.fromEpochNanoseconds(1749123456789000000n); // BigInt

// Constructor (nanoseconds)
const i5 = new Temporal.Instant(1749123456789000000n);
```

### Özellikler

```js
const instant = Temporal.Instant.from('2026-06-05T10:30:00.123456789Z');

instant.epochSeconds;       // 1749123000  (number)
instant.epochMilliseconds;  // 1749123000123  (number)
instant.epochMicroseconds;  // 1749123000123456n  (BigInt)
instant.epochNanoseconds;   // 1749123000123456789n  (BigInt)
```

### Metodlar

```js
const a = Temporal.Instant.from('2026-01-01T00:00:00Z');
const b = Temporal.Instant.from('2026-06-01T00:00:00Z');

// Aritmetik (sadece saat cinsinden Duration ile)
const later = a.add({ hours: 24, minutes: 30 });
const earlier = b.subtract({ days: 5 }); // gün de kullanılabilir

// Fark
const diff = a.until(b, { smallestUnit: 'hours' });
// veya
const diff2 = b.since(a, { largestUnit: 'days' });

// Karşılaştırma
Temporal.Instant.compare(a, b); // -1 | 0 | 1
a.equals(b); // false

// Dönüşüm
const zdt = instant.toZonedDateTimeISO('Europe/Istanbul');
const zdtHebrew = instant.toZonedDateTime({ timeZone: 'Asia/Jerusalem', calendar: 'hebrew' });

// Yuvarlama
const rounded = instant.round({ smallestUnit: 'second' });
const rounded2 = instant.round({ smallestUnit: 'minute', roundingMode: 'floor' });

// String
instant.toString();                          // ISO 8601
instant.toString({ timeZone: 'UTC' });       // UTC offset
instant.toJSON();                            // ISO 8601 (JSON için)
instant.toLocaleString('tr-TR');             // Yerelleştirilmiş
```

### Yuvarlama Modları

| Mode | Açıklama |
|---|---|
| `'halfExpand'` | Standart yuvarlama (varsayılan) |
| `'ceil'` | Yukarı yuvarla |
| `'floor'` | Aşağı yuvarla |
| `'trunc'` | Sıfıra doğru yuvarla |
| `'halfCeil'` | Yarı değerde yukarı |
| `'halfFloor'` | Yarı değerde aşağı |
| `'halfTrunc'` | Yarı değerde sıfıra |
| `'halfEven'` | Banker's rounding |

---

## 5. Temporal.ZonedDateTime

En kapsamlı tip. Kesin bir anı, time zone'u ve takvimi bir arada tutar. DST geçişlerini otomatik yönetir.

### Oluşturma

```js
// ISO 8601 string (offset + IANA zone zorunlu)
const zdt1 = Temporal.ZonedDateTime.from(
  '2026-06-05T13:30:00+03:00[Europe/Istanbul]'
);

// Nesne literal
const zdt2 = Temporal.ZonedDateTime.from({
  year: 2026, month: 6, day: 5,
  hour: 13, minute: 30, second: 0,
  timeZone: 'Europe/Istanbul'
});

// Instant + zone
const instant = Temporal.Now.instant();
const zdt3 = instant.toZonedDateTimeISO('America/New_York');

// PlainDateTime + zone
const plain = Temporal.PlainDateTime.from('2026-06-05T13:30:00');
const zdt4 = plain.toZonedDateTime('Europe/Istanbul');

// Constructor (epoch nanoseconds + timeZone + calendar)
const zdt5 = new Temporal.ZonedDateTime(
  1749123456789000000n,
  'Europe/Istanbul',
  'iso8601'
);
```

### Özellikler

```js
const zdt = Temporal.ZonedDateTime.from('2026-06-05T13:30:45.123456789+03:00[Europe/Istanbul]');

// Tarih bileşenleri
zdt.year;           // 2026
zdt.month;          // 6
zdt.monthCode;      // "M06"
zdt.day;            // 5
zdt.dayOfWeek;      // 5 (1=Pzt, 7=Paz)
zdt.dayOfYear;      // 156
zdt.weekOfYear;     // 23
zdt.daysInMonth;    // 30
zdt.daysInYear;     // 365
zdt.inLeapYear;     // false

// Saat bileşenleri
zdt.hour;           // 13
zdt.minute;         // 30
zdt.second;         // 45
zdt.millisecond;    // 123
zdt.microsecond;    // 456
zdt.nanosecond;     // 789

// Zone bilgisi
zdt.timeZoneId;     // "Europe/Istanbul"
zdt.offset;         // "+03:00"
zdt.offsetNanoseconds; // 10800000000000

// Epoch değerleri
zdt.epochSeconds;       // number
zdt.epochMilliseconds;  // number
zdt.epochNanoseconds;   // BigInt

// Takvim
zdt.calendarId;     // "iso8601"
```

### Metodlar

```js
const zdt = Temporal.ZonedDateTime.from('2026-06-05T09:00:00[Europe/Istanbul]');

// Aritmetik
const tomorrow = zdt.add({ days: 1 });
const nextMonth = zdt.add({ months: 1 });
const lastWeek = zdt.subtract({ weeks: 1 });

// Alan güncelleme (yeni nesne döner)
const newTime = zdt.with({ hour: 15, minute: 0 });
const newZone = zdt.withTimeZone('America/New_York');
const newCal  = zdt.withCalendar('persian');

// Fark
const diff = zdt.until(other, {
  largestUnit: 'days',
  smallestUnit: 'minutes',
  roundingMode: 'floor'
});

// Yuvarlama
const rounded = zdt.round({ smallestUnit: 'hour', roundingMode: 'ceil' });

// Başlangıç/bitiş
const startOfDay = zdt.startOfDay(); // Günün ilk anı (DST aware!)

// Karşılaştırma
Temporal.ZonedDateTime.compare(a, b);
zdt.equals(other);

// Dönüşüm
zdt.toInstant();
zdt.toPlainDate();
zdt.toPlainTime();
zdt.toPlainDateTime();

// String
zdt.toString();
zdt.toJSON();
zdt.toLocaleString('tr-TR', { dateStyle: 'full', timeStyle: 'long' });
```

### DST Güvenli Aritmetik

```js
// ABD'de DST geçişi: 8 Mart 2026 02:00 → 03:00 (1 saat atlanır)
const before = Temporal.ZonedDateTime.from('2026-03-08T01:00:00[America/New_York]');

// 1 saat ekle — DST farkında, gerçek duvar saatini hesaplar
const after = before.add({ hours: 1 });
console.log(after.toString());
// "2026-03-08T03:00:00-04:00[America/New_York]" (02:00 atlandı)

// startOfDay() DST günlerinde 23 saatlik gün de döndürebilir
const dstDay = Temporal.ZonedDateTime.from('2026-03-08T12:00:00[America/New_York]');
console.log(dstDay.startOfDay().hoursInDay); // 23
```

---

## 6. Temporal.PlainDateTime

Saat dilimi bilgisi olmayan tarih + saat kombinasyonu. Form girdileri veya takvim sistemi olmayan durumlar için idealdir.

### Oluşturma

```js
// String
const pdt1 = Temporal.PlainDateTime.from('2026-06-05T13:30:00');
const pdt2 = Temporal.PlainDateTime.from('2026-06-05T13:30:00.123456789');

// Nesne
const pdt3 = Temporal.PlainDateTime.from({
  year: 2026, month: 6, day: 5,
  hour: 13, minute: 30, second: 0
});

// Constructor
const pdt4 = new Temporal.PlainDateTime(2026, 6, 5, 13, 30, 0);

// Mevcut zaman
const now = Temporal.Now.plainDateTimeISO();
```

### Özellikler

`PlainDate` + `PlainTime` özelliklerinin tamamına sahiptir (time zone hariç):

```js
const pdt = Temporal.PlainDateTime.from('2026-06-05T13:30:45.123');

pdt.year;        // 2026
pdt.month;       // 6
pdt.day;         // 5
pdt.hour;        // 13
pdt.minute;      // 30
pdt.second;      // 45
pdt.millisecond; // 123
pdt.dayOfWeek;   // 5
pdt.calendarId;  // "iso8601"
```

### Metodlar

```js
const pdt = Temporal.PlainDateTime.from('2026-06-05T09:00:00');

// Aritmetik
pdt.add({ years: 1, months: 2, days: 3 });
pdt.subtract({ hours: 5 });

// Güncelleme
pdt.with({ year: 2027, hour: 10 });

// Fark
pdt.until(other, { largestUnit: 'days' });
pdt.since(other, { largestUnit: 'months' });

// Yuvarlama
pdt.round({ smallestUnit: 'minute' });

// Karşılaştırma
Temporal.PlainDateTime.compare(a, b);
pdt.equals(other);

// Dönüşüm
pdt.toZonedDateTime('Europe/Istanbul'); // Time zone ekle
pdt.toPlainDate();
pdt.toPlainTime();

// String
pdt.toString();
pdt.toLocaleString('tr-TR');
```

---

## 7. Temporal.PlainDate

Yalnızca takvim tarihi. Saat veya time zone bilgisi yoktur.

### Oluşturma

```js
// String
const d1 = Temporal.PlainDate.from('2026-06-05');

// Nesne
const d2 = Temporal.PlainDate.from({ year: 2026, month: 6, day: 5 });

// Constructor
const d3 = new Temporal.PlainDate(2026, 6, 5);

// Bugün
const today = Temporal.Now.plainDateISO();
```

### Özellikler

```js
const date = Temporal.PlainDate.from('2026-06-05');

date.year;          // 2026
date.month;         // 6
date.monthCode;     // "M06"
date.day;           // 5
date.dayOfWeek;     // 5 (1=Pzt, 7=Paz)
date.dayOfYear;     // 156
date.weekOfYear;    // 23
date.yearOfWeek;    // 2026
date.daysInMonth;   // 30
date.daysInYear;    // 365
date.monthsInYear;  // 12
date.inLeapYear;    // false
date.calendarId;    // "iso8601"
```

### Metodlar

```js
const date = Temporal.PlainDate.from('2026-06-05');

// Aritmetik
const nextWeek   = date.add({ weeks: 1 });
const lastMonth  = date.subtract({ months: 1 });
const nextQuarter = date.add({ months: 3 });

// Güncelleme
const firstOfMonth = date.with({ day: 1 });
const lastOfMonth  = date.with({ day: date.daysInMonth });

// Fark
const diff = date.until(other, { largestUnit: 'months', smallestUnit: 'days' });
const diff2 = date.since(other);

// Karşılaştırma
Temporal.PlainDate.compare(a, b); // -1 | 0 | 1
date.equals(other);

// Dönüşüm
date.toZonedDateTime('Europe/Istanbul');
date.toZonedDateTime({ timeZone: 'UTC', plainTime: Temporal.PlainTime.from('09:00') });
date.toPlainDateTime(Temporal.PlainTime.from('12:00'));
date.toPlainYearMonth();
date.toPlainMonthDay();

// String
date.toString();          // "2026-06-05"
date.toJSON();            // "2026-06-05"
date.toLocaleString('tr-TR', { dateStyle: 'long' }); // "5 Haziran 2026"
```

### Pratik: Ayın son iş günü

```js
function lastBusinessDay(year, month) {
  let date = Temporal.PlainDate.from({ year, month, day: 1 })
                               .with({ day: 0 }); // bir sonraki ayın 0. günü = bu ayın sonu
  // day: 0 trick çalışmaz, doğru yol:
  let lastDay = Temporal.PlainDate.from({ year, month }).with({ day: 99999 });
  // Doğru:
  lastDay = Temporal.PlainDate.from({ year, month, day: 1 }).add({ months: 1 }).subtract({ days: 1 });
  while (lastDay.dayOfWeek > 5) { // 6=Cumartesi, 7=Pazar
    lastDay = lastDay.subtract({ days: 1 });
  }
  return lastDay;
}

const last = lastBusinessDay(2026, 6);
console.log(last.toString()); // "2026-06-30"
```

---

## 8. Temporal.PlainTime

Yalnızca saat bilgisi. Tarih veya time zone yoktur.

### Oluşturma

```js
const t1 = Temporal.PlainTime.from('13:30:45');
const t2 = Temporal.PlainTime.from('13:30:45.123456789');
const t3 = Temporal.PlainTime.from({ hour: 13, minute: 30, second: 45 });
const t4 = new Temporal.PlainTime(13, 30, 45, 123, 456, 789);
const now = Temporal.Now.plainTimeISO();
```

### Özellikler

```js
const time = Temporal.PlainTime.from('13:30:45.123456789');

time.hour;        // 13
time.minute;      // 30
time.second;      // 45
time.millisecond; // 123
time.microsecond; // 456
time.nanosecond;  // 789
```

### Metodlar

```js
const time = Temporal.PlainTime.from('09:00:00');

// Aritmetik (gün sınırını geçerse sarar)
time.add({ hours: 3, minutes: 30 });     // 12:30:00
time.add({ hours: 20 });                  // 05:00:00 (ertesi gün)
time.subtract({ minutes: 15 });           // 08:45:00

// Güncelleme
time.with({ hour: 14 }); // 14:00:00

// Fark
time.until(other, { largestUnit: 'hours' });
time.since(other);

// Yuvarlama
time.round({ smallestUnit: 'minute', roundingMode: 'ceil' });

// Karşılaştırma
Temporal.PlainTime.compare(a, b);
time.equals(other);

// Dönüşüm
time.toPlainDateTime(Temporal.PlainDate.from('2026-06-05'));

// String
time.toString(); // "09:00:00"
time.toLocaleString('tr-TR', { timeStyle: 'short' }); // "09:00"
```

---

## 9. Temporal.PlainYearMonth

Yalnızca yıl ve ay. Faturalandırma dönemleri, aylık raporlar için idealdir.

### Oluşturma

```js
const ym1 = Temporal.PlainYearMonth.from('2026-06');
const ym2 = Temporal.PlainYearMonth.from({ year: 2026, month: 6 });
const ym3 = new Temporal.PlainYearMonth(2026, 6);
```

### Özellikler ve Metodlar

```js
const ym = Temporal.PlainYearMonth.from('2026-06');

ym.year;         // 2026
ym.month;        // 6
ym.monthCode;    // "M06"
ym.daysInMonth;  // 30
ym.daysInYear;   // 365
ym.inLeapYear;   // false
ym.monthsInYear; // 12
ym.calendarId;   // "iso8601"

// Aritmetik
ym.add({ months: 3 });     // 2026-09
ym.subtract({ years: 1 }); // 2025-06

// Dönüşüm — gün belirtmek gerekir
const firstDay = ym.toPlainDate({ day: 1 });
const lastDay  = ym.toPlainDate({ day: ym.daysInMonth });

// Karşılaştırma
Temporal.PlainYearMonth.compare(a, b);
ym.equals(other);

ym.toString(); // "2026-06"
```

---

## 10. Temporal.PlainMonthDay

Yalnızca ay ve gün. Yıl bağımsız tekrarlayan etkinlikler için (doğum günleri, tatiller).

### Oluşturma

```js
const md1 = Temporal.PlainMonthDay.from('12-25');    // Noel
const md2 = Temporal.PlainMonthDay.from('--12-25');  // ISO alternatif format
const md3 = Temporal.PlainMonthDay.from({ month: 12, day: 25 });
const md4 = new Temporal.PlainMonthDay(12, 25);
```

### Özellikler ve Metodlar

```js
const md = Temporal.PlainMonthDay.from('12-25');

md.month;      // 12
md.monthCode;  // "M12"
md.day;        // 25
md.calendarId; // "iso8601"

// Yıl ile birleştirerek PlainDate'e dönüştür
const noel2026 = md.toPlainDate({ year: 2026 }); // 2026-12-25
const noel2027 = md.toPlainDate({ year: 2027 }); // 2027-12-25

md.equals(other);
md.toString(); // "12-25"
```

---

## 11. Temporal.Duration

İki zaman noktası arasındaki farkı temsil eder. İzole edilmiş bir süre değeridir.

### Oluşturma

```js
// Nesne
const d1 = Temporal.Duration.from({ years: 1, months: 2, days: 3 });
const d2 = Temporal.Duration.from({ hours: 8, minutes: 30 });

// ISO 8601 Duration string (P[n]Y[n]M[n]DT[n]H[n]M[n]S)
const d3 = Temporal.Duration.from('P1Y2M3DT4H30M');
const d4 = Temporal.Duration.from('PT2H30M');

// Constructor
const d5 = new Temporal.Duration(1, 2, 0, 3, 4, 30, 0, 0, 0, 0);
//  yıl, ay, hafta, gün, saat, dakika, saniye, ms, µs, ns
```

### Özellikler

```js
const d = Temporal.Duration.from({ years: 1, months: 6, days: 15, hours: 2 });

d.years;        // 1
d.months;       // 6
d.weeks;        // 0
d.days;         // 15
d.hours;        // 2
d.minutes;      // 0
d.seconds;      // 0
d.milliseconds; // 0
d.microseconds; // 0
d.nanoseconds;  // 0
d.sign;         // 1 (pozitif), -1 (negatif), 0 (sıfır)
d.blank;        // false (tüm alanlar sıfır ise true)
```

### Metodlar

```js
const d = Temporal.Duration.from({ days: 5, hours: 3 });

// Aritmetik
d.add({ hours: 2 });       // { days: 5, hours: 5 }
d.subtract({ days: 1 });   // { days: 4, hours: 3 }

// Negasyon ve mutlak değer
d.negated();   // { days: -5, hours: -3 }
d.abs();       // Her zaman pozitif

// Yuvarlama / Denge
// "Denge" birimleri üst birime taşır
const big = Temporal.Duration.from({ hours: 25 });
const balanced = big.round({ largestUnit: 'days' });
// → { days: 1, hours: 1 }

// Göreli denge (ay/yıl için referans tarihi gerekir)
const dur = Temporal.Duration.from({ months: 14 });
const rel = Temporal.PlainDate.from('2026-01-01');
const rounded = dur.round({ largestUnit: 'years', relativeTo: rel });
// → { years: 1, months: 2 }

// Toplam (tek birime dönüştür)
const totalHours = d.total({ unit: 'hours' }); // number
const totalMins  = d.total({ unit: 'minutes', relativeTo: rel });

// Karşılaştırma
Temporal.Duration.compare(d1, d2, { relativeTo: rel });

// String
d.toString();  // "P5DT3H"
d.toJSON();    // "P5DT3H"
```

### Duration İşaret Kuralları

```js
// Tüm alanlar aynı işarette olmalıdır!
Temporal.Duration.from({ days: 5, hours: -3 }); // HATA — karışık işaret
Temporal.Duration.from({ days: -5, hours: -3 }); // Geçerli — negatif süre
```

---

## 12. Tipler Arası Dönüşüm Tablosu

### Dönüşüm Metodları

```js
// ─── Instant ─────────────────────────────────────────────────
instant.toZonedDateTimeISO('Europe/Istanbul')
instant.toZonedDateTime({ timeZone: 'UTC', calendar: 'iso8601' })

// ─── ZonedDateTime ───────────────────────────────────────────
zdt.toInstant()
zdt.toPlainDateTime()
zdt.toPlainDate()
zdt.toPlainTime()
zdt.toPlainYearMonth()
zdt.toPlainMonthDay()
zdt.withTimeZone('America/New_York')      // Yeni zone, aynı an
zdt.withCalendar('persian')              // Yeni takvim

// ─── PlainDateTime ────────────────────────────────────────────
pdt.toZonedDateTime('Europe/Istanbul')   // Time zone ekle
pdt.toPlainDate()
pdt.toPlainTime()

// ─── PlainDate ────────────────────────────────────────────────
date.toZonedDateTime('Europe/Istanbul')                     // Gece yarısı
date.toZonedDateTime({ timeZone: 'UTC', plainTime: t })    // Belirli saat ile
date.toPlainDateTime(time)              // PlainTime ile birleştir
date.toPlainYearMonth()
date.toPlainMonthDay()

// ─── PlainYearMonth ───────────────────────────────────────────
ym.toPlainDate({ day: 1 })

// ─── PlainMonthDay ────────────────────────────────────────────
md.toPlainDate({ year: 2026 })

// ─── PlainTime ────────────────────────────────────────────────
time.toPlainDateTime(date)

// ─── Date (eski) ←→ Temporal ──────────────────────────────────
// Date → Instant
const inst = Temporal.Instant.fromEpochMilliseconds(legacyDate.getTime());

// Instant → Date (gerekirse)
const legacyDate = new Date(inst.epochMilliseconds);
```

### Dönüşüm Akış Şeması (Hızlı Referans)

```
Instant
  ↕ toZonedDateTimeISO / toInstant
ZonedDateTime
  ↕ toPlainDateTime / toZonedDateTime
PlainDateTime
  ↕ toPlainDate / toPlainTime / toPlainDateTime
PlainDate  ←→  PlainTime
  ↕               ↕
PlainYearMonth  PlainMonthDay
```

---

## 13. Karşılaştırma ve Sıralama

### Statik Compare

```js
// -1 (a < b), 0 (a === b), 1 (a > b)
Temporal.Instant.compare(a, b)
Temporal.ZonedDateTime.compare(a, b)
Temporal.PlainDateTime.compare(a, b)
Temporal.PlainDate.compare(a, b)
Temporal.PlainTime.compare(a, b)
Temporal.PlainYearMonth.compare(a, b)
Temporal.PlainMonthDay.compare(a, b)
Temporal.Duration.compare(d1, d2, { relativeTo }) // relativeTo zorunlu olabilir
```

### Equals

```js
date1.equals(date2) // boolean — tam eşitlik
```

### Dizi Sıralama

```js
const dates = [
  Temporal.PlainDate.from('2026-12-25'),
  Temporal.PlainDate.from('2026-01-01'),
  Temporal.PlainDate.from('2026-06-15'),
];

dates.sort(Temporal.PlainDate.compare);
// → [2026-01-01, 2026-06-15, 2026-12-25]

// Ters sıralama
dates.sort((a, b) => Temporal.PlainDate.compare(b, a));
```

### Aralık Kontrolü

```js
function isInRange(date, start, end) {
  return (
    Temporal.PlainDate.compare(date, start) >= 0 &&
    Temporal.PlainDate.compare(date, end) <= 0
  );
}

const target = Temporal.PlainDate.from('2026-06-15');
const start  = Temporal.PlainDate.from('2026-06-01');
const end    = Temporal.PlainDate.from('2026-06-30');

console.log(isInRange(target, start, end)); // true
```

---

## 14. Takvim Sistemleri

Temporal, ISO 8601 (varsayılan) dışında birden fazla takvimi destekler.

### Desteklenen Takvimler

| ID | Takvim |
|---|---|
| `iso8601` | ISO / Gregorian (varsayılan) |
| `hebrew` | İbrani takvimi |
| `chinese` | Çin takvimi |
| `coptic` | Kıpti takvimi |
| `ethiopic` | Etiyopya takvimi |
| `gregory` | Proleptic Gregorian |
| `indian` | Hint ulusal takvimi |
| `islamic` | İslam takvimi (çeşitleri) |
| `japanese` | Japon takvimi (era bilgisi ile) |
| `persian` | Fars / İran takvimi |
| `roc` | Çin Cumhuriyeti takvimi |
| `buddhist` | Budist takvimi |

### Kullanım

```js
// Hicri takvimde mevcut tarih
const islamicDate = Temporal.Now.plainDateISO().withCalendar('islamic-umalqura');
console.log(islamicDate.toString()); // "1447-11-08[u-ca=islamic-umalqura]"

// Japon era bilgisi
const jpDate = Temporal.PlainDate.from('2026-06-05').withCalendar('japanese');
console.log(jpDate.era);      // "reiwa"
console.log(jpDate.eraYear);  // 8

// ISO → Persian dönüşüm
const persian = Temporal.PlainDate.from('2026-06-05').withCalendar('persian');
console.log(persian.year);  // 1405
console.log(persian.month); // 3
console.log(persian.day);   // 15

// ZonedDateTime ile takvim
const zdt = Temporal.Now.zonedDateTime('islamic-umalqura', 'Asia/Riyadh');
console.log(zdt.month);      // Hicri ay numarası
console.log(zdt.calendarId); // "islamic-umalqura"
```

---

## 15. Saat Dilimleri (Time Zones)

### IANA Time Zone Kimlikleri

```js
// Yaygın time zone'lar
'UTC'
'Europe/Istanbul'
'Europe/London'
'Europe/Paris'
'America/New_York'
'America/Los_Angeles'
'America/Chicago'
'Asia/Tokyo'
'Asia/Dubai'
'Asia/Kolkata'
'Australia/Sydney'
'Pacific/Auckland'

// Sistem time zone'u
const localTZ = Temporal.Now.timeZoneId();
```

### Time Zone Dönüşümleri

```js
// Bir anı farklı zone'larda göster
const meeting = Temporal.Instant.from('2026-06-05T10:00:00Z');

const istanbul  = meeting.toZonedDateTimeISO('Europe/Istanbul');
const newYork   = meeting.toZonedDateTimeISO('America/New_York');
const tokyo     = meeting.toZonedDateTimeISO('Asia/Tokyo');

console.log(istanbul.toString());  // 2026-06-05T13:00:00+03:00[Europe/Istanbul]
console.log(newYork.toString());   // 2026-06-05T06:00:00-04:00[America/New_York]
console.log(tokyo.toString());     // 2026-06-05T19:00:00+09:00[Asia/Tokyo]

// Offset sorgulama
const zdt = Temporal.ZonedDateTime.from('2026-06-05T13:00:00[Europe/Istanbul]');
console.log(zdt.offset);             // "+03:00"
console.log(zdt.offsetNanoseconds); // 10800000000000
```

### Belirsizlik (Ambiguity) ve Yokluk (Gap)

DST geçişlerinde bazı duvar saatleri ya iki kez oluşur (belirsiz) ya da hiç oluşmaz (boşluk):

```js
// DST geçiş boşluğu (02:00 → 03:00 — 02:30 yoktur)
const gapTime = Temporal.ZonedDateTime.from(
  '2026-03-08T02:30:00[America/New_York]',
  { disambiguation: 'compatible' } // Varsayılan — boşluğu atla
);
// Seçenekler:
// 'compatible' — önceki ofseti kullan (varsayılan)
// 'earlier'    — geçiş öncesi
// 'later'      — geçiş sonrası
// 'reject'     — hata fırlat
```

---

## 16. Biçimlendirme (Formatting)

### toLocaleString

Tüm Temporal tipleri `toLocaleString(locale, options)` metoduna sahiptir.

```js
const date = Temporal.PlainDate.from('2026-06-05');
const time = Temporal.PlainTime.from('13:30:00');
const zdt  = Temporal.ZonedDateTime.from('2026-06-05T13:30:00+03:00[Europe/Istanbul]');

// Türkçe
date.toLocaleString('tr-TR', { dateStyle: 'full' });
// → "5 Haziran 2026 Cuma"

date.toLocaleString('tr-TR', { dateStyle: 'long' });
// → "5 Haziran 2026"

time.toLocaleString('tr-TR', { timeStyle: 'short' });
// → "13:30"

zdt.toLocaleString('tr-TR', { dateStyle: 'medium', timeStyle: 'short' });
// → "5 Haz 2026, 13:30"

// İngilizce
date.toLocaleString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
// → "Friday, June 5, 2026"
```

### Intl.DateTimeFormat ile

```js
const formatter = new Intl.DateTimeFormat('tr-TR', {
  calendar: 'iso8601',
  timeZone: 'Europe/Istanbul',
  dateStyle: 'full',
  timeStyle: 'long'
});

const zdt = Temporal.Now.zonedDateTimeISO('Europe/Istanbul');
console.log(formatter.format(zdt)); // Desteklenen platformlarda çalışır
```

### toString Seçenekleri

```js
const instant = Temporal.Instant.from('2026-06-05T10:00:00Z');

instant.toString(); // "2026-06-05T10:00:00Z"
instant.toString({ fractionalSecondDigits: 3 }); // "2026-06-05T10:00:00.000Z"
instant.toString({ fractionalSecondDigits: 0 }); // "2026-06-05T10:00:00Z"
instant.toString({ smallestUnit: 'minute' }); // "2026-06-05T10:00Z"

const date = Temporal.PlainDate.from('2026-06-05');
date.toString(); // "2026-06-05"

const zdt = Temporal.ZonedDateTime.from('2026-06-05T13:30:00+03:00[Europe/Istanbul]');
zdt.toString({ timeZoneName: 'never' });   // "2026-06-05T13:30:00+03:00"
zdt.toString({ offset: 'never' });         // "2026-06-05T13:30:00[Europe/Istanbul]"
zdt.toString({ calendarName: 'always' });  // "2026-06-05T13:30:00+03:00[Europe/Istanbul][u-ca=iso8601]"
```

---

## 17. Hata Yönetimi

### Yaygın Hatalar

```js
// 1. Geçersiz tarih
try {
  Temporal.PlainDate.from('2026-02-30'); // Şubat'ta 30. gün yok
} catch (e) {
  console.log(e instanceof RangeError); // true
}

// 2. Geçersiz ISO string
try {
  Temporal.Instant.from('2026-06-05'); // Offset/Z zorunlu
} catch (e) {
  // RangeError
}

// 3. Karışık Duration işareti
try {
  Temporal.Duration.from({ days: 5, hours: -3 });
} catch (e) {
  // RangeError: Mixed signs
}

// 4. Sınır dışı değer
try {
  Temporal.PlainDate.from({ year: 999999999, month: 1, day: 1 });
} catch (e) {
  // RangeError
}
```

### Overflow Seçenekleri

```js
// 'constrain' (varsayılan) — geçersiz değerleri sınırlar
Temporal.PlainDate.from('2026-02-30', { overflow: 'constrain' });
// → 2026-02-28

// 'reject' — hata fırlatır
Temporal.PlainDate.from('2026-02-30', { overflow: 'reject' });
// → RangeError

// with() ile
const date = Temporal.PlainDate.from('2026-01-31');
date.with({ month: 2 }, { overflow: 'constrain' }); // 2026-02-28
date.with({ month: 2 }, { overflow: 'reject' });    // RangeError
```

---

## 18. Gerçek Dünya Kullanım Örüntüleri

### 18.1 API Timestamp Saklama ve Okuma

```js
// Kayıt: Her zaman UTC Instant olarak sakla
function recordEvent(eventData) {
  return {
    ...eventData,
    createdAt: Temporal.Now.instant().toString(), // "2026-06-05T10:30:00.123Z"
    updatedAt: Temporal.Now.instant().toString()
  };
}

// Okuma: Kullanıcı time zone'una çevir
function displayTimestamp(isoString, userTimeZone) {
  const instant = Temporal.Instant.from(isoString);
  const zdt = instant.toZonedDateTimeISO(userTimeZone);
  return zdt.toLocaleString('tr-TR', { dateStyle: 'medium', timeStyle: 'short' });
}

console.log(displayTimestamp('2026-06-05T10:30:00Z', 'Europe/Istanbul'));
// → "5 Haz 2026, 13:30"
```

### 18.2 Toplantı Planlama (Multi-Timezone)

```js
function scheduleMeeting(
  hostDateTimeStr, // "2026-06-10T14:00:00"
  hostTimeZone,    // "America/New_York"
  attendeeZones    // ["Europe/Istanbul", "Asia/Tokyo"]
) {
  const hostLocal = Temporal.PlainDateTime.from(hostDateTimeStr);
  const hostZDT = hostLocal.toZonedDateTime(hostTimeZone);
  const hostInstant = hostZDT.toInstant();

  const schedule = {
    host: {
      zone: hostTimeZone,
      time: hostZDT.toLocaleString('en-US', { timeStyle: 'short', dateStyle: 'medium' })
    },
    attendees: attendeeZones.map(tz => ({
      zone: tz,
      time: hostInstant.toZonedDateTimeISO(tz)
                        .toLocaleString('en-US', { timeStyle: 'short', dateStyle: 'medium' })
    }))
  };

  return schedule;
}

const result = scheduleMeeting(
  '2026-06-10T14:00:00',
  'America/New_York',
  ['Europe/Istanbul', 'Asia/Tokyo']
);
console.log(result);
/*
{
  host:      { zone: 'America/New_York',  time: 'Jun 10, 2026, 2:00 PM' },
  attendees: [
    { zone: 'Europe/Istanbul', time: 'Jun 10, 2026, 9:00 PM' },
    { zone: 'Asia/Tokyo',      time: 'Jun 11, 2026, 3:00 AM' }
  ]
}
*/
```

### 18.3 Süre Hesaplama (İş Süreçleri)

```js
// İki tarih arasındaki iş günü sayısı
function workingDaysBetween(startStr, endStr) {
  let current = Temporal.PlainDate.from(startStr);
  const end   = Temporal.PlainDate.from(endStr);
  let count = 0;

  while (Temporal.PlainDate.compare(current, end) < 0) {
    if (current.dayOfWeek <= 5) count++; // 1-5 = Pzt-Cum
    current = current.add({ days: 1 });
  }
  return count;
}

console.log(workingDaysBetween('2026-06-01', '2026-06-30')); // 22

// SLA hesaplama
function calculateSLA(issueOpenedStr, slaHours) {
  const opened = Temporal.Instant.from(issueOpenedStr);
  const deadline = opened.add({ hours: slaHours });
  return {
    deadline: deadline.toZonedDateTimeISO('UTC').toString(),
    remaining: Temporal.Now.instant().until(deadline, { largestUnit: 'hours' })
  };
}
```

### 18.4 Yaş Hesaplama

```js
function calculateAge(birthDateStr) {
  const birthDate = Temporal.PlainDate.from(birthDateStr);
  const today     = Temporal.Now.plainDateISO();

  const diff = birthDate.until(today, { largestUnit: 'years' });

  return {
    years:  diff.years,
    months: diff.months,
    days:   diff.days,
    nextBirthday: birthDate.with({ year: today.year })
                           .add(
                             Temporal.PlainDate.compare(
                               birthDate.with({ year: today.year }), today
                             ) <= 0 ? { years: 1 } : {}
                           )
  };
}

const age = calculateAge('1990-06-05');
console.log(`Yaş: ${age.years} yıl, ${age.months} ay`);
```

### 18.5 Tekrarlayan Etkinlikler

```js
// Her yıl aynı günde tekrar eden olay
const anniversary = Temporal.PlainMonthDay.from('06-15');

function getNextAnniversary() {
  const today = Temporal.Now.plainDateISO();
  let candidate = anniversary.toPlainDate({ year: today.year });

  if (Temporal.PlainDate.compare(candidate, today) <= 0) {
    candidate = anniversary.toPlainDate({ year: today.year + 1 });
  }
  return candidate;
}

console.log(getNextAnniversary().toString());

// Aylık ödeme tarihleri
function getMonthlyPaymentDates(startStr, count) {
  const start = Temporal.PlainDate.from(startStr);
  return Array.from({ length: count }, (_, i) =>
    start.add({ months: i }).toString()
  );
}
```

### 18.6 Veritabanı Entegrasyonu

```js
// PostgreSQL TIMESTAMPTZ için
const zdt = Temporal.Now.zonedDateTimeISO('UTC');
const pgTimestamp = zdt.toString(); // ISO 8601, PostgreSQL uyumlu

// Okuma
function fromDBTimestamp(pgStr) {
  // PostgreSQL "2026-06-05 10:30:00+00" formatını normalize et
  const normalized = pgStr.replace(' ', 'T');
  return Temporal.Instant.from(normalized);
}

// Unix timestamp (sayısal) ile çalışma
function fromUnixSeconds(seconds) {
  return Temporal.Instant.fromEpochMilliseconds(seconds * 1000);
}

function toUnixSeconds(instant) {
  return instant.epochSeconds;
}
```

### 18.7 Süre Biçimlendirme (Human-Readable)

```js
function formatDuration(duration) {
  const parts = [];
  if (duration.years)   parts.push(`${duration.years} yıl`);
  if (duration.months)  parts.push(`${duration.months} ay`);
  if (duration.days)    parts.push(`${duration.days} gün`);
  if (duration.hours)   parts.push(`${duration.hours} saat`);
  if (duration.minutes) parts.push(`${duration.minutes} dakika`);
  if (duration.seconds) parts.push(`${duration.seconds} saniye`);
  return parts.join(', ') || '0 saniye';
}

const diff = Temporal.PlainDate.from('2026-01-01')
                               .until('2026-06-05', { largestUnit: 'years' });
console.log(formatDuration(diff)); // "5 ay, 4 gün"
```

---

## 19. Date → Temporal Göç Rehberi

### Yaygın Örüntüler

```js
// ── Mevcut zaman ───────────────────────────────────────────
// Eski:
const now = new Date();
const ts  = Date.now();

// Yeni:
const now2 = Temporal.Now.instant();
const ts2  = Temporal.Now.instant().epochMilliseconds;

// ── String'den tarih oluşturma ─────────────────────────────
// Eski (tutarsız parsing):
const d = new Date('2026-06-05T13:30:00');

// Yeni:
const pd = Temporal.PlainDateTime.from('2026-06-05T13:30:00');
// veya time zone ile:
const zdt = Temporal.ZonedDateTime.from('2026-06-05T13:30:00+03:00[Europe/Istanbul]');

// ── Ay indeksi hatası ──────────────────────────────────────
// Eski (0-tabanlı):
const jan = new Date(2026, 0, 1); // 0 = Ocak!

// Yeni (1-tabanlı):
const jan2 = Temporal.PlainDate.from({ year: 2026, month: 1, day: 1 }); // 1 = Ocak

// ── Gün ekleme ─────────────────────────────────────────────
// Eski (mutating):
const d2 = new Date();
d2.setDate(d2.getDate() + 7); // Orijinali değiştirir!

// Yeni (immutable):
const nextWeek = Temporal.Now.plainDateISO().add({ weeks: 1 }); // Yeni nesne

// ── Karşılaştırma ──────────────────────────────────────────
// Eski:
if (date1.getTime() < date2.getTime()) { }

// Yeni:
if (Temporal.PlainDate.compare(date1, date2) < 0) { }

// ── Fark hesaplama ─────────────────────────────────────────
// Eski (manuel ms hesabı):
const diffMs = date2 - date1;
const diffDays = Math.floor(diffMs / 86400000);

// Yeni:
const diff = date1.until(date2, { largestUnit: 'days' });
console.log(diff.days);

// ── Eski Date ile birlikte çalışma ─────────────────────────
// Date → Instant
const inst = Temporal.Instant.fromEpochMilliseconds(legacyDate.getTime());

// Instant → Date (gerektiğinde)
const legacy = new Date(inst.epochMilliseconds);
```

### Kütüphane Karşılaştırması

| İşlem | moment.js | date-fns | Temporal |
|---|---|---|---|
| Kurulum | `npm install` | `npm install` | Dahili (Node 26) |
| Import | `require('moment')` | `import { ... }` | Global |
| Mevcut zaman | `moment()` | `new Date()` | `Temporal.Now.instant()` |
| Ekleme | `.add(7, 'days')` | `addDays(d, 7)` | `.add({ days: 7 })` |
| Fark | `.diff(other, 'days')` | `differenceInDays` | `.until(other)` |
| Format | `.format('YYYY-MM-DD')` | `format(d, 'yyyy-MM-dd')` | `.toLocaleString()` |
| Immutable | ❌ | ✅ | ✅ |
| Time zone | Plugin | date-fns-tz | Dahili |
| Boyut | ~300KB | ~20KB | 0KB |

---

## 20. AI Agent için Karar Ağacı

```
KULLANICI BİR TARİH/ZAMAN İŞLEMİ İSTİYOR
│
├─ Mevcut zamanı al
│   ├─ UTC timestamp → Temporal.Now.instant()
│   ├─ Sistem saatiyle birlikte → Temporal.Now.zonedDateTimeISO()
│   └─ Sadece tarih → Temporal.Now.plainDateISO()
│
├─ Tarih/zaman OLUŞTURMAl
│   ├─ ISO string var mı?
│   │   ├─ Offset/Z içeriyor → Temporal.Instant.from(str) veya ZonedDateTime.from(str)
│   │   ├─ [Zone] içeriyor → Temporal.ZonedDateTime.from(str)
│   │   └─ Sadece tarih/saat → PlainDate/PlainTime/PlainDateTime.from(str)
│   └─ Nesne literal → .from({ year, month, day, ... })
│
├─ DÖNÜŞÜM
│   ├─ Time zone ekle → .toZonedDateTime(tz) veya .toZonedDateTimeISO(tz)
│   ├─ Time zone sil → .toPlainDate() / .toPlainDateTime()
│   └─ Instant ↔ ZonedDateTime → .toInstant() / .toZonedDateTimeISO()
│
├─ ARİTMETİK
│   ├─ Gün/ay/yıl ekle → .add({ days, months, years })
│   ├─ Çıkar → .subtract({ ... })
│   └─ Fark → .until(other, { largestUnit }) veya .since()
│
├─ KARŞILAŞTIRMA
│   ├─ Sıralama → Type.compare(a, b)
│   └─ Eşitlik → a.equals(b)
│
├─ FORMAT
│   ├─ ISO → .toString()
│   ├─ Kullanıcı gösterimi → .toLocaleString(locale, options)
│   └─ Veritabanı → .toString() (ISO 8601)
│
└─ ÖZEL TİP SEÇİMİ
    ├─ Kesin UTC anı → Instant
    ├─ DST farkında → ZonedDateTime
    ├─ Kullanıcı form girdisi (zone bilinmiyor) → PlainDateTime
    ├─ Doğum günü / son tarih → PlainDate
    ├─ Alarm saati → PlainTime
    ├─ Aylık rapor → PlainYearMonth
    ├─ Yıllık tatil → PlainMonthDay
    └─ Hesaplama sonucu → Duration
```

---

## 21. Tüm Özellikler Hızlı Referans

### Tüm Tiplerде Ortak Pattern

```js
// Oluşturma
Type.from(stringOrObject)   // Static factory
new Type(...)               // Constructor
Temporal.Now.typeMethodISO() // Mevcut zaman

// Okuma (immutable, getter'lar)
.year .month .day .hour .minute .second .millisecond .microsecond .nanosecond

// Değiştirme (yeni nesne döner)
.with({ field: value })
.add(durationLike)
.subtract(durationLike)

// Fark
.until(other, { largestUnit, smallestUnit, roundingMode })
.since(other, { largestUnit, smallestUnit, roundingMode })

// Yuvarlama
.round({ smallestUnit, roundingMode })

// Karşılaştırma
Type.compare(a, b)  // Statik: -1 | 0 | 1
.equals(other)       // Instance: boolean

// String
.toString([options])
.toJSON()
.toLocaleString(locale, [options])
```

### Duration Birimleri (smallestUnit / largestUnit)

```
'years' | 'months' | 'weeks' | 'days' |
'hours' | 'minutes' | 'seconds' |
'milliseconds' | 'microseconds' | 'nanoseconds'
```

### Geçerli Aralıklar

| Tip | Geçerli Aralık |
|---|---|
| `Instant` / `ZonedDateTime` | ±10^8 gün (Unix epoch'tan) |
| `PlainDateTime` | -271821-04-19 → +275760-09-13 |
| `PlainDate` | -271821-04-19 → +275760-09-13 |
| `PlainYearMonth` | -271821-04 → +275760-09 |

### Node.js 26 Spesifik Notlar

```js
// Node.js 26'da herhangi bir import ya da flag gerektirmez
// Doğrudan global olarak kullanılabilir:
const now = Temporal.Now.instant();

// Önceki Node.js sürümlerde gerekiyordu (artık gerekmiyor):
// --harmony-temporal flag'i
// @js-temporal/polyfill paketi

// TypeScript kullanıyorsanız:
// tsconfig.json: { "lib": ["ES2026"] }
// veya: npm install --save-dev @types/temporal-spec
```

---

## Kaynaklar

- [MDN Temporal Referansı](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal)
- [TC39 Temporal Proposal Docs](https://tc39.es/proposal-temporal/docs/)
- [Node.js 26.0.0 Release Notes](https://nodejs.org/en/blog/release/v26.0.0)
- [ECMAScript 2026 Specification](https://tc39.es/ecma262/)

---

*Döküman: Node.js 26.0.0 — Temporal API (ECMAScript 2026, TC39 Stage 4)*  
*Hazırlanma: Haziran 2026*
