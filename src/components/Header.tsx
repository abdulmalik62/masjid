import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Building2, Clock } from 'lucide-react';
import { getPrayerTimes, getNextPrayer } from '../services/prayerTimes';
import { PrayerTimes, NextPrayer } from '../types/prayer';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [prayerTimes, setPrayerTimes] = useState<PrayerTimes | null>(null);
  const [nextPrayer, setNextPrayer] = useState<NextPrayer | null>(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const times = await getPrayerTimes(
            position.coords.latitude,
            position.coords.longitude
          );
          if (times) {
            setPrayerTimes(times);
            setNextPrayer(getNextPrayer(times));
          }
        },
        () => {
          getPrayerTimes(40.7128, -74.006).then((times) => {
            if (times) {
              setPrayerTimes(times);
              setNextPrayer(getNextPrayer(times));
            }
          });
        }
      );
    }

    const interval = setInterval(() => {
      if (prayerTimes) {
        setNextPrayer(getNextPrayer(prayerTimes));
      }
    }, 60000);

    return () => clearInterval(interval);
  }, [prayerTimes]);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/why-masjid', label: 'Why Masjid' },
    { to: '/services', label: 'Services' },
    { to: '/literature', label: 'Literature' },
    { to: '/community', label: 'Community' },
  ];

  return (
    <header className="bg-gradient-to-r from-emerald-800 via-emerald-700 to-emerald-800 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-2 border-b border-emerald-600">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-gold-300" />
            {nextPrayer && (
              <span className="text-sm font-light">
                Next: <span className="font-semibold">{nextPrayer.name}</span> at{' '}
                {nextPrayer.time} ({nextPrayer.timeUntil})
              </span>
            )}
          </div>
          {prayerTimes && (
            <div className="hidden md:flex gap-6 text-xs">
              <span>Fajr: {prayerTimes.Fajr}</span>
              <span>Dhuhr: {prayerTimes.Dhuhr}</span>
              <span>Asr: {prayerTimes.Asr}</span>
              <span>Maghrib: {prayerTimes.Maghrib}</span>
              <span>Isha: {prayerTimes.Isha}</span>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between py-4">
          <Link to="/" className="flex items-center gap-3">
            <Building2 className="w-10 h-10 text-gold-300" />
            <div>
              <h1 className="text-2xl font-bold tracking-wide">Masjith-E-Bina</h1>
              <p className="text-xs text-emerald-200" style={{ fontFamily: 'serif' }}>
                مسجد البناء
              </p>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-sm font-medium hover:text-gold-300 transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/donate"
              className="bg-gold-500 hover:bg-gold-600 text-emerald-900 px-6 py-2 rounded-md font-semibold transition-colors shadow-md"
            >
              Donate
            </Link>
          </nav>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 hover:bg-emerald-700 rounded-md transition-colors"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav className="lg:hidden bg-emerald-900 border-t border-emerald-700">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setIsMenuOpen(false)}
                className="py-2 px-4 hover:bg-emerald-800 rounded-md transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/donate"
              onClick={() => setIsMenuOpen(false)}
              className="py-2 px-4 bg-gold-500 hover:bg-gold-600 text-emerald-900 rounded-md font-semibold text-center transition-colors"
            >
              Donate
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
