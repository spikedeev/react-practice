import { ThemeToggle } from '../../features/theme/ThemeToggle';

export function Header() {
  return (
    <header className="fixed top-0 left-0 z-[1000] w-full bg-(--color-secondary)">
<div className="
  flex justify-between items-center container py-[30px]! mx-auto
">
        <h1 className="text-font-2" >Where in the world?</h1>
        <ThemeToggle /> 
      </div>
    </header>
  );
}