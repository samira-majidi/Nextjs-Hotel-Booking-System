'use client';

import { Plus } from 'lucide-react'; 
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import toast from 'react-hot-toast';

import { RoomDto } from '@/entities/room/model/types'; 
import { HotelRoomsListsDashboard } from '@/widgets/dashboard/ui/HotelRoomListsDaShboard';
import { HotelRoomsList } from '@/widgets/hotel-rooms/ui/HotelroomList';

import { deleteRoom } from '../Api/deleteRoom';
import { AddRoomForm } from './CreateRooForm';

interface RoomSectionProps {
  hotelId: string | number; 
  rooms: RoomDto[];
}

export default function RoomSection({ hotelId, rooms }: RoomSectionProps) {
  const router = useRouter();

  // --- States for Add/Edit Form Modal ---
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<RoomDto | null>(null);

  // --- States for Preview Modal ---
  const [isPreviewModalOpen, setIsPreviewModalOpen] = useState(false);
  const [previewRoom, setPreviewRoom] = useState<RoomDto | null>(null);

  // 👇 State جدید برای مودال حذف
  const [roomToDelete, setRoomToDelete] = useState<RoomDto | null>(null);

  const handleAddNew = () => {
    setSelectedRoom(null);
    setIsFormModalOpen(true);
  };

  const handleEdit = (room: RoomDto) => {
    setSelectedRoom(room);
    setIsFormModalOpen(true);
  };

  const handlePreview = (room: RoomDto) => {
    setPreviewRoom(room);
    setIsPreviewModalOpen(true);
  };

  // 👇 وقتی روی دکمه سطل زباله کلیک میشه، فقط مودال رو باز می‌کنیم
  const handleDeleteClick = (room: RoomDto) => {
    setRoomToDelete(room);
  };

  // 👇 این تابع زمانی اجرا میشه که کاربر توی مودال روی "Yes" کلیک کنه
  const confirmDelete = async () => {
    if (!roomToDelete) return;

    try {
      await deleteRoom(roomToDelete.id);
      toast.success('Room successfully deleted! 🗑️');
      setRoomToDelete(null); // بستن مودال بعد از موفقیت
      router.refresh(); 
    } catch (error) {
      toast.error('Oops! Something went wrong while deleting. 🤦‍♀️');
      console.error("Failed to delete room:", error);
    }
  };

  return (
    <div className="w-full">
      {/* Header section with Title and Add button */}
      <div className="flex justify-end w-full mb-4">
        <button
          onClick={handleAddNew}
          className="w-fit flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all shadow-md font-medium"
        >
          <Plus className="w-5 h-5" />
          Add Room
        </button>
      </div>

      {/* Admin Rooms List */}
      <HotelRoomsListsDashboard 
        rooms={rooms} 
        onEdit={handleEdit} 
        onPreview={handlePreview} 
        onDelete={handleDeleteClick} // 👈 اینجا به جای حذف مستقیم، تابعی که مودال رو باز میکنه میدیم
      />

      {/* --- Add/Edit Form Modal --- */}
      {isFormModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto relative p-6">
            <button
              onClick={() => setIsFormModalOpen(false)}
              className="absolute top-5 right-5 text-gray-500 hover:text-gray-800 transition-colors"
            >
              ✕
            </button>
            <h2 className="text-2xl font-bold mb-6 text-gray-800">
              {selectedRoom ? 'Edit Room' : 'Add New Room'}
            </h2>
            <AddRoomForm 
              key={selectedRoom ? `edit-${selectedRoom.id}` : 'new-room'} 
              initialData={selectedRoom} 
              hotelId={Number(hotelId)} 
              onSuccess={() => setIsFormModalOpen(false)} 
            />
          </div>
        </div>
      )}

      {/* --- Customer Preview Modal --- */}
      {isPreviewModalOpen && previewRoom && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4">
          <div className="bg-gray-50 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto relative p-6 sm:p-8">
            <button
              onClick={() => setIsPreviewModalOpen(false)}
              className="absolute top-4 right-4 z-10 text-gray-500 hover:text-red-500 bg-white rounded-full p-1.5 shadow-sm transition-all"
            >
              ✕
            </button>
            <div className="mb-6 border-b border-gray-200 pb-4">
              <h2 className="text-2xl font-bold text-gray-800">Customer Preview</h2>
              <p className="text-sm text-gray-500 mt-1">This is how this specific room appears to customers.</p>
            </div>
            <HotelRoomsList rooms={[previewRoom]} />
          </div>
        </div>
      )}

      {/* --- Delete Confirmation Modal --- 👇 این بخش جدید اضافه شد */}
      {roomToDelete && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm p-6 text-center transform transition-all">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
              <svg className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Delete Room</h3>
            <p className="text-sm text-gray-500 mb-6">
              Are you sure you want to delete room <span className="font-semibold text-gray-700">{roomToDelete.roomNumber}</span>? This action cannot be undone.
            </p>
            <div className="flex justify-center gap-3">
              <button
                onClick={() => setRoomToDelete(null)}
                className="px-4 py-2 w-full bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 w-full bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition-colors shadow-sm"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
      
    </div>
  );
}
