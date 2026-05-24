import { Sun, Moon } from 'lucide-react';
import { useMode } from '../context/ModeContext';

export default function ModeToggle() {
  const { mode, toggleMode } = useMode();
  const isDia = mode === 'dia';

  return (
    <button
      onClick={toggleMode}
      aria-label={isDia ? 'Cambiar a modo noche' : 'Cambiar a modo día'}
      className={`flex items-center justify-center w-8 h-8 rounded-full transition-all duration-300 ${
        isDia
          ? 'text-dia-text/55 hover:text-dia-text hover:bg-dia-100'
          : 'text-jash-cream/55 hover:text-jash-cream hover:bg-white/10'
      }`}
    >
      {isDia ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
    </button>
  );
}
