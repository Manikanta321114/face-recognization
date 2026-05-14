import { useState, useEffect } from 'react';
import { Plus, Users, Search, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import Navbar from '../components/Navbar';

const AdminDashboard = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [newEvent, setNewEvent] = useState({ title: '', description: '', date: '', location: '' });

  const fetchEvents = async () => {
    try {
      const res = await api.get('/events/');
      setEvents(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleCreateEvent = async (e) => {
    e.preventDefault();
    try {
      await api.post('/events/', {
        ...newEvent,
        date: new Date(newEvent.date).toISOString() // format for backend
      });
      setShowModal(false);
      setNewEvent({ title: '', description: '', date: '', location: '' });
      fetchEvents();
    } catch (err) {
      alert('Error creating event');
    }
  };

  const markAttendance = async (eventId, userId) => {
    // This simulates what the facial recognition system will do
    const inputId = prompt("Enter User ID to mark attendance (Simulation for AI Face Recog):");
    if (!inputId) return;
    
    try {
      await api.post('/attendance/', {
        event_id: eventId,
        user_id: parseInt(inputId),
        method: 'manual'
      });
      alert('Attendance marked successfully!');
    } catch (err) {
      alert(err.response?.data?.detail || 'Error marking attendance');
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
          <button onClick={() => setShowModal(true)} className="btn-primary flex items-center text-sm">
            <Plus className="w-4 h-4 mr-2" /> Create Event
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center py-20"><Loader2 className="animate-spin text-primary w-8 h-8" /></div>
        ) : (
          <div className="glass-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-white/5 border-b border-white/10">
                    <th className="p-4 text-sm font-semibold text-gray-300">Event Title</th>
                    <th className="p-4 text-sm font-semibold text-gray-300">Date</th>
                    <th className="p-4 text-sm font-semibold text-gray-300">Location</th>
                    <th className="p-4 text-sm font-semibold text-gray-300">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {events.map(event => (
                    <tr key={event.id} className="hover:bg-white/5 transition-colors">
                      <td className="p-4 text-white font-medium">{event.title}</td>
                      <td className="p-4 text-gray-400">{new Date(event.date).toLocaleDateString()}</td>
                      <td className="p-4 text-gray-400">{event.location}</td>
                      <td className="p-4 flex space-x-2">
                        <button 
                          onClick={() => markAttendance(event.id)}
                          className="bg-secondary/20 text-secondary hover:bg-secondary/30 px-3 py-1.5 rounded text-xs font-medium transition-colors"
                        >
                          Manual Mark
                        </button>
                        <Link 
                          to={`/admin/scanner?event_id=${event.id}`}
                          className="bg-primary/20 text-primary hover:bg-primary/30 px-3 py-1.5 rounded text-xs font-medium transition-colors flex items-center"
                        >
                          Launch AI Kiosk
                        </Link>
                      </td>
                    </tr>
                  ))}
                  {events.length === 0 && (
                    <tr>
                      <td colSpan="4" className="p-8 text-center text-gray-500">No events found. Create one!</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Create Event Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 px-4">
            <div className="glass-card w-full max-w-lg p-6 relative">
              <h2 className="text-2xl font-bold text-white mb-6">Create New Event</h2>
              <form onSubmit={handleCreateEvent} className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-300 mb-1">Title</label>
                  <input type="text" required className="input-field" value={newEvent.title} onChange={e => setNewEvent({...newEvent, title: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm text-gray-300 mb-1">Description</label>
                  <textarea rows="3" className="input-field" value={newEvent.description} onChange={e => setNewEvent({...newEvent, description: e.target.value})} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-300 mb-1">Date & Time</label>
                    <input type="datetime-local" required className="input-field" value={newEvent.date} onChange={e => setNewEvent({...newEvent, date: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-300 mb-1">Location</label>
                    <input type="text" required className="input-field" value={newEvent.location} onChange={e => setNewEvent({...newEvent, location: e.target.value})} />
                  </div>
                </div>
                <div className="flex justify-end space-x-3 mt-8">
                  <button type="button" onClick={() => setShowModal(false)} className="btn-secondary text-sm">Cancel</button>
                  <button type="submit" className="btn-primary text-sm">Save Event</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
