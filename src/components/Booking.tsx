import { useState } from 'react';

export function Booking() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    destination: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('✅ 👍 📞 🔜');
    setFormData({ name: '', email: '', phone: '', destination: '', message: '' });
  };

  return (
    <section className="py-24 bg-gradient-to-r from-orange-500 to-yellow-400 min-h-screen">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto bg-white/90 backdrop-blur-md rounded-2xl p-8 shadow-2xl mt-16">
          <h2 className="text-6xl text-center mb-8">
            📅 ✍️ 👥
          </h2>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block mb-2 text-3xl">👤</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-3 rounded-lg border-2 border-orange-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
                required
              />
            </div>

            <div>
              <label className="block mb-2 text-3xl">📧</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-4 py-3 rounded-lg border-2 border-orange-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
                required
              />
            </div>

            <div>
              <label className="block mb-2 text-3xl">📱</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="w-full px-4 py-3 rounded-lg border-2 border-orange-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
                required
              />
            </div>

            <div>
              <label className="block mb-2 text-3xl">🗺️</label>
              <select
                value={formData.destination}
                onChange={(e) => setFormData({...formData, destination: e.target.value})}
                className="w-full px-4 py-3 rounded-lg border-2 border-orange-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
                required
              >
                <option value="">❓</option>
                <option value="thailand">🇹🇭</option>
                <option value="morocco">🇲🇦</option>
                <option value="turkey">🇹🇷</option>
                <option value="egypt">🇪🇬</option>
                <option value="dubai">🇦🇪</option>
                <option value="europe">🇪🇺</option>
                <option value="other">🌍</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block mb-2 text-3xl">💬</label>
              <textarea
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full px-4 py-3 rounded-lg border-2 border-orange-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
              ></textarea>
            </div>

            <div className="md:col-span-2 text-center">
              <button
                type="submit"
                className="bg-orange-500 hover:bg-orange-600 text-white text-4xl font-bold py-4 px-12 rounded-lg transition duration-300 hover:scale-110 shadow-lg"
              >
                📨 ✅
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
