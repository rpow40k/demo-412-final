import React, { useState, useEffect } from 'react';
import api from './api';
import { 
  Utensils, 
  Calendar, 
  Users, 
  PlusCircle, 
  Trash2, 
  Edit, 
  X, 
  MapPin,
  Clock,
  LayoutDashboard,
  Store,
  Settings,
  AlertCircle,
  RefreshCw
} from 'lucide-react';
import './App.css';

interface Restaurant {
  restaurant_id: number;
  name: string;
  street_address: string;
  city: string;
  cuisine: string;
  opening_time: string;
  closing_time: string;
}

interface Reservation {
  reservation_id: number;
  customer_id: number;
  restaurant_id: number;
  restaurant_name: string;
  customer_first: string;
  customer_last: string;
  table_num: number;
  date: string;
  time: string;
  party_size: number;
  occasion: string;
  status: string;
}

function App() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [activeTab, setActiveTab] = useState<'reservations' | 'restaurants' | 'admin'>('reservations');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const [showModal, setShowModal] = useState(false);
  const [editingReservation, setEditingReservation] = useState<Reservation | null>(null);
  const [newOccasion, setNewOccasion] = useState('');
  
  const [cancelDate, setCancelDate] = useState('');
  const [cancelResId, setCancelResId] = useState<number | ''>('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [resRestaurants, resReservations] = await Promise.all([
        api.get('/restaurants').catch(e => ({ data: [], error: e })),
        api.get('/reservations').catch(e => ({ data: [], error: e }))
      ]);

      if (resRestaurants.error || resReservations.error) {
        throw new Error("Could not connect to the backend server. Please ensure the backend is running at http://localhost:5000");
      }

      setRestaurants(Array.isArray(resRestaurants.data) ? resRestaurants.data : []);
      setReservations(Array.isArray(resReservations.data) ? resReservations.data : []);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred');
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateOccasion = async (res: Reservation) => {
    try {
      await api.put(`/reservations/${res.reservation_id}/occasion`, {
        occasion: newOccasion,
        customer_id: res.customer_id,
        restaurant_id: res.restaurant_id
      });
      await fetchData();
      setShowModal(false);
    } catch (err) {
      alert('Error updating reservation. Check backend logs.');
    }
  };

  const handleCancelByDate = async () => {
    if (!cancelDate || !cancelResId) {
      alert('Please select both a date and a restaurant.');
      return;
    }
    try {
      const res = await api.delete('/reservations/cancel', {
        data: { date: cancelDate, restaurant_id: cancelResId }
      });
      alert(`${res.data.count || 0} reservations cancelled.`);
      await fetchData();
    } catch (err) {
      alert('Error cancelling reservations.');
    }
  };

  const handleAddTablesDemo = async (restaurantId: number) => {
    try {
      await api.post('/tables', {
        restaurant_id: restaurantId,
        tables: [
          { table_num: 16, num_can_seat: 4, in_or_outside: 'outside' },
          { table_num: 17, num_can_seat: 4, in_or_outside: 'outside' },
          { table_num: 18, num_can_seat: 2, in_or_outside: 'outside' }
        ]
      });
      alert('Demo tables added successfully!');
    } catch (err) {
      alert('Error adding tables. Check if table IDs already exist.');
    }
  };

  if (loading) {
    return (
      <div className="flex-center" style={{ height: '100vh', flexDirection: 'column', gap: '1rem' }}>
        <RefreshCw className="animate-spin" size={48} color="var(--primary)" />
        <p style={{ fontWeight: 600, color: 'var(--text-muted)' }}>Connecting to Database...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex-center" style={{ height: '100vh', flexDirection: 'column', textAlign: 'center', padding: '2rem' }}>
        <AlertCircle size={64} color="var(--danger)" style={{ marginBottom: '1rem' }} />
        <h2 style={{ marginBottom: '0.5rem' }}>Connection Failed</h2>
        <p style={{ color: 'var(--text-muted)', maxWidth: '400px', marginBottom: '2rem' }}>{error}</p>
        <button className="btn btn-primary" onClick={fetchData} style={{ width: 'auto', padding: '0.75rem 2rem' }}>
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="logo-container">
          <div className="logo-icon"><Utensils size={24} color="white" /></div>
          <h1>ReservaTable</h1>
        </div>
        <nav className="nav-links">
          <button className={`nav-btn ${activeTab === 'reservations' ? 'active' : ''}`} onClick={() => setActiveTab('reservations')}>
            <LayoutDashboard size={20} /> Reservations
          </button>
          <button className={`nav-btn ${activeTab === 'restaurants' ? 'active' : ''}`} onClick={() => setActiveTab('restaurants')}>
            <Store size={20} /> Restaurants
          </button>
          <button className={`nav-btn ${activeTab === 'admin' ? 'active' : ''}`} onClick={() => setActiveTab('admin')}>
            <Settings size={20} /> Admin Tools
          </button>
        </nav>
        <div className="sidebar-footer">
          <div className="db-status">
            <div className="status-indicator"></div>
            <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>Database Online</span>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="top-bar">
          <h2>{activeTab === 'reservations' ? 'Live Bookings' : activeTab === 'restaurants' ? 'Establishments' : 'System Maintenance'}</h2>
        </header>

        <div className="content-area">
          {activeTab === 'reservations' && (
            <div className="card-grid">
              {reservations.length === 0 ? (
                <div className="empty-state">No reservations found. Make sure to seed your database.</div>
              ) : (
                reservations.map((res) => (
                  <div key={res.reservation_id} className="data-card">
                    <div className="card-header">
                      <h3>{res.restaurant_name || 'Unknown Restaurant'}</h3>
                      <span className={`badge ${res.status || 'pending'}`}>{res.status || 'Pending'}</span>
                    </div>
                    <div className="card-body">
                      <div className="info-row"><Calendar size={16} /> <span>{res.date ? new Date(res.date).toLocaleDateString() : 'No date'}</span></div>
                      <div className="info-row"><Clock size={16} /> <span>{res.time || 'No time'}</span></div>
                      <div className="info-row"><Users size={16} /> <span>Party of {res.party_size || 0}</span></div>
                      <div className="info-label">Customer</div>
                      <div className="info-value">{res.customer_first} {res.customer_last}</div>
                      <div className="info-label">Occasion</div>
                      <div className="info-value" style={{ fontStyle: 'italic' }}>{res.occasion || 'Standard Dining'}</div>
                    </div>
                    <div className="card-footer">
                      <button className="btn btn-outline" onClick={() => { setEditingReservation(res); setNewOccasion(res.occasion || ''); setShowModal(true); }}>
                        <Edit size={16} /> Update Details
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'restaurants' && (
            <div className="card-grid">
              {restaurants.length === 0 ? (
                <div className="empty-state">No restaurants found. Please check your seed file.</div>
              ) : (
                restaurants.map((rest) => (
                  <div key={rest.restaurant_id} className="data-card">
                    <div className="card-header">
                      <h3>{rest.name}</h3>
                      <span className="badge cuisine">{rest.cuisine}</span>
                    </div>
                    <div className="card-body">
                      <div className="info-row"><MapPin size={16} /> <span>{rest.street_address}, {rest.city}</span></div>
                      <div className="info-row"><Clock size={16} /> <span>{rest.opening_time} - {rest.closing_time}</span></div>
                    </div>
                    <div className="card-footer">
                      <button className="btn btn-outline" onClick={() => handleAddTablesDemo(rest.restaurant_id)}>
                        <PlusCircle size={16} /> Add Demo Tables
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'admin' && (
            <div className="admin-container">
              <div className="admin-card">
                <div className="admin-header">
                  <h3>Bulk Cancellation</h3>
                  <p>Trigger a SQL <code>DELETE</code> operation for a specific date.</p>
                </div>
                <div className="form-group">
                  <label>Select Date</label>
                  <input className="form-input" type="date" value={cancelDate} onChange={(e) => setCancelDate(e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Select Restaurant</label>
                  <select className="form-select" value={cancelResId} onChange={(e) => setCancelResId(Number(e.target.value))}>
                    <option value="">Choose a restaurant...</option>
                    {restaurants.map(r => <option key={r.restaurant_id} value={r.restaurant_id}>{r.name}</option>)}
                  </select>
                </div>
                <button className="btn btn-danger" onClick={handleCancelByDate} style={{ marginTop: '1rem' }}>
                  <Trash2 size={18} /> Execute Delete Query
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      {showModal && editingReservation && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Update Details</h3>
              <button className="close-btn" onClick={() => setShowModal(false)}><X size={20} /></button>
            </div>
            <div className="modal-body">
              <p style={{ marginBottom: '1.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                Modifying reservation for <strong>{editingReservation.customer_first}</strong>.
              </p>
              <div className="form-group">
                <label>New Occasion</label>
                <input className="form-input" type="text" value={newOccasion} onChange={(e) => setNewOccasion(e.target.value)} placeholder="e.g. Birthday" />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => handleUpdateOccasion(editingReservation)}>Save Changes</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
