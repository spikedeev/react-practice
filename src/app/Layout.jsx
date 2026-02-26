// app/Layout.jsx
import { ThemeProvider } from '../features/theme/ThemeProvider';
import { Header } from '../shared/ui/Header';
import { Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <ThemeProvider>  
      <div className='wrapper'>        
      <Header />             
      <main>
        <Outlet />
      </main>
      </div>
    </ThemeProvider>
  );
}