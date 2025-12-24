import {
  Building2,
  BookOpen,
  Heart,
  Users,
  Calendar,
  MessageCircle,
  Moon,
  Sun,
} from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Building2,
      title: 'Daily Prayers',
      description: 'Five daily congregational prayers in a peaceful and spiritually uplifting environment',
      schedule: [
        'Fajr - Before sunrise',
        'Dhuhr - Afternoon',
        'Asr - Late afternoon',
        'Maghrib - After sunset',
        'Isha - Evening',
      ],
    },
    {
      icon: Calendar,
      title: 'Jummah Prayer',
      description: 'Weekly Friday congregational prayer with khutbah',
      schedule: ['First Jummah - 1:00 PM', 'Second Jummah - 2:15 PM'],
    },
    {
      icon: BookOpen,
      title: 'Quran & Islamic Studies',
      description: 'Comprehensive Islamic education for all ages',
      schedule: [
        'Quran Recitation Classes',
        'Tajweed for Beginners',
        'Tafseer Study Circles',
        'Arabic Language Classes',
        'Youth Islamic Studies',
      ],
    },
    {
      icon: Heart,
      title: 'Nikah Services',
      description: 'Islamic marriage ceremonies conducted according to Sunnah',
      schedule: [
        'Marriage counseling',
        'Nikah ceremony coordination',
        'Pre-marital guidance',
        'Family support',
      ],
    },
    {
      icon: MessageCircle,
      title: 'Counseling & Guidance',
      description: 'Confidential Islamic guidance for personal and family matters',
      schedule: [
        'Individual counseling',
        'Family mediation',
        'Youth guidance',
        'Spiritual support',
      ],
    },
    {
      icon: Users,
      title: 'Zakat & Sadaqah Distribution',
      description: 'Proper distribution of charity to those in need',
      schedule: [
        'Zakat calculation assistance',
        'Sadaqah collection',
        'Support for local families',
        'Emergency assistance fund',
      ],
    },
    {
      icon: Moon,
      title: 'Ramadan Programs',
      description: 'Special services during the blessed month',
      schedule: [
        'Daily Iftar gatherings',
        'Taraweeh prayers',
        'Quran completion (Khatm)',
        'Itikaf facilities',
        'Laylat al-Qadr programs',
      ],
    },
    {
      icon: Sun,
      title: 'Eid Celebrations',
      description: 'Community-wide Eid prayers and festivities',
      schedule: [
        'Eid al-Fitr prayer',
        'Eid al-Adha prayer',
        'Community breakfast',
        'Family activities',
      ],
    },
  ];

  return (
    <div className="bg-white">
      <section className="bg-gradient-to-br from-emerald-900 to-emerald-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Heart className="w-20 h-20 text-gold-300 mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Services at Masjith-E-Bina
            </h1>
            <p className="text-xl text-emerald-100 leading-relaxed">
              Comprehensive Islamic services serving the spiritual, educational, and social needs of
              our community
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {services.map((service, index) => {
                const IconComponent = service.icon;
                return (
                  <div
                    key={index}
                    className="bg-white border-2 border-emerald-100 rounded-xl p-8 hover:border-emerald-300 hover:shadow-lg transition-all"
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <IconComponent className="w-7 h-7 text-emerald-700" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-emerald-900 mb-2">
                          {service.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed">{service.description}</p>
                      </div>
                    </div>

                    <div className="mt-6 bg-emerald-50 rounded-lg p-4">
                      <h4 className="font-semibold text-emerald-900 mb-3">Details:</h4>
                      <ul className="space-y-2">
                        {service.schedule.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                            <span className="text-emerald-600 mt-1">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-emerald-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-emerald-900 text-center mb-8">
              Additional Programs
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg p-6 shadow-md">
                <h3 className="text-xl font-bold text-emerald-900 mb-3">Youth Programs</h3>
                <p className="text-gray-600 mb-4">
                  Engaging Islamic activities designed for young Muslims ages 13-18
                </p>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-600">•</span>
                    Weekly youth circles
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-600">•</span>
                    Sports and recreation
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-600">•</span>
                    Leadership development
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-md">
                <h3 className="text-xl font-bold text-emerald-900 mb-3">Sisters Programs</h3>
                <p className="text-gray-600 mb-4">
                  Dedicated programs and classes for Muslim women
                </p>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-600">•</span>
                    Sisters study circles
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-600">•</span>
                    Islamic parenting classes
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-600">•</span>
                    Monthly gatherings
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-md">
                <h3 className="text-xl font-bold text-emerald-900 mb-3">Convert Support</h3>
                <p className="text-gray-600 mb-4">
                  Welcoming and supporting new Muslims on their journey
                </p>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-600">•</span>
                    Basic Islamic education
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-600">•</span>
                    Mentorship programs
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-600">•</span>
                    Community integration
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-md">
                <h3 className="text-xl font-bold text-emerald-900 mb-3">Community Outreach</h3>
                <p className="text-gray-600 mb-4">
                  Connecting with the broader community through service
                </p>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-600">•</span>
                    Interfaith dialogue
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-600">•</span>
                    Food bank assistance
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-600">•</span>
                    Community service projects
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-emerald-900 to-emerald-800 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Get Involved</h2>
            <p className="text-xl text-emerald-100 mb-8 leading-relaxed">
              All services at Masjith-E-Bina are provided free of charge as a service to the
              Muslim community. Your donations help us continue and expand these vital programs.
            </p>
            <a
              href="/donate"
              className="inline-block bg-gold-500 hover:bg-gold-600 text-emerald-900 px-8 py-4 rounded-lg font-bold text-lg transition-all shadow-xl"
            >
              Support Our Services
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
