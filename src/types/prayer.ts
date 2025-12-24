export interface PrayerTimes {
  Fajr: string;
  Dhuhr: string;
  Asr: string;
  Maghrib: string;
  Isha: string;
}

export type PrayerName = keyof PrayerTimes;

export interface NextPrayer {
  name: PrayerName;
  time: string;
  timeUntil: string;
}
