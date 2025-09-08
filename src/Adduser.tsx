import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Events, Company, Task } from './Types';
import { userApi } from './service/Api';
import { Button } from './component/Button';
import { LoadingIndicator } from './component/LoadingIndicator';
import { Modal } from './component/Modal';

function AddUser() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState<Omit<Events, 'id' | 'created_at' | 'updated_at' | 'company' | 'task'>>({
    title: '',
    description: '',
    date: '',
    id_perusahaan: null,
    id_tugas: null
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loadingOptions, setLoadingOptions] = useState(true);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Load company and tasks when component mounts
  useEffect(() => {
    const loadOptions = async () => {
      try {
        setLoadingOptions(true);
        // Memanggil userApi.getFormData() yang sudah ada
        const { companies, tasks } = await userApi.getFormData();
        setCompanies(companies);
        setTasks(tasks);
      } catch (err) {
        console.error("Failed to load options:", err);
        setErrorMessage("Failed to load companies or tasks. Please make sure Laravel API is running.");
        setShowErrorModal(true);
      } finally {
        setLoadingOptions(false);
      }
    };
    loadOptions();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'id_perusahaan' || name === 'id_tugas' ? (value ? Number(value) : null) : value
    }));

    // Clear error for the current field
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleReset = () => {
    setFormData({
      title: '',
      description: '',
      date: '',
      id_perusahaan: null,
      id_tugas: null
    });
    setErrors({});
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.title.trim()) {
      newErrors.title = "Title is required.";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Description is required.";
    }

    if (!formData.date) {
      newErrors.date = "Date is required.";
    }

    if (!formData.id_perusahaan) {
      newErrors.id_perusahaan = "Company is required.";
    }

    if (!formData.id_tugas) {
      newErrors.id_tugas = "Task is required.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const dataToSend = {
        title: formData.title,
        description: formData.description,
        date: formData.date,
        id_perusahaan: formData.id_perusahaan,
        id_tugas: formData.id_tugas
      };

      await userApi.createEvent(dataToSend);

      // Redirect to main page after success
      navigate('/');
    } catch (err) {
      console.error('Failed to create event:', err);
      const errorMsg = err instanceof Error ? err.message : 'Unknown error';
      setErrorMessage(`Failed to create event: ${errorMsg}`);
      setShowErrorModal(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loadingOptions) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <LoadingIndicator size="lg" text="Loading form data..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-md">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Add New User</h1>
          <Button variant="secondary" onClick={() => navigate('/')}>
            Back to User
          </Button>
        </div>

        <div className="space-y-6">
          <form onSubmit={handleSubmit}>
            {/* Title */}
            <div>
              <label htmlFor="title" className="block mb-2 text-sm font-medium text-gray-900">
                Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter event title"
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                required
              />
              {errors.title && <p className="mt-2 text-sm text-red-600">{errors.title}</p>}
            </div>

            {/* Description */}
            <div>
              <label htmlFor="description" className="block mb-2 text-sm font-medium text-gray-900">
                Description <span className="text-red-500">*</span>
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter event description"
                rows={4}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                required
              />
              {errors.description && <p className="mt-2 text-sm text-red-600">{errors.description}</p>}
            </div>

            {/* Date */}
            <div>
              <label htmlFor="date" className="block mb-2 text-sm font-medium text-gray-900">
                Date <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                id="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                required
              />
              {errors.date && <p className="mt-2 text-sm text-red-600">{errors.date}</p>}
            </div>

            {/* Company & Task */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Company Select */}
              <div>
                <label htmlFor="id_perusahaan" className="block mb-2 text-sm font-medium text-gray-900">
                  Company <span className="text-red-500">*</span>
                </label>
                <select
                  id="id_perusahaan"
                  name="id_perusahaan"
                  value={formData.id_perusahaan || ''}
                  onChange={handleChange}
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                  required
                >
                  <option value="">Select a company</option>
                  {companies.map(c => (
                    <option key={c.id_perusahaan} value={c.id_perusahaan}>
                      {c.nama_perusahaan}
                    </option>
                  ))}
                </select>
                {errors.id_perusahaan && <p className="mt-2 text-sm text-red-600">{errors.id_perusahaan}</p>}
                {companies.length === 0 && !loadingOptions && (
                  <p className="mt-1 text-sm text-amber-600">
                    No companies found. Please add companies through the Laravel backend first.
                  </p>
                )}
              </div>

              {/* Task Select */}
              <div>
                <label htmlFor="id_tugas" className="block mb-2 text-sm font-medium text-gray-900">
                  Task <span className="text-red-500">*</span>
                </label>
                <select
                  id="id_tugas"
                  name="id_tugas"
                  value={formData.id_tugas || ''}
                  onChange={handleChange}
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                  required
                >
                  <option value="">Select a task</option>
                  {tasks.map(t => (
                    <option key={t.id_tugas} value={t.id_tugas}>
                      {t.nama_tugas}
                    </option>
                  ))}
                </select>
                {errors.id_tugas && <p className="mt-2 text-sm text-red-600">{errors.id_tugas}</p>}
                {tasks.length === 0 && !loadingOptions && (
                  <p className="mt-1 text-sm text-amber-600">
                    No tasks found. Please add tasks through the Laravel backend first.
                  </p>
                )}
              </div>
            </div>

            {/* Debug Info - untuk memastikan data terkirim dengan benar */}
            <div className="text-xs text-gray-500 bg-gray-100 p-2 rounded">
              <p><strong>Debug Info:</strong></p>
              <p>Companies loaded: {companies.length}</p>
              <p>Tasks loaded: {tasks.length}</p>
              <p>Selected Company ID: {formData.id_perusahaan || 'None'}</p>
              <p>Selected Task ID: {formData.id_tugas || 'None'}</p>
              <p>API Base URL: {import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api'}</p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-6 border-t mt-6">
              <Button
                type="submit"
                variant="primary"
                disabled={isSubmitting || loadingOptions}
              >
                {isSubmitting ? 'Adding Event...' : 'Add Event'}
              </Button>

              <Button
                type="button"
                variant="secondary"
                onClick={handleReset}
                disabled={isSubmitting || loadingOptions}
              >
                Reset Form
              </Button>
            </div>
          </form>
        </div>
      </div>

      <Modal
        show={showErrorModal}
        onClose={() => setShowErrorModal(false)}
        title="Error"
        message={errorMessage}
      />
    </div>
  );
}

export default AddUser;
