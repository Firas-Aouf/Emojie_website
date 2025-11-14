export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <h3 className="text-4xl mb-4">🏜️✈️</h3>
            <p className="text-2xl">🇹🇳 ✈️ 🌍</p>
          </div>

          <div>
            <h3 className="text-3xl mb-4">📞</h3>
            <p className="text-2xl mb-2">📱 +216 XX XXX XXX</p>
            <p className="text-2xl mb-2">📧 ✉️</p>
            <p className="text-2xl">📍 🇹🇳</p>
          </div>

          <div>
            <h3 className="text-3xl mb-4">🔗</h3>
            <div className="flex gap-4 text-3xl justify-center md:justify-start">
              <button className="hover:scale-125 transition-transform">📘</button>
              <button className="hover:scale-125 transition-transform">📷</button>
              <button className="hover:scale-125 transition-transform">🐦</button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-2xl">© 2024 🏜️✈️ | 💯 ✅ ❤️</p>
        </div>
      </div>
    </footer>
  );
}
