import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

export function Navbar({ onNavigate, currentPage }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'home', emoji: '🏠' },
    { id: 'destinations', emoji: '🗺️' },
    { id: 'offers', emoji: '🎁' },
    { id: 'booking', emoji: '📅' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md shadow-lg z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <button
            onClick={() => onNavigate('home')}
            className="text-4xl hover:scale-110 transition-transform"
          >
            🏜️✈️
          </button>

          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`text-3xl hover:scale-125 transition-transform ${
                  currentPage === item.id ? 'scale-125' : ''
                }`}
              >
                {item.emoji}
              </button>
            ))}
          </div>

          <button
            className="md:hidden text-2xl"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden mt-4 pb-4 flex flex-col gap-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setIsOpen(false);
                }}
                className="text-3xl hover:scale-110 transition-transform"
              >
                {item.emoji}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
