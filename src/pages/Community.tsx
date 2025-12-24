import { useState, useEffect } from 'react';
import { Calendar, Users, Megaphone, Clock, MapPin } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface Event {
  id: string;
  title: string;
  description: string;
  event_date: string;
  event_type: string;
  location: string;
}

interface Announcement {
  id: string;
  title: string;
  content: string;
  priority: string;
  created_at: string;
}

export default function Community() {
  const [events, setEvents] = useState<Event[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);

  useEffect(() => {
    fetchEvents();
    fetchAnnouncements();
  }, []);

  const fetchEvents = async () => {
    const { data, error } = await supabase
      .from('events')
      .select('*')
      .gte('event_date', new Date().toISOString())
      .order('event_date', { ascending: true })
      .limit(10);

    if (!error && data) {
      setEvents(data);
    }
  };

  const fetchAnnouncements = async () => {
    const { data, error } = await supabase
      .from('announcements')
      .select('*')
      .eq('active', true)
      .order('created_at', { ascending: false })
      .limit(5);

    if (!error && data) {
      setAnnouncements(data);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case 'prayer':
        return 'bg-emerald-100 text-emerald-800';
      case 'lecture':
        return 'bg-blue-100 text-blue-800';
      case 'special':
        return 'bg-gold-100 text-gold-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'border-l-red-500';
      case 'medium':
        return 'border-l-gold-500';
      default:
        return 'border-l-emerald-500';
    }
  };

  return (
    <div className="bg-white">
      <section className="bg-gradient-to-br from-emerald-900 to-emerald-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Users className="w-20 h-20 text-gold-300 mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Community & Events
            </h1>
            <p className="text-xl text-emerald-100 leading-relaxed">
              Stay connected with the Masjith-E-Bina community through our programs, events, and
              announcements
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <Megaphone className="w-8 h-8 text-emerald-700" />
              <h2 className="text-3xl font-bold text-emerald-900">Important Announcements</h2>
            </div>

            {announcements.length > 0 ? (
              <div className="space-y-4 mb-12">
                {announcements.map((announcement) => (
                  <div
                    key={announcement.id}
                    className={`bg-white border-l-4 ${getPriorityColor(
                      announcement.priority
                    )} shadow-md rounded-r-lg p-6`}
                  >
                    <h3 className="text-xl font-bold text-emerald-900 mb-2">
                      {announcement.title}
                    </h3>
                    <p className="text-gray-700 leading-relaxed">{announcement.content}</p>
                    <p className="text-sm text-gray-500 mt-3">
                      Posted: {formatDate(announcement.created_at)}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-emerald-50 rounded-lg p-8 text-center mb-12">
                <p className="text-gray-600">No current announcements</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-16 bg-emerald-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <Calendar className="w-8 h-8 text-emerald-700" />
              <h2 className="text-3xl font-bold text-emerald-900">Upcoming Events</h2>
            </div>

            {events.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {events.map((event) => (
                  <div
                    key={event.id}
                    className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden"
                  >
                    <div className="bg-gradient-to-r from-emerald-700 to-emerald-600 text-white p-4">
                      <div className="flex items-center justify-between">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${getEventTypeColor(
                            event.event_type
                          )}`}
                        >
                          {event.event_type.charAt(0).toUpperCase() + event.event_type.slice(1)}
                        </span>
                      </div>
                    </div>

                    <div className="p-6">
                      <h3 className="text-xl font-bold text-emerald-900 mb-3">{event.title}</h3>
                      <p className="text-gray-600 mb-4 leading-relaxed">{event.description}</p>

                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2 text-gray-700">
                          <Clock className="w-4 h-4 text-emerald-600" />
                          <span>
                            {formatDate(event.event_date)} at {formatTime(event.event_date)}
                          </span>
                        </div>
                        {event.location && (
                          <div className="flex items-center gap-2 text-gray-700">
                            <MapPin className="w-4 h-4 text-emerald-600" />
                            <span>{event.location}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-lg p-8 text-center">
                <p className="text-gray-600">
                  No upcoming events scheduled. Check back soon for updates!
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-emerald-900 text-center mb-12">
              Get Involved
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-emerald-50 rounded-xl p-8">
                <h3 className="text-2xl font-bold text-emerald-900 mb-4">Volunteer</h3>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  Join our team of dedicated volunteers helping with programs, events, maintenance,
                  and community outreach.
                </p>
                <ul className="space-y-2 text-sm text-gray-700 mb-6">
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-600">•</span>
                    Weekend Islamic school teachers
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-600">•</span>
                    Event coordinators
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-600">•</span>
                    Community outreach
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-600">•</span>
                    Maintenance support
                  </li>
                </ul>
                <div className="bg-white rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-3">Interested in volunteering?</p>
                  <a
                    href="mailto:volunteer@masjithebina.org"
                    className="text-emerald-700 font-semibold hover:text-emerald-800"
                  >
                    volunteer@masjithebina.org
                  </a>
                </div>
              </div>

              <div className="bg-emerald-50 rounded-xl p-8">
                <h3 className="text-2xl font-bold text-emerald-900 mb-4">Stay Connected</h3>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  Keep up with the latest news, events, and announcements from Masjith-E-Bina.
                </p>
                <div className="space-y-4">
                  <div className="bg-white rounded-lg p-4">
                    <h4 className="font-semibold text-emerald-900 mb-2">Email Updates</h4>
                    <p className="text-sm text-gray-600">
                      Subscribe to receive weekly newsletters and important announcements
                    </p>
                  </div>
                  <div className="bg-white rounded-lg p-4">
                    <h4 className="font-semibold text-emerald-900 mb-2">Visit Us</h4>
                    <p className="text-sm text-gray-600">
                      123 Islamic Way
                      <br />
                      Your City, State 12345
                    </p>
                  </div>
                  <div className="bg-white rounded-lg p-4">
                    <h4 className="font-semibold text-emerald-900 mb-2">Contact</h4>
                    <p className="text-sm text-gray-600">
                      Phone: (555) 123-4567
                      <br />
                      Email: info@masjithebina.org
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-emerald-900 to-emerald-800 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Support Our Community Programs</h2>
            <p className="text-xl text-emerald-100 mb-8 leading-relaxed">
              Your donations enable us to continue serving the community through educational
              programs, social services, and spiritual guidance.
            </p>
            <a
              href="/donate"
              className="inline-block bg-gold-500 hover:bg-gold-600 text-emerald-900 px-8 py-4 rounded-lg font-bold text-lg transition-all shadow-xl"
            >
              Support the Community
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
