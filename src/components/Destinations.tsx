interface DestinationsProps {
  showAll?: boolean;
}

export function Destinations({ showAll = false }: DestinationsProps) {
  const destinations = [
    {
      emoji: '🇹🇭',
      details: '🏖️ 🛕 🍜',
      price: '💰 1200',
      image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=640&h=360&fit=crop'
    },
    {
      emoji: '🇲🇦',
      details: '🏜️ 🏔️ 🕌',
      price: '💰 800',
      image: 'https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?w=640&h=360&fit=crop'
    },
    {
      emoji: '🇹🇷',
      details: '🕌 🎈 🧿',
      price: '💰 950',
      image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=640&h=360&fit=crop'
    },
    {
      emoji: '🇪🇬',
      details: '🔺 🐪 🏛️',
      price: '💰 1500',
      image: 'https://images.unsplash.com/photo-1572252009286-268acec5ca0a?w=640&h=360&fit=crop'
    },
    {
      emoji: '🇦🇪',
      details: '🏙️ 🏝️ 🛍️',
      price: '💰 1800',
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=640&h=360&fit=crop'
    },
    {
      emoji: '🇪🇺',
      details: '🗼 🍕 🏛️',
      price: '💰 650',
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=640&h=360&fit=crop'
    },
  ];

  const displayDestinations = showAll ? destinations : destinations.slice(0, 3);

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-6xl text-center mb-12">
          ⭐ 🗺️ ⭐
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayDestinations.map((dest, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden transition-transform duration-300 hover:scale-105"
            >
              <div className="relative h-48">
                <img
                  src={dest.image}
                  alt=""
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                  <h3 className="text-5xl text-white">{dest.emoji}</h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-4xl mb-4 text-center">{dest.details}</p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-orange-500">{dest.price}</span>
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
