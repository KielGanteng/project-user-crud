import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';
import App from './App.tsx';
import UserDetail from './Details.tsx';
import AddUser from './Adduser.tsx';

// Pastikan semua rute aplikasi Anda berada di dalam <BrowserRouter>
// Ini memastikan bahwa semua komponen anak (seperti App, Details, AddUser)
// memiliki akses ke hook perutean React.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        {/* Rute dinamis untuk menampilkan detail pengguna */}
        <Route path="/events/:id" element={<UserDetail />} />
        {/* Rute untuk menambahkan pengguna baru */}
        <Route path="/add-user" element={<AddUser />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
