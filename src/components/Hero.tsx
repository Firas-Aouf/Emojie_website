interface HeroProps {
  onNavigate: (page: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  return (
    <section className="relative h-screen bg-gradient-to-r from-orange-500 via-orange-400 to-yellow-400 overflow-hidden pt-20">
      <div className="absolute inset-0 bg-black opacity-30"></div>

      <div className="container mx-auto px-6 relative z-10 flex items-center h-full">
        <div className="w-full text-center">
          <div className="text-8xl md:text-9xl mb-8 animate-bounce">
            🌍✈️🏖️
          </div>

          <div className="text-6xl md:text-7xl mb-8">
            🇹🇳 ➡️ 🌏
          </div>

          <div className="text-5xl mb-12">
            💰⬇️ 🎉
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button
              onClick={() => onNavigate('destinations')}
              className="bg-teal-500 hover:bg-teal-600 text-white text-5xl py-6 px-12 rounded-2xl transition-all duration-300 hover:scale-110 shadow-2xl"
            >
              🗺️ 👀
            </button>
            <button
              onClick={() => onNavigate('booking')}
              className="bg-white hover:bg-gray-100 text-5xl py-6 px-12 rounded-2xl transition-all duration-300 hover:scale-110 shadow-2xl"
            >
              📅 ✍️
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-20 bg-white transform skew-y-2 origin-bottom-left"></div>
    </section>
  );
}
