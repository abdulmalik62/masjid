import { BookOpen, Book, FileText, Heart, Star, Users } from 'lucide-react';

export default function Literature() {
  const resources = [
    {
      icon: BookOpen,
      title: 'The Holy Quran',
      description: 'The eternal word of Allah revealed to Prophet Muhammad ﷺ',
      items: [
        'Arabic text with English translation',
        'Tafseer Ibn Kathir',
        'Tafseer As-Saadi',
        'The Noble Quran (translation)',
      ],
    },
    {
      icon: Book,
      title: 'Hadith Collections',
      description: 'Authentic sayings and traditions of Prophet Muhammad ﷺ',
      items: [
        'Sahih al-Bukhari',
        'Sahih Muslim',
        'Sunan Abu Dawud',
        'Jami at-Tirmidhi',
        'Riyad as-Salihin',
      ],
    },
    {
      icon: FileText,
      title: 'Seerah of the Prophet ﷺ',
      description: 'The blessed biography of the final messenger',
      items: [
        'Ar-Raheeq Al-Makhtum (The Sealed Nectar)',
        'Muhammad: His Life Based on the Earliest Sources',
        'The Life of Muhammad',
      ],
    },
    {
      icon: Heart,
      title: 'Islamic Manners & Character',
      description: 'Guidance on developing noble character and conduct',
      items: [
        'Adab al-Mufrad',
        'Ethics and Spirituality',
        'Purification of the Heart',
        'The Disease and the Cure',
      ],
    },
    {
      icon: Star,
      title: 'Islamic Fiqh',
      description: 'Practical guidance on Islamic jurisprudence',
      items: [
        'Fiqh us-Sunnah',
        'The Methodology of the Salaf',
        'Rulings on Worship',
        'Contemporary Fiqh Issues',
      ],
    },
    {
      icon: Users,
      title: 'Family & Society',
      description: 'Islamic guidance for family life and community',
      items: [
        'Family Life in Islam',
        'Raising Righteous Children',
        'Rights and Responsibilities',
        'Community Building',
      ],
    },
  ];

  return (
    <div className="bg-white">
      <section className="bg-gradient-to-br from-emerald-900 to-emerald-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <BookOpen className="w-20 h-20 text-gold-300 mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Islamic Literature</h1>
            <p className="text-xl text-emerald-100 leading-relaxed">
              Essential Islamic resources for knowledge, guidance, and spiritual growth
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto mb-12">
            <div className="bg-emerald-50 border-l-4 border-emerald-600 p-8 rounded-r-lg">
              <p className="text-xl italic text-emerald-900 mb-4 leading-relaxed">
                "Read! In the Name of your Lord Who has created. He has created man from a clot.
                Read! And your Lord is the Most Generous. Who has taught by the pen. He has taught
                man that which he knew not."
              </p>
              <p className="text-emerald-700 font-medium">— Qur'an 96:1-5</p>
            </div>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {resources.map((resource, index) => {
                const IconComponent = resource.icon;
                return (
                  <div
                    key={index}
                    className="bg-white border-2 border-emerald-100 rounded-xl p-8 hover:border-emerald-300 hover:shadow-lg transition-all"
                  >
                    <div className="flex items-start gap-4 mb-6">
                      <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <IconComponent className="w-7 h-7 text-emerald-700" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-emerald-900 mb-2">
                          {resource.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed">{resource.description}</p>
                      </div>
                    </div>

                    <div className="bg-emerald-50 rounded-lg p-4">
                      <h4 className="font-semibold text-emerald-900 mb-3">Available Resources:</h4>
                      <ul className="space-y-2">
                        {resource.items.map((item, idx) => (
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
            <h2 className="text-3xl font-bold text-emerald-900 text-center mb-12">
              Quranic Emphasis on Knowledge
            </h2>

            <div className="space-y-6">
              <div className="bg-gradient-to-r from-emerald-700 to-emerald-600 text-white p-8 rounded-xl">
                <p className="text-lg md:text-xl italic mb-4 leading-relaxed">
                  "Say: Are those who know equal to those who do not know? Only they will remember
                  who are people of understanding."
                </p>
                <p className="text-emerald-200">— Qur'an 39:9</p>
              </div>

              <div className="bg-gradient-to-r from-emerald-600 to-emerald-500 text-white p-8 rounded-xl">
                <p className="text-lg md:text-xl italic mb-4 leading-relaxed">
                  "Allah will raise those who have believed among you and those who were given
                  knowledge, by degrees."
                </p>
                <p className="text-emerald-200">— Qur'an 58:11</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-emerald-900 text-center mb-12">
              Prophetic Guidance on Knowledge
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-emerald-900 text-white p-6 rounded-lg">
                <p className="italic mb-3 leading-relaxed">
                  "Seeking knowledge is obligatory upon every Muslim."
                </p>
                <p className="text-sm text-emerald-200">— Prophet Muhammad ﷺ (Ibn Majah)</p>
              </div>

              <div className="bg-emerald-800 text-white p-6 rounded-lg">
                <p className="italic mb-3 leading-relaxed">
                  "The best of you are those who learn the Quran and teach it."
                </p>
                <p className="text-sm text-emerald-200">— Prophet Muhammad ﷺ (Bukhari)</p>
              </div>

              <div className="bg-emerald-700 text-white p-6 rounded-lg">
                <p className="italic mb-3 leading-relaxed">
                  "Whoever travels a path in search of knowledge, Allah makes easy for him a path
                  to Paradise."
                </p>
                <p className="text-sm text-emerald-200">— Prophet Muhammad ﷺ (Muslim)</p>
              </div>

              <div className="bg-emerald-600 text-white p-6 rounded-lg">
                <p className="italic mb-3 leading-relaxed">
                  "When a person dies, all their deeds end except three: a continuing charity,
                  knowledge by which people benefit, and a righteous child who prays for them."
                </p>
                <p className="text-sm text-emerald-200">— Prophet Muhammad ﷺ (Muslim)</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-emerald-900 to-emerald-800 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Access Our Library</h2>
            <p className="text-xl text-emerald-100 mb-8 leading-relaxed">
              Visit Masjith-E-Bina to access our growing collection of Islamic literature. Books
              are available for reading on-site and borrowing for community members.
            </p>
            <div className="bg-emerald-800/50 backdrop-blur-sm rounded-xl p-8">
              <p className="text-lg leading-relaxed mb-4">
                We are continuously expanding our library to serve the educational needs of our
                community. Your donations help us acquire more Islamic resources and materials.
              </p>
              <a
                href="/donate"
                className="inline-block bg-gold-500 hover:bg-gold-600 text-emerald-900 px-8 py-4 rounded-lg font-bold text-lg transition-all shadow-xl mt-4"
              >
                Support Islamic Education
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
