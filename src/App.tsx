import React, { useState } from 'react';
import { Calendar, Clock, User, CheckCircle, ChevronRight } from 'lucide-react';

const services = [
  { id: 1, name: 'Deep Tissue Massage', duration: '60 min', price: '$90', desc: 'Relieve deep-seated tension.' },
  { id: 2, name: 'Aromatherapy Spa', duration: '90 min', price: '$120', desc: 'Relax with essential oils.' },
  { id: 3, name: 'Hot Stone Therapy', duration: '75 min', price: '$110', desc: 'Soothing heat for muscles.' },
];

export default function App() {
  const [step, setStep] = useState(1);
  const [booking, setBooking] = useState<any>({});

  return (
    <div className="min-h-screen p-4 md:p-8 max-w-4xl mx-auto">
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-light text-sage mb-2">Serene Wellness</h1>
        <p className="text-sand">Find your inner balance</p>
      </header>

      <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100">
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-medium text-gray-700">Select a Service</h2>
            <div className="grid gap-4">
              {services.map(s => (
                <button key={s.id} onClick={() => { setBooking({ service: s }); setStep(2); }} className="flex justify-between items-center p-6 border rounded-2xl hover:border-sage transition-all">
                  <div>
                    <h3 className="font-bold text-lg">{s.name}</h3>
                    <p className="text-sm text-gray-500">{s.desc}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{s.price}</p>
                    <p className="text-xs text-gray-400">{s.duration}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-medium text-gray-700">Confirm Details</h2>
            <div className="p-6 bg-gray-50 rounded-2xl">
              <p><strong>Service:</strong> {booking.service.name}</p>
              <p><strong>Total:</strong> {booking.service.price}</p>
            </div>
            <input type="text" placeholder="Your Name" className="w-full p-4 border rounded-xl" />
            <button onClick={() => setStep(3)} className="w-full bg-sage text-white py-4 rounded-xl font-bold">Complete Booking</button>
          </div>
        )}

        {step === 3 && (
          <div className="text-center py-12">
            <CheckCircle className="w-16 h-16 text-sage mx-auto mb-4" />
            <h2 className="text-2xl font-bold">Booking Confirmed!</h2>
            <p className="text-gray-500">We look forward to seeing you.</p>
            <button onClick={() => window.location.reload()} className="mt-8 text-sage underline">Back to Home</button>
          </div>
        )}
      </div>
    </div>
  );
}