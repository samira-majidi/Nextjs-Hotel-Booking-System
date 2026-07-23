'use client';

import { UseFormRegisterReturn } from 'react-hook-form';

import { City } from '@/entities/hotel/model/types';

interface CitySelectProps {
  cities: City[];
  registration: UseFormRegisterReturn; 
  error?: string;
}

export const CitySelect = ({ cities, registration, error }: CitySelectProps) => {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor="cityId" className="text-sm font-medium text-gray-700">
        Select City
      </label>
      
      <select
        id="cityId"
        {...registration}
        className={`border p-2 rounded-md focus:outline-none focus:ring-2 ${
          error ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-blue-200'
        }`}
      >
        <option value="">Please select a city...</option>
        {cities.map((city) => (
          
          <option key={city.id} value={city.id}>
            {city.name}
          </option>
        ))}
      </select>

     
      {error && <span className="text-red-500 text-xs">{error}</span>}
    </div>
  );
};
