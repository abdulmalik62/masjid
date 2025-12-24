import { useState } from 'react';
import { Heart, Shield, CheckCircle, DollarSign } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function Donate() {
  const [formData, setFormData] = useState({
    donorName: '',
    donorEmail: '',
    amount: '',
    donationType: 'one-time',
    intention: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const { error: insertError } = await supabase.from('donations').insert({
        donor_name: formData.donorName || null,
        donor_email: formData.donorEmail || null,
        amount: parseFloat(formData.amount),
        donation_type: formData.donationType,
        intention: formData.intention || null,
      });

      if (insertError) throw insertError;

      setSubmitSuccess(true);
      setFormData({
        donorName: '',
        donorEmail: '',
        amount: '',
        donationType: 'one-time',
        intention: '',
      });

      setTimeout(() => setSubmitSuccess(false), 5000);
    } catch (err) {
      setError('An error occurred. Please try again.');
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const quickAmounts = [50, 100, 250, 500, 1000];

  return (
    <div className="bg-white">
      <section className="bg-gradient-to-br from-emerald-900 to-emerald-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Heart className="w-20 h-20 text-gold-300 mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Support Masjith-E-Bina
            </h1>
            <p className="text-xl text-emerald-100 leading-relaxed">
              Your contribution helps build a house of Allah and serves the Muslim community
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto mb-12">
            <div className="bg-emerald-900 text-white p-8 rounded-xl mb-8">
              <p className="text-xl md:text-2xl italic mb-4 leading-relaxed text-center">
                "Whoever builds a mosque for Allah, Allah will build for him a house in Jannah."
              </p>
              <p className="text-emerald-200 text-center">
                — Prophet Muhammad ﷺ (Sahih al-Bukhari 450)
              </p>
            </div>

            <div className="bg-emerald-50 border-l-4 border-emerald-600 p-8 rounded-r-lg">
              <p className="text-lg italic text-emerald-900 mb-3 leading-relaxed">
                "Charity does not decrease wealth."
              </p>
              <p className="text-emerald-700 font-medium">— Prophet Muhammad ﷺ (Sahih Muslim)</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-emerald-50">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-xl shadow-xl p-8">
              <h2 className="text-3xl font-bold text-emerald-900 mb-6 text-center">
                Make Your Donation
              </h2>

              {submitSuccess && (
                <div className="bg-emerald-100 border border-emerald-600 text-emerald-900 p-4 rounded-lg mb-6 flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-emerald-600" />
                  <div>
                    <p className="font-semibold">Jazakallahu Khairan!</p>
                    <p className="text-sm">
                      Your donation has been recorded. May Allah accept it from you.
                    </p>
                  </div>
                </div>
              )}

              {error && (
                <div className="bg-red-100 border border-red-600 text-red-900 p-4 rounded-lg mb-6">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-emerald-900 mb-2">
                    Donation Type *
                  </label>
                  <select
                    name="donationType"
                    value={formData.donationType}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-500"
                  >
                    <option value="one-time">One-Time Donation</option>
                    <option value="monthly">Monthly Sadaqah</option>
                    <option value="zakat">Zakat</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-emerald-900 mb-2">
                    Donation Amount (USD) *
                  </label>
                  <div className="flex gap-2 mb-3">
                    {quickAmounts.map((amount) => (
                      <button
                        key={amount}
                        type="button"
                        onClick={() => setFormData({ ...formData, amount: amount.toString() })}
                        className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                          formData.amount === amount.toString()
                            ? 'bg-emerald-600 text-white'
                            : 'bg-emerald-100 text-emerald-900 hover:bg-emerald-200'
                        }`}
                      >
                        ${amount}
                      </button>
                    ))}
                  </div>
                  <div className="relative">
                    <DollarSign className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="number"
                      name="amount"
                      value={formData.amount}
                      onChange={handleChange}
                      min="1"
                      step="0.01"
                      required
                      placeholder="Enter custom amount"
                      className="w-full pl-12 pr-4 py-3 border-2 border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-emerald-900 mb-2">
                    Your Name (Optional)
                  </label>
                  <input
                    type="text"
                    name="donorName"
                    value={formData.donorName}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full px-4 py-3 border-2 border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-emerald-900 mb-2">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    name="donorEmail"
                    value={formData.donorEmail}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 border-2 border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-emerald-900 mb-2">
                    Intention (Optional)
                  </label>
                  <textarea
                    name="intention"
                    value={formData.intention}
                    onChange={handleChange}
                    rows={3}
                    placeholder="For the sake of Allah, for masjid construction, etc."
                    className="w-full px-4 py-3 border-2 border-emerald-200 rounded-lg focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white py-4 rounded-lg font-bold text-lg transition-colors shadow-lg"
                >
                  {isSubmitting ? 'Processing...' : 'Complete Donation'}
                </button>
              </form>

              <div className="mt-6 flex items-start gap-3 bg-emerald-50 p-4 rounded-lg">
                <Shield className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-1" />
                <p className="text-sm text-emerald-900">
                  Your information is kept secure and private. We will never share your personal
                  details with third parties.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-emerald-900 text-center mb-12">
              How Your Donations Are Used
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-emerald-50 rounded-lg p-6">
                <h3 className="text-xl font-bold text-emerald-900 mb-3">
                  Masjid Construction (60%)
                </h3>
                <p className="text-gray-700">
                  Building the physical structure, prayer halls, ablution areas, and facilities
                </p>
              </div>

              <div className="bg-emerald-50 rounded-lg p-6">
                <h3 className="text-xl font-bold text-emerald-900 mb-3">
                  Educational Programs (20%)
                </h3>
                <p className="text-gray-700">
                  Quran classes, Islamic education, lectures, and learning materials
                </p>
              </div>

              <div className="bg-emerald-50 rounded-lg p-6">
                <h3 className="text-xl font-bold text-emerald-900 mb-3">
                  Community Services (15%)
                </h3>
                <p className="text-gray-700">
                  Zakat distribution, family support, counseling, and community programs
                </p>
              </div>

              <div className="bg-emerald-50 rounded-lg p-6">
                <h3 className="text-xl font-bold text-emerald-900 mb-3">
                  Operations (5%)
                </h3>
                <p className="text-gray-700">
                  Utilities, maintenance, administrative costs, and essential services
                </p>
              </div>
            </div>

            <div className="mt-12 bg-gradient-to-r from-emerald-900 to-emerald-800 text-white p-8 rounded-xl text-center">
              <h3 className="text-2xl font-bold mb-4">Transparency & Accountability</h3>
              <p className="text-emerald-100 leading-relaxed">
                We are committed to using your donations responsibly and efficiently. Detailed
                financial reports are available to all community members. Every dollar contributed
                goes toward serving the Muslim Ummah and building this house of Allah.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-emerald-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-emerald-900 mb-6">
              Other Ways to Contribute
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="font-bold text-emerald-900 mb-2">Volunteer</h3>
                <p className="text-sm text-gray-600">
                  Share your time and skills to support masjid activities
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="font-bold text-emerald-900 mb-2">Sponsor a Program</h3>
                <p className="text-sm text-gray-600">
                  Fund specific events, classes, or community initiatives
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="font-bold text-emerald-900 mb-2">Spread the Word</h3>
                <p className="text-sm text-gray-600">
                  Share our mission with family and friends
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
