import { PrayerTimes, NextPrayer, PrayerName } from '../types/prayer';

export async function getPrayerTimes(
  latitude: number,
  longitude: number
): Promise<PrayerTimes | null> {
  try {
    const response = await fetch(
      `https://api.aladhan.com/v1/timings?latitude=${latitude}&longitude=${longitude}&method=2`
    );
    const data = await response.json();

    if (data.code === 200 && data.data.timings) {
      const timings = data.data.timings;
      return {
        Fajr: timings.Fajr,
        Dhuhr: timings.Dhuhr,
        Asr: timings.Asr,
        Maghrib: timings.Maghrib,
        Isha: timings.Isha,
      };
    }
    return null;
  } catch (error) {
    console.error('Error fetching prayer times:', error);
    return null;
  }
}

export function getNextPrayer(prayerTimes: PrayerTimes): NextPrayer | null {
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  const prayers: { name: PrayerName; time: string }[] = [
    { name: 'Fajr', time: prayerTimes.Fajr },
    { name: 'Dhuhr', time: prayerTimes.Dhuhr },
    { name: 'Asr', time: prayerTimes.Asr },
    { name: 'Maghrib', time: prayerTimes.Maghrib },
    { name: 'Isha', time: prayerTimes.Isha },
  ];

  for (const prayer of prayers) {
    const [hours, minutes] = prayer.time.split(':').map(Number);
    const prayerMinutes = hours * 60 + minutes;

    if (prayerMinutes > currentMinutes) {
      const minutesUntil = prayerMinutes - currentMinutes;
      const hoursUntil = Math.floor(minutesUntil / 60);
      const minsUntil = minutesUntil % 60;

      let timeUntil = '';
      if (hoursUntil > 0) {
        timeUntil = `${hoursUntil}h ${minsUntil}m`;
      } else {
        timeUntil = `${minsUntil}m`;
      }

      return {
        name: prayer.name,
        time: prayer.time,
        timeUntil,
      };
    }
  }

  const fajrPrayer = prayers[0];
  return {
    name: fajrPrayer.name,
    time: fajrPrayer.time,
    timeUntil: 'Tomorrow',
  };
}

export function getCurrentPrayer(prayerTimes: PrayerTimes): PrayerName {
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  const prayers: { name: PrayerName; time: string }[] = [
    { name: 'Fajr', time: prayerTimes.Fajr },
    { name: 'Dhuhr', time: prayerTimes.Dhuhr },
    { name: 'Asr', time: prayerTimes.Asr },
    { name: 'Maghrib', time: prayerTimes.Maghrib },
    { name: 'Isha', time: prayerTimes.Isha },
  ];

  let currentPrayer: PrayerName = 'Isha';

  for (let i = prayers.length - 1; i >= 0; i--) {
    const [hours, minutes] = prayers[i].time.split(':').map(Number);
    const prayerMinutes = hours * 60 + minutes;

    if (currentMinutes >= prayerMinutes) {
      currentPrayer = prayers[i].name;
      break;
    }
  }

  return currentPrayer;
}
