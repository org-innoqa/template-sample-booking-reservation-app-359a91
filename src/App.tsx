import React, { useState, useEffect } from 'react';
import { db } from './lib/db';
import { Calendar, Clock, User, CheckCircle, Shield } from 'lucide-react';

interface Booking {
  id: number;
  service_name: string;
  customer_name: string;
  booking_date: string;
}

export default function App() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [formData, setFormData] = useState({ name: '', service: 'Consultation', date: '' });

  const fetchBookings = async () => {
    const data = await db.select('bookings', '?order=booking_date.asc');
    setBookings(data);
  };

  useEffect(() => { fetchBookings(); }, []);

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault();
    await db.insert('bookings', { 
      customer_name: formData.name, 
      service_name: formData.service, 
      booking_date: formData.date 
    });
    setFormData({ name: '', service: 'Consultation', date: '' });
    fetchBookings();
    alert('Rezervasyonunuz başarıyla oluşturuldu!');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <header className="max-w-4xl mx-auto flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Randevu Sistemi</h1>
        <button onClick={() => setIsAdmin(!isAdmin)} className="flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600">
          <Shield size={16} /> {isAdmin ? 'Kullanıcı Görünümü' : 'Admin Paneli'}
        </button>
      </header>

      <main className="max-w-4xl mx-auto">
        {isAdmin ? (
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h2 className="text-xl font-semibold mb-4">Yaklaşan Randevular</h2>
            <div className="space-y-3">
              {bookings.map(b => (
                <div key={b.id} className="p-4 border rounded-lg flex justify-between">
                  <div>
                    <p className="font-medium">{b.customer_name} - {b.service_name}</p>
                    <p className="text-sm text-gray-500">{new Date(b.booking_date).toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <form onSubmit={handleBook} className="bg-white p-8 rounded-xl shadow-sm space-y-4">
            <h2 className="text-xl font-semibold">Randevu Oluştur</h2>
            <input required type="text" placeholder="Adınız" className="w-full p-2 border rounded" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
            <select className="w-full p-2 border rounded" value={formData.service} onChange={e => setFormData({...formData, service: e.target.value})}>
              <option>Consultation</option>
              <option>Technical Support</option>
              <option>Maintenance</option>
            </select>
            <input required type="datetime-local" className="w-full p-2 border rounded" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
            <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Onayla</button>
          </form>
        )}
      </main>
    </div>
  );
}