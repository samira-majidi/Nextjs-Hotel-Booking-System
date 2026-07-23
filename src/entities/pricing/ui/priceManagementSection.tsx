'use client';

import { useState } from 'react';

import { PricingRuleForm } from '@/entities/pricing/ui/PricingRuleform';
import { RoomDto } from '@/entities/room/model/types';

import { useGetPricingRules } from '../hooks/usePricingrule';

interface PriceManagementSectionProps {
  rooms?: RoomDto[]; 
}

export default function PriceManagementSection({ rooms = [] }: PriceManagementSectionProps) {
  const [selectedRoomId, setSelectedRoomId] = useState<string | number | null>(
    rooms.length > 0 ? rooms[0].id : null
  );
  
  const [isFormOpen, setIsFormOpen] = useState(false);
  // استیت جدید برای مدیریت باز و بسته بودن لیست اتاق‌ها در موبایل
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const { data: pricingRules, isLoading } = useGetPricingRules(selectedRoomId);

  if (!rooms || rooms.length === 0) {
    return (
      <div className="flex items-center justify-center p-8 bg-gray-50 rounded-xl border border-dashed border-gray-300">
        <p className="text-gray-500 font-medium">No rooms available for this hotel.</p>
      </div>
    );
  }

  const selectedRoom = rooms.find((r) => r.id === selectedRoomId);

  const handleRoomSelect = (roomId: string | number) => {
    setSelectedRoomId(roomId);
    setIsFormOpen(false);
    // بعد از انتخاب اتاق، منوی موبایل بسته بشه
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 w-full max-w-7xl mx-auto mt-4 gap-4">
      {/* ستون سمت چپ: لیست اتاق‌ها */}
      <div className="lg:col-span-4 flex flex-col max-h-[700px] lg:overflow-y-auto pr-1">
        <div className="mb-6 lg:mb-8">
          <h2 className="text-2xl font-bold text-gray-800">Room Pricing Management</h2>
          <p className="text-gray-500 mt-2 text-sm">
             Select a room below to configure dynamic pricing rules, seasonal rates, and special discounts.
          </p>
        </div>

        {/* دکمه باز و بسته کردن لیست اتاق‌ها مخصوص موبایل و تبلت */}
        <div className="lg:hidden">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4 px-1">
            Selected Room
          </h3>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="flex items-center justify-between w-full bg-blue-50 border border-blue-200 p-4 rounded-xl text-blue-700 font-semibold shadow-sm transition-colors"
          >
            <div className="flex items-center gap-4">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              <span>Room {selectedRoom?.roomNumber}</span>
            </div>
            <svg 
              className={`w-5 h-5 transition-transform duration-200 ${isMobileMenuOpen ? 'rotate-180' : ''}`} 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>

        {/* لیست اصلی اتاق‌ها (در دسکتاپ همیشه بازه، در موبایل با دکمه باز میشه) */}
        <div className={`flex-col gap-3 ${isMobileMenuOpen ? 'flex' : 'hidden lg:flex'}`}>
          <h3 className="hidden lg:block text-sm font-bold text-gray-500 uppercase tracking-wider mb-1 px-1">
            Select a Room
          </h3>
             
          {rooms.map((room) => {
            const isSelected = selectedRoomId === room.id;

            return (
              <button
                key={room.id}
                onClick={() => handleRoomSelect(room.id)}
                className={`group flex items-center justify-between w-full text-left p-4 rounded-xl transition-all duration-200 ${
                  isSelected
                    ? 'shadow-sm ring-1 ring-blue-500/50 bg-white'
                    : 'bg-white hover:bg-gray-50 border border-transparent hover:border-gray-200'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`p-2.5 rounded-lg transition-colors ${
                      isSelected
                        ? 'bg-blue-100 text-blue-600'
                        : 'bg-gray-100 text-gray-500 group-hover:text-blue-500'
                    }`}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2.5"
                        d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className={`font-bold ${isSelected ? 'text-blue-900' : 'text-gray-700'}`}>
                      Room {room.roomNumber}
                    </h4>
                    <p className={`text-xs mt-0.5 font-medium ${isSelected ? 'text-blue-600' : 'text-gray-400'}`}>
                      {room.type}
                    </p>
                  </div>
                </div>

                {isSelected && (
                  <span className="flex h-3 w-3 relative">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* ستون سمت راست: لیست قوانین یا فرم */}
      <div className="lg:col-span-8 mt-6 lg:mt-0">
        {selectedRoomId ? (
          <div className="bg-white shadow-sm rounded-xl overflow-hidden h-full flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-500 border border-gray-100">
            {/* هدر */}
            <div className="bg-gradient-to-r from-blue-50/80 to-transparent px-6 py-5 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-sm text-gray-500 mt-1">
                  Configure dynamic pricing for{' '}
                  <span className="font-bold text-blue-600 bg-blue-100 px-2 py-0.5 rounded-md">
                    Room {selectedRoom?.roomNumber}
                  </span>
                </p>
              </div>
              
              {!isFormOpen && (
                <button
                  onClick={() => setIsFormOpen(true)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm flex items-center justify-center gap-2 shrink-0"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
                  </svg>
                  Add Rule
                </button>
              )}
            </div>

            {/* بدنه محتوا */}
            <div className="p-4 sm:p-6 bg-gray-50/40 flex-1">
              {isFormOpen ? (
                <PricingRuleForm 
                  roomId={String(selectedRoomId)} 
                  onCancel={() => setIsFormOpen(false)} 
                  onSuccessCallback={() => setIsFormOpen(false)} 
                />
              ) : (
                <div className="h-full flex flex-col">
                  {isLoading ? (
                    <div className="flex items-center justify-center flex-1 py-12">
                      <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                    </div>
                  ) : pricingRules && pricingRules.length > 0 ? (
                    <div className="flex flex-col gap-3">
                      {pricingRules.map((rule: any) => (
                        <div key={rule.id} className="p-4 bg-white rounded-xl border border-gray-200 shadow-sm flex justify-between items-center hover:border-blue-200 transition-colors">
                          <div>
                            <h4 className="font-bold text-gray-700">{rule.type || 'Rule Name'}</h4>
                            <p className="text-sm text-gray-500 mt-1">
                              Dates: {new Date(rule.startDate).toLocaleDateString()} - {new Date(rule.endDate).toLocaleDateString()}
                            </p>
                          </div>
                          <div className="text-right">
                           <span className="px-3 py-1.5 rounded-md text-sm font-extrabold bg-green-100 text-green-700">
                             ${Number(rule.price).toFixed(2)}
                           </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center flex-1 py-12 bg-white rounded-xl border border-gray-200 border-dashed">
                      <div className="w-16 h-16 bg-blue-50 text-blue-200 rounded-full flex items-center justify-center mb-4">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                      </div>
                      <p className="text-gray-500 font-medium mb-1">No pricing rules found</p>
                      <p className="text-gray-400 text-sm mb-4">There are no active pricing rules for this room yet.</p>
                      <button 
                        onClick={() => setIsFormOpen(true)}
                        className="text-blue-600 font-semibold hover:text-blue-700 transition-colors text-sm"
                      >
                        + Create the first rule
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="h-full flex items-center justify-center bg-gray-50 rounded-2xl border border-dashed border-gray-300 p-8">
            <p className="text-gray-400 font-medium text-center">
              Please select a room from the list<br />to manage its pricing rules.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
