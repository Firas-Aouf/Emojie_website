export function Testimonials() {
  const testimonials = [
    {
      initials: '👨',
      name: '🇫🇷',
      rating: '⭐⭐⭐⭐⭐',
      text: '🇹🇭 👍 💯 💰⬇️'
    },
    {
      initials: '👩',
      name: '🇹🇳',
      rating: '⭐⭐⭐⭐⭐',
      text: '✈️ 🇹🇳➡️🇫🇷 💰👌'
    },
    {
      initials: '👨',
      name: '🇹🇳',
      rating: '⭐⭐⭐⭐⭐',
      text: '🇪🇬 🔺 🚢 😍 🔝'
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-6xl text-center mb-12">
          💬 😊 👥
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-gray-50 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
              <div className="flex items-center mb-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-orange-500 to-yellow-400 flex items-center justify-center text-3xl">
                  {testimonial.initials}
                </div>
                <div className="ml-4">
                  <h4 className="text-2xl font-bold">{testimonial.name}</h4>
                  <div className="text-xl">
                    {testimonial.rating}
                  </div>
                </div>
              </div>
              <p className="text-3xl text-center">{testimonial.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
