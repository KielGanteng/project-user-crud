import { useEffect, useState } from 'react'
import { useParams, useNavigate, useLocation } from 'react-router-dom'
import type { Events, Company, Task, UpdateEventData } from './Types'
import { userApi } from './service/Api'
import { Button } from './component/Button'
import { LoadingIndicator } from './component/LoadingIndicator'
import { Modal } from './component/Modal'

function UserDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const [event, setEvent] = useState<Events | null>(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<Partial<Events>>({});
  const [error, setError] = useState<string | null>(null);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [modalMessage, setModalMessage] = useState("");
  const [modalTitle, setModalTitle] = useState("");
  const [isConfirmModal, setIsConfirmModal] = useState(false);

  // Helper function to format date for input
  const formatDateForInput = (dateValue: string | Date | undefined): string => {
    if (!dateValue) return '';
    
    try {
      const date = typeof dateValue === 'string' ? new Date(dateValue) : dateValue;
      if (isNaN(date.getTime())) return '';
      return date.toISOString().split('T')[0];
    } catch {
      return '';
    }
  };

  useEffect(() => {
    const fetchEvent = async () => {
      if (!id) return;
      try {
        setLoading(true);
        const eventData = await userApi.fetchEventById(Number(id));
        setEvent(eventData);
        
        // Load companies and tasks untuk dropdown saat edit
        const formData = await userApi.getFormData();
        setCompanies(formData.companies);
        setTasks(formData.tasks);
        
        // Cek apakah mode edit diaktifkan dari navigasi
        if (location.state && location.state.isEditing) {
          setIsEditing(true);
          if (eventData) {
            setFormData(eventData);
          }
        }
      } catch (error) {
        console.error('Failed to fetch event details:', error);
        setError('Failed to load event details. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id, location.state]);

  const handleEditClick = () => {
    setIsEditing(true);
    setFormData(event || {});
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'id_perusahaan' || name === 'id_tugas' ? (value ? Number(value) : null) : value
    }));
  };

  const validateForm = () => {
    if (!formData.title?.trim()) {
      setModalTitle("Validation Error");
      setModalMessage("Title is required.");
      setIsConfirmModal(false);
      setShowModal(true);
      return false;
    }
    
    if (!formData.description?.trim()) {
      setModalTitle("Validation Error");
      setModalMessage("Description is required.");
      setIsConfirmModal(false);
      setShowModal(true);
      return false;
    }
    
    if (!formData.date) {
      setModalTitle("Validation Error");
      setModalMessage("Date is required.");
      setIsConfirmModal(false);
      setShowModal(true);
      return false;
    }
    
    if (!formData.id_perusahaan) {
      setModalTitle("Validation Error");
      setModalMessage("Company is required.");
      setIsConfirmModal(false);
      setShowModal(true);
      return false;
    }
    
    if (!formData.id_tugas) {
      setModalTitle("Validation Error");
      setModalMessage("Task is required.");
      setIsConfirmModal(false);
      setShowModal(true);
      return false;
    }
    
    return true;
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setLoading(true);
    setError(null);
    
    try {
      const updateData: UpdateEventData = {
        title: formData.title,
        description: formData.description,
        date: formData.date,
        id_perusahaan: formData.id_perusahaan,
        id_tugas: formData.id_tugas
      };
      
      const updatedEvent = await userApi.updateEvent(Number(id), updateData);
      setEvent(updatedEvent);
      setIsEditing(false);
      setModalTitle("Success");
      setModalMessage("Event updated successfully!");
      setIsConfirmModal(false);
      setShowModal(true);
    } catch (err) {
      console.error('Failed to update event:', err);
      setModalTitle("Error");
      setModalMessage("Failed to update event: " + (err instanceof Error ? err.message : String(err)));
      setIsConfirmModal(false);
      setShowModal(true);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    setModalTitle("Confirm Deletion");
    setModalMessage("Are you sure you want to delete this event? This action cannot be undone.");
    setIsConfirmModal(true);
    setShowModal(true);
  };
  
  const handleModalConfirm = async () => {
    setShowModal(false);
    setLoading(true);
    
    try {
      await userApi.deleteEvent(Number(id));
      setModalTitle("Success");
      setModalMessage("Event deleted successfully.");
      setIsConfirmModal(false);
      setShowModal(true);
      setTimeout(() => navigate('/'), 1500);
    } catch (err) {
      console.error('Failed to delete event:', err);
      setModalTitle("Error");
      setModalMessage("Failed to delete event: " + (err instanceof Error ? err.message : String(err)));
      setIsConfirmModal(false);
      setShowModal(true);
    } finally {
      setLoading(false);
    }
  };
  
  const handleModalClose = () => {
    setShowModal(false);
    if (modalTitle === "Success" && modalMessage === "Event deleted successfully.") {
      navigate('/');
    }
  };

  if (loading && !event) {
    return <LoadingIndicator size="lg" text="Loading event details..." />;
  }

  if (error || !event) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
        <div className="text-center p-6 bg-white rounded-xl shadow-lg">
          <h2 className="text-2xl font-bold text-red-500 mb-2">Error</h2>
          <p className="text-gray-600 mb-4">{error || "Event not found"}</p>
          <Button variant="primary" onClick={() => navigate('/')}>
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-md">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Event Details</h1>
          <Button variant="secondary" onClick={() => navigate('/')}>
            Back to Events
          </Button>
        </div>
        
        <div className="space-y-6">
          <form onSubmit={handleSave}>
            {/* Title */}
            <div>
              <label htmlFor="title" className="block mb-2 text-sm font-medium text-gray-900">
                Title {isEditing && <span className="text-red-500">*</span>}
              </label>
              <input 
                type="text" 
                id="title" 
                name="title" 
                value={isEditing ? (formData.title || '') : (event.title || '')}
                onChange={handleChange}
                disabled={!isEditing}
                className={`bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5 ${!isEditing ? 'bg-gray-200 cursor-not-allowed' : 'focus:ring-blue-500 focus:border-blue-500'}`}
                required={isEditing}
              />
            </div>

            {/* Description */}
            <div>
              <label htmlFor="description" className="block mb-2 text-sm font-medium text-gray-900">
                Description {isEditing && <span className="text-red-500">*</span>}
              </label>
              <textarea
                id="description"
                name="description"
                value={isEditing ? (formData.description || '') : (event.description || '')}
                onChange={handleChange}
                disabled={!isEditing}
                rows={4}
                className={`bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5 ${!isEditing ? 'bg-gray-200 cursor-not-allowed' : 'focus:ring-blue-500 focus:border-blue-500'}`}
                required={isEditing}
              />
            </div>
            
            {/* Date */}
            <div>
              <label htmlFor="date" className="block mb-2 text-sm font-medium text-gray-900">
                Date {isEditing && <span className="text-red-500">*</span>}
              </label>
              <input
                type="date"
                id="date"
                name="date"
                value={isEditing ? formatDateForInput(formData.date) : formatDateForInput(event.date)}
                onChange={handleChange}
                disabled={!isEditing}
                className={`bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5 ${!isEditing ? 'bg-gray-200 cursor-not-allowed' : 'focus:ring-blue-500 focus:border-blue-500'}`}
                required={isEditing}
              />
            </div>

            {/* Company & Task */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="id_perusahaan" className="block mb-2 text-sm font-medium text-gray-900">
                  Company {isEditing && <span className="text-red-500">*</span>}
                </label>
                {isEditing ? (
                  <select
                    id="id_perusahaan"
                    name="id_perusahaan"
                    value={formData.id_perusahaan || ''}
                    onChange={handleChange}
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                  >
                    <option value="">Select a company</option>
                    {companies.map(c => (
                      <option key={c.id_perusahaan} value={c.id_perusahaan}>{c.nama_perusahaan}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    type="text"
                    value={event.company?.nama_perusahaan || 'N/A'}
                    disabled
                    className="bg-gray-200 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5 cursor-not-allowed"
                  />
                )}
              </div>
              <div>
                <label htmlFor="id_tugas" className="block mb-2 text-sm font-medium text-gray-900">Task</label>
                {isEditing ? (
                  <select
                    id="id_tugas"
                    name="id_tugas"
                    value={formData.id_tugas || ''}
                    onChange={handleChange}
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                  >
                    <option value="">Select a task</option>
                    {tasks.map(t => (
                      <option key={t.id_tugas} value={t.id_tugas}>{t.nama_tugas}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    type="text"
                    value={event.task?.nama_tugas || 'N/A'}
                    disabled
                    className="bg-gray-200 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5 cursor-not-allowed"
                  />
                )}
              </div>
            </div>

            {/* Read-only fields */}
            {!isEditing && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t">
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-900">
                    Created At
                  </label>
                  <input 
                    type="text" 
                    value={new Date(event.created_at).toLocaleString()}
                    disabled
                    className="bg-gray-200 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5 cursor-not-allowed" 
                  />
                </div>
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-900">
                    Updated At
                  </label>
                  <input 
                    type="text" 
                    value={new Date(event.updated_at).toLocaleString()}
                    disabled
                    className="bg-gray-200 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5 cursor-not-allowed" 
                  />
                </div>
              </div>
            )}

            {/* Action Buttons */}
            {isEditing ? (
              <div className="flex gap-4 pt-6 border-t mt-6">
                <Button 
                  type="submit"
                  variant="success"
                  disabled={loading}
                >
                  {loading ? 'Saving...' : 'Save Changes'}
                </Button>
                
                <Button 
                  type="button"
                  variant="danger"
                  onClick={handleDelete}
                  disabled={loading}
                >
                  {loading ? 'Deleting...' : 'Delete Event'}
                </Button>
                
                <Button 
                  type="button"
                  // ✅ PERBAIKAN: Mengganti variant "secondary"
                  variant="secondary"
                  onClick={() => setIsEditing(false)}
                  disabled={loading}
                >
                  Cancel
                </Button>
              </div>
            ) : (
              <div className="flex gap-4 pt-6 border-t mt-6">
                <Button 
                  type="button"
                  variant="primary"
                  onClick={handleEditClick}
                >
                  Edit
                </Button>
              </div>
            )}
          </form>
        </div>
      </div>
      <Modal
        show={showModal}
        onClose={handleModalClose}
        title={modalTitle}
        message={modalMessage}
        onConfirm={handleModalConfirm}
        isConfirmModal={isConfirmModal}
      />
    </div>
  );
}

export default UserDetail;
