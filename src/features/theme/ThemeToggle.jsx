import { useTheme } from './ThemeProvider'; 
import dark from '../../assets/dark.svg';
import light from '../../assets/light.svg';



export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="theme-toggle inline-flex gap-2 items-center"
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
    >
      {theme === 'dark' ? (
        <>
         <img src={light} alt="light-mode" /> <p className='text-font-6 [--color-text]'>Light Mode</p>
        </>
      ) : (
        <>
          <img src={dark} alt="dark-mode" /> <p className='text-font-6 [--color-text]'>Dark Mode</p>
        </>
      )}
    </button>
  );
}