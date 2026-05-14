import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Loader2, CheckCircle } from 'lucide-react';
import api from '../services/api';
import Navbar from '../components/Navbar';

const UserDashboard = () => {
  const [events, setEvents] = useState([]);
  const [myRegistrations, setMyRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [eventsRes, regsRes] = await Promise.all([
          api.get('/events/'),
          api.get('/events/user/registrations')
        ]);
        setEvents(eventsRes.data);
        setMyRegistrations(regsRes.data.map(r => r.event_id));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleRegister = async (eventId) => {
    try {
      await api.post(`/events/${eventId}/register`);
      setMyRegistrations([...myRegistrations, eventId]);
    } catch (err) {
      alert(err.response?.data?.detail || 'Failed to register');
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        <h1 className="text-3xl font-bold text-white mb-8">Upcoming Events</h1>
        
        {loading ? (
          <div className="flex justify-center py-20"><Loader2 className="animate-spin text-primary w-8 h-8" /></div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map(event => {
              const isRegistered = myRegistrations.includes(event.id);
              return (
                <div key={event.id} className="glass-card p-6 flex flex-col h-full hover:-translate-y-1 transition-transform duration-300">
                  <h3 className="text-xl font-bold text-white mb-2">{event.title}</h3>
                  <div className="flex items-center text-sm text-gray-400 mb-2">
                    <Calendar className="w-4 h-4 mr-2 text-primary" />
                    {new Date(event.date).toLocaleDateString()} at {new Date(event.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </div>
                  <div className="flex items-center text-sm text-gray-400 mb-4">
                    <MapPin className="w-4 h-4 mr-2 text-secondary" />
                    {event.location}
                  </div>
                  <p className="text-gray-300 text-sm mb-6 flex-1 line-clamp-3">{event.description}</p>
                  
                  {isRegistered ? (
                    <div className="w-full flex items-center justify-center py-2.5 px-4 bg-accent/20 text-accent border border-accent/30 rounded-lg text-sm font-medium">
                      <CheckCircle className="w-4 h-4 mr-2" /> Registered
                    </div>
                  ) : (
                    <button 
                      onClick={() => handleRegister(event.id)}
                      className="btn-primary w-full text-sm"
                    >
                      Register Now
                    </button>
                  )}
                </div>
              );
            })}
            {events.length === 0 && (
              <div className="col-span-full text-center text-gray-500 py-10">No upcoming events found.</div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default UserDashboard;
