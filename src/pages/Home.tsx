import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, BookOpen, Users, DollarSign } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function Home() {
  const [totalDonations, setTotalDonations] = useState(0);
  const [donationGoal] = useState(500000);

  useEffect(() => {
    fetchDonationProgress();
  }, []);

  const fetchDonationProgress = async () => {
    const { data, error } = await supabase
      .from('donations')
      .select('amount')
      .maybeSingle();

    if (!error && data) {
      const total = await supabase
        .from('donations')
        .select('amount');

      if (total.data) {
        const sum = total.data.reduce((acc, curr) => acc + Number(curr.amount), 0);
        setTotalDonations(sum);
      }
    }
  };

  const progressPercentage = Math.min((totalDonations / donationGoal) * 100, 100);

  return (
    <div className="bg-ivory-50">
      <section className="relative bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-900 text-white py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 border-2 border-gold-300 rotate-45"></div>
          <div className="absolute bottom-20 right-20 w-40 h-40 border-2 border-gold-300 rotate-12"></div>
          <div className="absolute top-1/2 left-1/4 w-24 h-24 border-2 border-emerald-300 rotate-45"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-6">
              <h1 className="text-5xl md:text-7xl font-bold mb-4 tracking-wide">
                Masjith-E-Bina
              </h1>
              <p className="text-2xl md:text-3xl text-gold-300 mb-2" style={{ fontFamily: 'serif' }}>
                مسجد البناء
              </p>
            </div>

            <h2 className="text-3xl md:text-4xl font-light mb-6 leading-relaxed">
              Building a House of Allah for the Ummah
            </h2>

            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8 mb-8">
              <p className="text-lg md:text-xl italic mb-4 leading-relaxed">
                "Indeed, the mosques of Allah are maintained by those who believe in Allah and the Last Day."
              </p>
              <p className="text-emerald-200">— Qur'an 9:18</p>
            </div>

            <Link
              to="/donate"
              className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-600 text-emerald-900 px-8 py-4 rounded-lg font-bold text-lg transition-all shadow-xl hover:shadow-2xl transform hover:scale-105"
            >
              <Heart className="w-6 h-6" />
              Donate for Masjid Construction
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-emerald-900 text-center mb-8">
              Masjid Construction Progress
            </h3>

            <div className="bg-emerald-50 rounded-xl p-8 shadow-lg">
              <div className="flex justify-between mb-4">
                <span className="text-2xl font-bold text-emerald-900">
                  ${totalDonations.toLocaleString()}
                </span>
                <span className="text-xl text-emerald-700">
                  Goal: ${donationGoal.toLocaleString()}
                </span>
              </div>

              <div className="w-full bg-emerald-200 rounded-full h-6 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-emerald-600 to-emerald-500 h-full rounded-full transition-all duration-1000 flex items-center justify-end px-2"
                  style={{ width: `${progressPercentage}%` }}
                >
                  <span className="text-white text-sm font-semibold">
                    {progressPercentage.toFixed(1)}%
                  </span>
                </div>
              </div>

              <p className="text-center mt-6 text-emerald-800 font-medium">
                Every contribution brings us closer to completing our masjid
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-b from-emerald-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white rounded-xl p-8 shadow-lg text-center hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-8 h-8 text-emerald-700" />
                </div>
                <h4 className="text-xl font-bold text-emerald-900 mb-3">Islamic Education</h4>
                <p className="text-gray-600 leading-relaxed">
                  Quran classes, Hadith study circles, and Islamic knowledge for all ages
                </p>
              </div>

              <div className="bg-white rounded-xl p-8 shadow-lg text-center hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-emerald-700" />
                </div>
                <h4 className="text-xl font-bold text-emerald-900 mb-3">Unity of Ummah</h4>
                <p className="text-gray-600 leading-relaxed">
                  A gathering place for believers to strengthen bonds of brotherhood and sisterhood
                </p>
              </div>

              <div className="bg-white rounded-xl p-8 shadow-lg text-center hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-emerald-700" />
                </div>
                <h4 className="text-xl font-bold text-emerald-900 mb-3">Community Support</h4>
                <p className="text-gray-600 leading-relaxed">
                  Zakat distribution, counseling services, and assistance for those in need
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-emerald-900 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="mb-8">
              <DollarSign className="w-16 h-16 text-gold-300 mx-auto mb-4" />
              <h3 className="text-3xl font-bold mb-6">The Reward of Building a Masjid</h3>
            </div>

            <div className="bg-emerald-800/50 backdrop-blur-sm rounded-xl p-8 mb-8">
              <p className="text-xl md:text-2xl italic mb-4 leading-relaxed">
                "Whoever builds a mosque for Allah, Allah will build for him a house in Jannah."
              </p>
              <p className="text-emerald-200">— Prophet Muhammad ﷺ</p>
              <p className="text-sm text-emerald-300 mt-2">
                Sahih al-Bukhari 450, Sahih Muslim 533
              </p>
            </div>

            <Link
              to="/donate"
              className="inline-block bg-gold-500 hover:bg-gold-600 text-emerald-900 px-8 py-4 rounded-lg font-bold text-lg transition-all shadow-xl"
            >
              Contribute to This Noble Cause
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-emerald-900 text-center mb-12">
              Why Your Support Matters
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-emerald-600 text-white rounded-full flex items-center justify-center font-bold">
                  1
                </div>
                <div>
                  <h4 className="font-bold text-emerald-900 mb-2">Place of Worship</h4>
                  <p className="text-gray-600">
                    A sacred space for five daily prayers, Jummah, and special occasions
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-emerald-600 text-white rounded-full flex items-center justify-center font-bold">
                  2
                </div>
                <div>
                  <h4 className="font-bold text-emerald-900 mb-2">Educational Center</h4>
                  <p className="text-gray-600">
                    Quranic studies, Islamic classes, and knowledge for the community
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-emerald-600 text-white rounded-full flex items-center justify-center font-bold">
                  3
                </div>
                <div>
                  <h4 className="font-bold text-emerald-900 mb-2">Community Hub</h4>
                  <p className="text-gray-600">
                    Bringing Muslims together for spiritual growth and mutual support
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-emerald-600 text-white rounded-full flex items-center justify-center font-bold">
                  4
                </div>
                <div>
                  <h4 className="font-bold text-emerald-900 mb-2">Ongoing Charity</h4>
                  <p className="text-gray-600">
                    Sadaqah Jariyah - a continuous reward long after we are gone
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
