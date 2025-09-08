// src/service/Api.ts
import type { Events, Company, Task, CreateEventData, UpdateEventData, ApiResponse } from '../Types';

// Sesuaikan dengan URL Laravel API yang benar
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api';

// Helper function untuk error handling yang konsisten
const handleApiError = async (response: Response) => {
  if (!response.ok) {
    let errorMessage = `HTTP error! status: ${response.status}`;
    
    try {
      const errorData = await response.json();
      errorMessage = errorData.message || errorMessage;
      
      console.error('API Error Details:', {
        status: response.status,
        statusText: response.statusText,
        url: response.url,
        error: errorData
      });
    } catch (parseError) {
      console.error('Failed to parse error response:', parseError);
    }
    
    throw new Error(errorMessage);
  }
};

// Helper function untuk request headers yang konsisten
const getHeaders = () => ({
  'Accept': 'application/json',
  'Content-Type': 'application/json',
});

export const userApi = {
  // Events API - sesuai dengan Laravel routes
  
  /**
   * Mengambil event dengan dukungan pagination.
   * Mengembalikan seluruh objek respons yang berisi data dan metadata pagination.
   * @param url URL endpoint (termasuk query params untuk pagination).
   */
  async fetchPaginatedEvents(url: string): Promise<ApiResponse<any>> {
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: getHeaders(),
      });
      await handleApiError(response);
      const data: ApiResponse<any> = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching paginated events:', error);
      throw error;
    }
  },

  async fetchEventById(id: number): Promise<Events | null> {
    try {
      const response = await fetch(`${API_BASE_URL}/events/${id}`, {
        method: 'GET',
        headers: getHeaders(),
      });
      await handleApiError(response);
      const data: ApiResponse<Events> = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error fetching event by ID:', error);
      throw error;
    }
  },

  async createEvent(eventData: CreateEventData): Promise<Events> {
    try {
      const response = await fetch(`${API_BASE_URL}/events`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(eventData),
      });
      await handleApiError(response);
      const data: ApiResponse<Events> = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error creating event:', error);
      throw error;
    }
  },

  async updateEvent(id: number, eventData: UpdateEventData): Promise<Events> {
    try {
      const response = await fetch(`${API_BASE_URL}/events/${id}`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify(eventData),
      });
      await handleApiError(response);
      const data: ApiResponse<Events> = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error updating event:', error);
      throw error;
    }
  },

  async deleteEvent(id: number): Promise<void> {
    try {
      const response = await fetch(`${API_BASE_URL}/events/${id}`, {
        method: 'DELETE',
        headers: getHeaders(),
      });
      await handleApiError(response);
    } catch (error) {
      console.error('Error deleting event:', error);
      throw error;
    }
  },

  // Companies API - sesuai dengan Laravel routes
  async fetchCompanies(): Promise<Company[]> {
    try {
      console.log('Fetching companies from:', `${API_BASE_URL}/companies`);
      const response = await fetch(`${API_BASE_URL}/companies`, {
        method: 'GET',
        headers: getHeaders(),
      });
      
      console.log('Companies response status:', response.status);
      console.log('Companies response headers:', response.headers);
      
      await handleApiError(response);
      const data: ApiResponse<Company[]> = await response.json();
      
      console.log('Companies response data:', data);
      console.log('Companies array length:', data.data?.length || 0);
      
      return data.data || [];
    } catch (error) {
      console.error('Error fetching companies:', error);
      throw error;
    }
  },

  async fetchCompanyById(id: number): Promise<Company | null> {
    try {
      const response = await fetch(`${API_BASE_URL}/companies/${id}`, {
        method: 'GET',
        headers: getHeaders(),
      });
      await handleApiError(response);
      const data: ApiResponse<Company> = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error fetching company by ID:', error);
      throw error;
    }
  },

  async createCompany(companyData: { nama_perusahaan: string; alamat_perusahaan: string }): Promise<Company> {
    try {
      const response = await fetch(`${API_BASE_URL}/companies`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(companyData),
      });
      await handleApiError(response);
      const data: ApiResponse<Company> = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error creating company:', error);
      throw error;
    }
  },

  async updateCompany(id: number, companyData: { nama_perusahaan: string; alamat_perusahaan: string }): Promise<Company> {
    try {
      const response = await fetch(`${API_BASE_URL}/companies/${id}`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify(companyData),
      });
      await handleApiError(response);
      const data: ApiResponse<Company> = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error updating company:', error);
      throw error;
    }
  },

  async deleteCompany(id: number): Promise<void> {
    try {
      const response = await fetch(`${API_BASE_URL}/companies/${id}`, {
        method: 'DELETE',
        headers: getHeaders(),
      });
      await handleApiError(response);
    } catch (error) {
      console.error('Error deleting company:', error);
      throw error;
    }
  },

  // Tasks API - sesuai dengan Laravel routes
  async fetchTasks(): Promise<Task[]> {
    try {
      console.log('Fetching tasks from:', `${API_BASE_URL}/tasks`);
      const response = await fetch(`${API_BASE_URL}/tasks`, {
        method: 'GET',
        headers: getHeaders(),
      });
      
      console.log('Tasks response status:', response.status);
      
      await handleApiError(response);
      const data: ApiResponse<Task[]> = await response.json();
      
      console.log('Tasks response data:', data);
      console.log('Tasks array length:', data.data?.length || 0);
      
      return data.data || [];
    } catch (error) {
      console.error('Error fetching tasks:', error);
      throw error;
    }
  },

  async fetchTaskById(id: number): Promise<Task | null> {
    try {
      const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
        method: 'GET',
        headers: getHeaders(),
      });
      await handleApiError(response);
      const data: ApiResponse<Task> = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error fetching task by ID:', error);
      throw error;
    }
  },

  async createTask(taskData: { nama_tugas: string }): Promise<Task> {
    try {
      const response = await fetch(`${API_BASE_URL}/tasks`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(taskData),
      });
      await handleApiError(response);
      const data: ApiResponse<Task> = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error creating task:', error);
      throw error;
    }
  },

  async updateTask(id: number, taskData: { nama_tugas: string }): Promise<Task> {
    try {
      const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify(taskData),
      });
      await handleApiError(response);
      const data: ApiResponse<Task> = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error updating task:', error);
      throw error;
    }
  },

  async deleteTask(id: number): Promise<void> {
    try {
      const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
        method: 'DELETE',
        headers: getHeaders(),
      });
      await handleApiError(response);
    } catch (error) {
      console.error('Error deleting task:', error);
      throw error;
    }
  },

  // Method untuk mendapatkan data form (companies dan tasks untuk dropdown)
  async getFormData(): Promise<{ companies: Company[], tasks: Task[] }> {
    try {
      const [companies, tasks] = await Promise.all([
        this.fetchCompanies(),
        this.fetchTasks()
      ]);
      return { companies, tasks };
    } catch (error) {
      console.error('Error fetching form data:', error);
      throw error;
    }
  },
};
