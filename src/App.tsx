import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './App.css';
import './index.css';

// Import komponen dan layanan yang diperlukan
import type { Events } from './Types';
import { userApi } from './service/Api';
import { Button } from './component/Button';
import { LoadingIndicator } from './component/LoadingIndicator';
import UserTable from './component/UserTable';
import UserStats from './component/User';

// Definisi type untuk Pagination
interface PaginationData {
  current_page: number;
  last_page: number;
  from: number;
  to: number;
  total: number;
  links: {
    first: string;
    last: string;
    prev: string | null;
    next: string | null;
  };
}

/**
 * Komponen utama aplikasi untuk menampilkan dashboard manajemen event.
 */
function App() {
  const [users, setUsers] = useState<Events[]>([]);
  const [pagination, setPagination] = useState<PaginationData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  /**
   * Mengambil daftar event dari API.
   * @param url URL untuk mengambil data (default: endpoint utama).
   */
  const fetchUsers = async (url: string = 'http://127.0.0.1:8000/api/events') => {
    try {
      setIsLoading(true);
      setError(null);
      
      const response = await userApi.fetchPaginatedEvents(url);
      
      // PERBAIKAN: Periksa apakah respons memiliki properti 'data' dan 'success' yang valid
      if (response.success && response.data) {
        setUsers(response.data.data || []);
        setPagination(response.data);
      } else {
        // Jika respons tidak berhasil atau data kosong, tampilkan pesan error
        setError(response.message || 'Gagal mengambil data event. Format respons API tidak valid.');
      }
      
      setIsLoading(false);
    } catch (e) {
      setError('Gagal mengambil data event. Silakan coba lagi nanti.');
      setIsLoading(false);
      console.error(e);
    }
  };

  /**
   * Handler untuk berpindah halaman pagination.
   * @param url URL halaman yang akan diambil.
   */
  const handlePageChange = (url: string) => {
    fetchUsers(url);
  };
  
  /**
   * Handler untuk menambah event baru.
   */
  const handleAddUser = () => {
    navigate('/add-user');
  };

  /**
   * Handler untuk melihat detail event.
   * @param eventId ID event yang akan dilihat.
   * @param isEditing Apakah dalam mode edit.
   */
  const handleViewDetail = (eventId: number, isEditing: boolean = false) => {
    navigate(`/events/${eventId}`, { state: { isEditing } });
  };
  
  /**
   * Handler untuk menghapus event.
   * @param eventId ID event yang akan dihapus.
   */
  const handleDeleteUser = async (eventId: number) => {
    // Tampilkan konfirmasi, tapi ganti dengan modal kustom (bukan window.confirm)
    // Untuk saat ini, kita akan menggunakan alert sementara untuk debugging.
    if (window.confirm('Apakah Anda yakin ingin menghapus event ini?')) {
      setIsLoading(true);
      try {
        await userApi.deleteEvent(eventId);
        // Perbarui data setelah penghapusan
        fetchUsers();
      } catch (e) {
        setError('Gagal menghapus event. Silakan coba lagi.');
        console.error('Error deleting event:', e);
      } finally {
        setIsLoading(false);
      }
    }
  };

  // Panggil fetchUsers saat komponen dimuat
  useEffect(() => {
    fetchUsers();
  }, []); // [] memastikan useEffect hanya berjalan sekali

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-100">
        <LoadingIndicator />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-100">
        <div className="text-center text-red-500 font-medium">{error}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8 font-sans">
      <div className="container mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-center mb-6">
          <div>
            <h1 className='font-bold text-3xl text-gray-800'>Manajemen User</h1>
            <p className="text-gray-600 mt-1">Kelola user, perusahaan, dan tugas Anda</p>
          </div>
          <Button
            variant="success"
            onClick={handleAddUser}
            disabled={isLoading}
          >
            + Tambah User Baru
          </Button>
        </div>

        <UserStats users={users} />

        <div className="mt-6">
          <UserTable
            users={users}
            onViewDetail={handleViewDetail}
            onDeleteUser={handleDeleteUser}
            isLoading={isLoading}
          />
        </div>

        {/* Tambahkan navigasi pagination di sini */}
        {pagination && (
          <div className="flex justify-center mt-6 gap-4 items-center">
            <Button
              onClick={() => handlePageChange(pagination.links.prev)}
              disabled={!pagination.links.prev}
              variant="primary"
            >
              Sebelumnya
            </Button>
            <span className="text-gray-700">Halaman {pagination.current_page} dari {pagination.last_page}</span>
            <Button
              onClick={() => handlePageChange(pagination.links.next)}
              disabled={!pagination.links.next}
              variant="primary"
            >
              Berikutnya
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
