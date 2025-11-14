interface OffersProps {
  showAll?: boolean;
}

export function Offers({ showAll = false }: OffersProps) {
  const offers = [
    {
      title: '🇫🇷',
      badge: '🔥 -30%',
      details: '🇹🇳 ➡️ 🗼',
      oldPrice: '930',
      newPrice: '650',
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=640&h=360&fit=crop'
    },
    {
      title: '🇪🇬',
      badge: '✅ 💯',
      details: '🔺 + 🚢 + 🏨',
      oldPrice: '',
      newPrice: '1500',
      image: 'https://images.unsplash.com/photo-1572252009286-268acec5ca0a?w=640&h=360&fit=crop'
    },
    {
      title: '🇹🇭',
      badge: '🐦 ⏰',
      details: '🏖️ + 🏨 4⭐',
      oldPrice: '1410',
      newPrice: '1200',
      image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=640&h=360&fit=crop'
    },
    {
      title: '🇹🇷',
      badge: '⚡ 🕐',
      details: '🕌 + 🎈',
      oldPrice: '1200',
      newPrice: '950',
      image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=640&h=360&fit=crop'
    },
  ];

  const displayOffers = showAll ? offers : offers.slice(0, 2);

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-6xl text-center mb-12">
          🎁 ⭐ 🎁
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {displayOffers.map((offer, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="relative h-64">
                <img
                  src={offer.image}
                  alt=""
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-yellow-400 text-white px-4 py-2 rounded-full text-xl font-bold">
                  {offer.badge}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-5xl mb-2 text-center">{offer.title}</h3>
                <p className="text-3xl mb-4 text-center">{offer.details}</p>
                <div className="flex justify-between items-center">
                  <div>
                    {offer.oldPrice && (
                      <span className="text-gray-400 line-through text-xl">💰 {offer.oldPrice}</span>
                    )}
                    <span className="text-orange-500 font-bold text-2xl ml-2">💰 {offer.newPrice}</span>
                  </div>
                  <button className="bg-teal-500 hover:bg-orange-500 text-white text-3xl py-2 px-6 rounded-lg transition duration-300">
                    📅
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {!showAll && (
          <div className="text-center mt-12">
            <button className="text-5xl hover:scale-125 transition-transform">
              👉 ➕
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
