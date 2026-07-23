'use client';

import React, { useState } from 'react';

import { Reservation, ReservationListProps } from '../type/reservationType';

export const ReservationList: React.FC<ReservationListProps> = ({ reservations }) => {
  // استیت برای نگهداری آیدی کارتی که در موبایل باز شده است
  const [expandedId, setExpandedId] = useState<string | number | null>(null);

  const toggleExpand = (id: string | number) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const renderStatusBadge = (status: Reservation['status']) => {
    const statusConfig = {
      CONFIRMED: { color: 'text-green-700 bg-green-100', label: 'Confirmed' },
      PENDING: { color: 'text-orange-700 bg-orange-100', label: 'Pending' },
      CANCELLED: { color: 'text-red-700 bg-red-100', label: 'Cancelled' },
    };

    const config = statusConfig[status];

    if (!config) return <span className="text-gray-500">-</span>;
       
    return (
      <span className={`inline-flex items-center justify-center px-2.5 py-1 text-xs font-medium rounded-md ${config.color}`}>
        {config.label}
      </span>
    );
  };

  if (!reservations || reservations.length === 0) {
    return (
      <div className="w-full bg-white rounded-2xl p-6 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-gray-100">
        <div className="flex flex-col items-center justify-center py-12 px-4">
          <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
            <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">No Reservations Found</h3>
          <p className="text-gray-500 text-sm max-w-sm text-center">
            There are currently no active reservations for this hotel. New bookings will appear here.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Header Section */}
      <div className="flex flex-wrap gap-4 justify-between items-center mb-6">
        <h2 className="text-lg font-bold text-gray-900">Upcoming Reservations</h2>
      </div>

      {/* 📱 Mobile View (Accordion Cards) */}
      <div className="flex flex-col gap-3 md:hidden">
        {reservations.map((reservation) => (
          <div 
            key={reservation.id} 
            className="border border-gray-100 rounded-xl bg-white shadow-sm overflow-hidden transition-all duration-200"
          >
            {/* 🔽 Header (Always visible & Clickable) */}
            <button 
              onClick={() => toggleExpand(reservation.id)}
              className="w-full flex justify-between items-center p-4 hover:bg-gray-50 active:bg-gray-100 transition-colors focus:outline-none text-left"
            >
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-sm font-bold shrink-0">
                  {reservation.guestName ? reservation.guestName.charAt(0).toUpperCase() : '?'}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{reservation.guestName}</p>
                  <p className="text-xs text-gray-400 mt-0.5">ID: #{reservation.id.toString().slice(-4)}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2 shrink-0">
                {renderStatusBadge(reservation.status)}
                {/* Chevron Icon for expand/collapse */}
                <svg 
                  className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${expandedId === reservation.id ? 'rotate-180' : ''}`} 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </button>

            {/* 📖 Details (Collapsible) */}
            {expandedId === reservation.id && (
              <div className="px-4 pb-4 pt-1 bg-gray-50/50 border-t border-gray-50">
                <div className="grid grid-cols-2 gap-y-4 gap-x-2 text-sm mt-3">
                  <div>
                    <p className="text-gray-500 text-xs mb-1">Room Type</p>
                    <p className="text-gray-900 font-medium">{reservation.room?.type || 'Standard'}</p>
                    <p className="text-gray-400 text-xs mt-0.5">Room {reservation.room?.roomNumber}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs mb-1">Total</p>
                    <p className="text-gray-900 font-bold">${Number(reservation.totalPrice).toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs mb-1">Check-in</p>
                    <p className="text-gray-900 font-medium">{reservation.checkInDate}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs mb-1">Check-out</p>
                    <p className="text-gray-900 font-medium">{reservation.checkOutDate}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* 💻 Desktop View (Table) */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left border-collapse whitespace-nowrap">
        
          <thead>
            <tr className="border-b border-gray-100 text-sm text-gray-500">
              <th className="pb-4 font-medium px-2">ID</th>
              <th className="pb-4 font-medium px-2">Guest</th>
              <th className="pb-4 font-medium px-2">Room Type</th>
              <th className="pb-4 font-medium px-2">Check-in</th>
              <th className="pb-4 font-medium px-2">Check-out</th>
                <th className="pb-4 font-medium px-2">Status</th>
              <th className="pb-4 font-medium px-2 text-right">Total Amount</th>
            
            </tr>
          </thead>
          <tbody className="text-sm">
            {reservations.map((reservation) => (
              <tr 
                key={reservation.id} 
                className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors"
              >
                <td className="py-4 px-2">
                  <span className="text-gray-500 font-medium">#{reservation.id.toString().slice(-4)}</span>
                </td>
                <td className="py-4 px-2">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-sm font-bold shrink-0">
                      {reservation.guestName ? reservation.guestName.charAt(0).toUpperCase() : '?'}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{reservation.guestName}</p>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-2 text-gray-700 font-medium">
                  {reservation.room?.type || 'Standard'} 
                  <span className="text-xs text-gray-400 ml-1 block mt-0.5">Room {reservation.room?.roomNumber}</span>
                </td>
                <td className="py-4 px-2 text-gray-700 font-medium">{reservation.checkInDate}</td>
                <td className="py-4 px-2 text-gray-700 font-medium">{reservation.checkOutDate}</td>
                  <td className="py-4 px-2">
                  {renderStatusBadge(reservation.status)}
                </td>
                <td className="py-4 px-2 text-right font-bold text-gray-900">
                  ${Number(reservation.totalPrice).toLocaleString()}
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
