import React from 'react';
import { Button } from './Button'
import type { Events } from '../Types';

interface UserTableProps {
  users: Events[];
  onViewDetail: (eventId: number, isEditing?: boolean) => void;
  onDeleteUser: (eventId: number) => void;
  isLoading: boolean;
}

const UserTable: React.FC<UserTableProps> = ({ 
  users, 
  onViewDetail, 
  onDeleteUser, 
  isLoading 
}) => {
  return (
    <div className="overflow-x-auto bg-white shadow-lg rounded-lg">
      <table className="w-full table-auto">
        <thead>
          <tr className="bg-gray-600">
            <th className="text-white px-6 py-4 text-lg font-semibold text-left">User</th>
            <th className="text-white px-6 py-4 text-lg font-semibold text-left">Description</th>
            <th className="text-white px-6 py-4 text-lg font-semibold text-left">Date</th>
            <th className="text-white px-6 py-4 text-lg font-semibold text-left">Company</th>
            <th className="text-white px-6 py-4 text-lg font-semibold text-left">Task</th>
            <th className="text-white px-6 py-4 text-lg font-semibold text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0 ? (
            <EmptyTableRow />
          ) : (
            users.map((event, index) => (
              <EventRow 
                key={event.id || index}
                event={event}
                onViewDetail={onViewDetail}
                onDeleteUser={onDeleteUser}
                isLoading={isLoading}
              />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

const EmptyTableRow: React.FC = () => (
  <tr>
    <td colSpan={6} className="bg-gray-50 text-gray-500 px-6 py-12 text-center border-b">
      <div className="flex flex-col items-center">
        <svg className="w-12 h-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3a4 4 0 118 0v4M5 7h14l-1 10H6L5 7z" />
        </svg>
        <p className="text-lg font-medium">No events found</p>
        <p className="text-sm">Click "Add New Event" to create your first event</p>
      </div>
    </td>
  </tr>
);

interface EventRowProps {
  event: Events;
  onViewDetail: (eventId: number, isEditing?: boolean) => void;
  onDeleteUser: (eventId: number) => void;
  isLoading: boolean;
}

const EventRow: React.FC<EventRowProps> = ({ event, onViewDetail, onDeleteUser, isLoading }) => {
  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString('id-ID', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch {
      return dateString;
    }
  };

  const handleEdit = () => {
    if (event.id) {
      onViewDetail(event.id, true);
    }
  };

  const handleDelete = () => {
    if (event.id) {
      onDeleteUser(event.id);
    }
  };

  return (
    <tr className="hover:bg-gray-50 transition-colors">
      <td className="bg-white text-gray-800 px-6 py-4 text-md border-b font-medium">
        {event.title || '-'}
      </td>
      <td className="bg-white text-gray-700 px-6 py-4 text-md border-b max-w-xs">
        <div className="truncate" title={event.description || ''}>
          {event.description || '-'}
        </div>
      </td>
      <td className="bg-white text-gray-700 px-6 py-4 text-md border-b">
        {event.date ? formatDate(event.date) : '-'}
      </td>
      <td className="bg-white text-gray-700 px-6 py-4 text-md border-b">
        {event.company?.nama_perusahaan || '-'}
      </td>
      <td className="bg-white text-gray-700 px-6 py-4 text-md border-b">
        {event.task?.nama_tugas || '-'}
      </td>
      <td className="bg-white text-gray-700 px-6 py-4 text-md border-b">
        <div className="flex gap-2">
          <Button
            variant="success"
            onClick={handleEdit} 
            disabled={isLoading || !event.id}
            className="px-3 py-1.5 text-xs"
          >
            Edit
          </Button>
          <Button
            variant="danger"
            onClick={handleDelete}
            disabled={isLoading || !event.id}
            className="px-3 py-1.5 text-xs"
          >
            Delete
          </Button>
        </div>
      </td>
    </tr>
  );
};

export default UserTable;