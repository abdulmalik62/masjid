import { Building2, BookOpen, Heart, Users, Star, Home } from 'lucide-react';

export default function WhyMasjid() {
  return (
    <div className="bg-white">
      <section className="bg-gradient-to-br from-emerald-900 to-emerald-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Building2 className="w-20 h-20 text-gold-300 mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              The Importance of the Masjid in Islam
            </h1>
            <p className="text-xl text-emerald-100 leading-relaxed">
              The masjid is not merely a building, but the heart of the Muslim community and a
              sanctuary for worship, knowledge, and spiritual growth
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-emerald-50 border-l-4 border-emerald-600 p-8 rounded-r-lg mb-12">
              <p className="text-xl italic text-emerald-900 mb-4 leading-relaxed">
                "The most beloved places to Allah are the mosques, and the most hated places to
                Allah are the markets."
              </p>
              <p className="text-emerald-700 font-medium">— Prophet Muhammad ﷺ (Sahih Muslim)</p>
            </div>

            <div className="prose prose-lg max-w-none">
              <h2 className="text-3xl font-bold text-emerald-900 mb-6">
                The Masjid: A House of Allah
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                Throughout Islamic history, the masjid has served as the cornerstone of Muslim
                society. From the time of Prophet Muhammad ﷺ, when Masjid an-Nabawi was
                established in Madinah, the masjid has been the center for worship, education,
                social welfare, and community unity.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-emerald-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-emerald-900 text-center mb-12">
              The Role of Masjith-E-Bina
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white rounded-xl p-8 shadow-md">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                  <Building2 className="w-8 h-8 text-emerald-700" />
                </div>
                <h3 className="text-xl font-bold text-emerald-900 mb-4">House of Worship</h3>
                <p className="text-gray-600 leading-relaxed">
                  A sacred space dedicated to the worship of Allah, where believers gather for the
                  five daily prayers, Jummah, Taraweeh, and Eid celebrations.
                </p>
              </div>

              <div className="bg-white rounded-xl p-8 shadow-md">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                  <BookOpen className="w-8 h-8 text-emerald-700" />
                </div>
                <h3 className="text-xl font-bold text-emerald-900 mb-4">Center of Knowledge</h3>
                <p className="text-gray-600 leading-relaxed">
                  Providing Quranic education, Tafseer classes, Hadith studies, and Islamic
                  jurisprudence to nurture understanding and strengthen faith.
                </p>
              </div>

              <div className="bg-white rounded-xl p-8 shadow-md">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                  <Users className="w-8 h-8 text-emerald-700" />
                </div>
                <h3 className="text-xl font-bold text-emerald-900 mb-4">Unity of the Ummah</h3>
                <p className="text-gray-600 leading-relaxed">
                  Bringing together Muslims from diverse backgrounds, fostering brotherhood,
                  sisterhood, and a strong sense of community.
                </p>
              </div>

              <div className="bg-white rounded-xl p-8 shadow-md">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                  <Heart className="w-8 h-8 text-emerald-700" />
                </div>
                <h3 className="text-xl font-bold text-emerald-900 mb-4">Social Welfare</h3>
                <p className="text-gray-600 leading-relaxed">
                  Distribution of Zakat and Sadaqah, supporting families in need, and providing
                  counseling and guidance to community members.
                </p>
              </div>

              <div className="bg-white rounded-xl p-8 shadow-md">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                  <Star className="w-8 h-8 text-emerald-700" />
                </div>
                <h3 className="text-xl font-bold text-emerald-900 mb-4">Spiritual Growth</h3>
                <p className="text-gray-600 leading-relaxed">
                  A sanctuary for reflection, remembrance of Allah, and spiritual purification away
                  from the distractions of daily life.
                </p>
              </div>

              <div className="bg-white rounded-xl p-8 shadow-md">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                  <Home className="w-8 h-8 text-emerald-700" />
                </div>
                <h3 className="text-xl font-bold text-emerald-900 mb-4">Family Services</h3>
                <p className="text-gray-600 leading-relaxed">
                  Nikah ceremonies, youth programs, family counseling, and events that strengthen
                  family bonds in accordance with Islamic values.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-emerald-900 mb-8 text-center">
              Quranic Emphasis on the Masjid
            </h2>

            <div className="space-y-8">
              <div className="bg-gradient-to-r from-emerald-800 to-emerald-700 text-white p-8 rounded-xl">
                <p className="text-lg md:text-xl italic mb-4 leading-relaxed">
                  "Indeed, the mosques of Allah are maintained by those who believe in Allah and the
                  Last Day, establish prayer, give zakah, and fear none except Allah. It is
                  expected that those will be of the guided ones."
                </p>
                <p className="text-emerald-200">— Qur'an 9:18</p>
              </div>

              <div className="bg-gradient-to-r from-emerald-700 to-emerald-600 text-white p-8 rounded-xl">
                <p className="text-lg md:text-xl italic mb-4 leading-relaxed">
                  "And who is more unjust than one who prevents the name of Allah from being
                  mentioned in His mosques and strives toward their destruction?"
                </p>
                <p className="text-emerald-200">— Qur'an 2:114</p>
              </div>

              <div className="bg-gradient-to-r from-emerald-600 to-emerald-500 text-white p-8 rounded-xl">
                <p className="text-lg md:text-xl italic mb-4 leading-relaxed">
                  "In houses which Allah has ordered to be raised and that His name be remembered
                  therein; exalting Him within them in the morning and the evenings."
                </p>
                <p className="text-emerald-200">— Qur'an 24:36</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-emerald-900 to-emerald-800 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-8">The Eternal Reward</h2>
            <div className="bg-emerald-800/50 backdrop-blur-sm rounded-xl p-8 mb-8">
              <p className="text-xl md:text-2xl italic mb-4 leading-relaxed">
                "Whoever builds a mosque for Allah, seeking His pleasure, Allah will build for him
                a similar house in Paradise."
              </p>
              <p className="text-emerald-200 mb-2">— Prophet Muhammad ﷺ</p>
              <p className="text-sm text-emerald-300">Sahih al-Bukhari 450</p>
            </div>
            <p className="text-lg text-emerald-100 leading-relaxed mb-8">
              By contributing to the construction of Masjith-E-Bina, you are investing in a
              continuous charity that will benefit countless generations. Every prayer offered,
              every lesson learned, every life touched by this masjid will add to your scale of
              good deeds, even after you have departed from this world.
            </p>
            <a
              href="/donate"
              className="inline-block bg-gold-500 hover:bg-gold-600 text-emerald-900 px-8 py-4 rounded-lg font-bold text-lg transition-all shadow-xl"
            >
              Support This Noble Cause
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
