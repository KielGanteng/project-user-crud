// src/Types.ts
export interface Events {
  id: number;
  title: string;
  description: string;
  date: string;
  id_perusahaan: number | null;
  id_tugas: number | null;
  created_at: string;
  updated_at: string;
  // Relasi data yang di-load dari Laravel
  company?: Company | null;
  task?: Task | null;
}

export interface Company {
  id_perusahaan: number;
  nama_perusahaan: string;
  alamat_perusahaan: string;
  created_at: string;
  updated_at: string;
}

export interface Task {
  id_tugas: number;
  nama_tugas: string;
  created_at: string;
  updated_at: string;
}

// Type untuk API response format sesuai dengan Laravel controller
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

// Type untuk create/update operations
export type CreateEventData = Omit<Events, 'id' | 'created_at' | 'updated_at' | 'company' | 'task'>;
export type UpdateEventData = Partial<Omit<Events, 'id' | 'created_at' | 'updated_at' | 'company' | 'task'>>;

export interface ModalProps {
  show: boolean;
  onClose: () => void;
  title: string;
  message: string;
  onConfirm?: () => void;
  isConfirmModal?: boolean;
}