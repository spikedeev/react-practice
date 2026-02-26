// App.jsx
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './Layout';           // предполагается, что файл называется Layout.jsx
import Home from '../pages/Home';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          {/* ← сюда нужно добавить дочерние маршруты */}
          <Route 
            path="/" 
            element={<Home />} 
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;