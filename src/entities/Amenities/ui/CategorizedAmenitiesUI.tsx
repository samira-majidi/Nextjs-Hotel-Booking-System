'use client'; 

import { 
  Baby, BaggageClaim, Bath, Briefcase, Bus, Car, Cctv,
  CheckCircle2,   ChevronDown, ChevronUp, 
  Clock, Coffee, ConciergeBell, Dices, Dog, 
  Dumbbell, Flame, Gamepad2, Lock, Phone, ShieldCheck, Shirt, 
  Snowflake, Sparkles, TreePine, Tv, Umbrella, Utensils, Waves, Wifi, Wine} from 'lucide-react';
import React, { useMemo, useState } from 'react'; 

const getAmenityIcon = (name: string, className = "w-5 h-5") => {
    if (!name) return <CheckCircle2 className={className} />;
  
    const lowerName = name.toLowerCase();
    
    if (lowerName.includes('wi-fi') || lowerName.includes('wifi') || lowerName.includes('internet')) return <Wifi className={className} />;
    if (lowerName.includes('tv') || lowerName.includes('television')) return <Tv className={className} />;
    if (lowerName.includes('pool') || lowerName.includes('swimming')) return <Waves className={className} />;
    if (lowerName.includes('beach')) return <Umbrella className={className} />;
    if (lowerName.includes('bath') || lowerName.includes('shower') || lowerName.includes('jacuzzi')) return <Bath className={className} />;
    if (lowerName.includes('laundry') || lowerName.includes('iron') || lowerName.includes('dry cleaning')) return <Shirt className={className} />;
    if (lowerName.includes('gym') || lowerName.includes('sport') || lowerName.includes('fitness') || lowerName.includes('tennis')) return <Dumbbell className={className} />;
    if (lowerName.includes('spa') || lowerName.includes('massage') || lowerName.includes('sauna')) return <Sparkles className={className} />;
    if (lowerName.includes('restaurant') || lowerName.includes('food') || lowerName.includes('dining') || lowerName.includes('breakfast')) return <Utensils className={className} />;
    if (lowerName.includes('coffee') || lowerName.includes('cafe')) return <Coffee className={className} />;
    if (lowerName.includes('bar') || lowerName.includes('lounge') || lowerName.includes('pub') || lowerName.includes('mini bar')) return <Wine className={className} />;
    if (lowerName.includes('bbq') || lowerName.includes('grill') || lowerName.includes('fireplace')) return <Flame className={className} />;
    if (lowerName.includes('parking') || lowerName.includes('car')) return <Car className={className} />;
    if (lowerName.includes('shuttle') || lowerName.includes('transfer') || lowerName.includes('bus')) return <Bus className={className} />;
    if (lowerName.includes('ac ') || lowerName.includes('air conditioning') || lowerName.includes('refrigerator')) return <Snowflake className={className} />;
    if (lowerName.includes('safe') || lowerName.includes('deposit box')) return <Lock className={className} />;
    if (lowerName.includes('phone') || lowerName.includes('telephone')) return <Phone className={className} />;
    if (lowerName.includes('room service') || lowerName.includes('concierge')) return <ConciergeBell className={className} />;
    if (lowerName.includes('24-hour') || lowerName.includes('24/7') || lowerName.includes('reception') || lowerName.includes('24h')) return <Clock className={className} />;
    if (lowerName.includes('luggage') || lowerName.includes('storage')) return <BaggageClaim className={className} />;
    if (lowerName.includes('security') || lowerName.includes('guard')) return <ShieldCheck className={className} />;
    if (lowerName.includes('cctv') || lowerName.includes('camera')) return <Cctv className={className} />;
    if (lowerName.includes('pet') || lowerName.includes('dog')) return <Dog className={className} />;
    if (lowerName.includes('business') || lowerName.includes('meeting') || lowerName.includes('desk')) return <Briefcase className={className} />;
    if (lowerName.includes('baby') || lowerName.includes('child') || lowerName.includes('kids')) return <Baby className={className} />;
    if (lowerName.includes('casino')) return <Dices className={className} />;
    if (lowerName.includes('game') || lowerName.includes('billiard')) return <Gamepad2 className={className} />;
    if (lowerName.includes('garden') || lowerName.includes('park') || lowerName.includes('nature') || lowerName.includes('terrace')) return <TreePine className={className} />;
  
    return <CheckCircle2 className={className} />;
};

export interface AmenityItem {
  id: number;
  name: string;
  stars: number;
  type: string;
  description: string | null;
}

interface AmenitiesSelectorProps {
  amenities: AmenityItem[];
  value: number[];
  onChange: (selectedIds: number[]) => void;
}

const CATEGORY_NAMES: Record<string, string> = {
  SPORT: 'Sport & Fitness',
  WELFARE: 'General & Welfare',
  RECREATIONAL: 'Recreation & Entertainment',
  ROOM: 'Room Amenities',
};

const INITIAL_ITEMS_LIMIT = 4; 

export function AmenitiesSelector({ amenities, value = [], onChange }: AmenitiesSelectorProps) {
  
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({});

  const categorizedAmenities = useMemo(() => {
    const grouped = amenities.reduce((acc, amenity) => {
      const type = amenity.type;
      if (!acc[type]) {
        acc[type] = {
          categoryId: type,
          categoryName: CATEGORY_NAMES[type] || type,
          items: [],
        };
      }
      acc[type].items.push(amenity);
      return acc;
    }, {} as Record<string, { categoryId: string; categoryName: string; items: AmenityItem[] }>);

    return Object.values(grouped);
  }, [amenities]);

  const handleToggle = (id: number) => {
    const newSelected = value.includes(id)
      ? value.filter((amenityId) => amenityId !== id)
      : [...value, id];
    
    onChange(newSelected);
  };

  const toggleCategoryExpand = (categoryId: string) => {
    setExpandedCategories(prev => ({
      ...prev,
      [categoryId]: !prev[categoryId] 
    }));
  };

  return (
    <div>
      
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800">Select Hotel Amenities</h2>
        <p className="text-gray-500 mt-2 text-sm">
          Choose the amenities available at your property from the categories below.
        </p>
      </div>

      <div className="space-y-10">
        {categorizedAmenities.map((category) => {
          const isExpanded = !!expandedCategories[category.categoryId];
          const hasMoreItems = category.items.length > INITIAL_ITEMS_LIMIT;
          
          const visibleItems = isExpanded 
            ? category.items 
            : category.items.slice(0, INITIAL_ITEMS_LIMIT);

          return (
            <section key={category.categoryId} className="space-y-4">
              
              <div className="flex items-center gap-2 border-b border-gray-100 pb-2">
                {/* تغییر رنگ خط کناری هدر دسته‌بندی به سبز */}
                <div className="w-2 h-6 bg-blue-500 rounded-full"></div>
                <h3 className="text-lg font-semibold text-gray-700">
                  {category.categoryName}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {visibleItems.map((amenity) => ( 
                  <label
                    key={amenity.id}
                    className="
                      group relative flex items-center gap-3 p-4 rounded-xl cursor-pointer 
                      border-2 border-gray-100 bg-white 
                      transition-all duration-200 ease-in-out
                      hover:border-blue-200 hover:bg-blue-50/30
                      has-[:checked]:border-blue-80 has-[:checked]:bg-blue-0 has-[:checked]:shadow-sm
                    "
                  >
                    <input 
                      type="checkbox" 
                      name={`amenity-${amenity.id}`}
                      checked={value.includes(amenity.id)} 
                      value={amenity.id}
                      onChange={() => handleToggle(amenity.id)}
                      className="peer sr-only"
                    />
                    
                    <div className="
                      flex items-center justify-center w-6 h-6 shrink-0 rounded-md border-2 border-gray-300 bg-white
                      transition-colors duration-200
                       peer-checked:bg-blue-400
                      group-hover
                    ">
                      <svg 
                        className="w-4 h-4 text-white opacity-0 peer-checked:opacity-100 transition-opacity duration-200" 
                        fill="none" 
                        viewBox="0 0 24 24" 
                        stroke="currentColor" 
                        strokeWidth={3}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>

                    {/* تغییر رنگ متن در حالت انتخاب به سبز */}
                    <div className="flex items-center gap-2 text-gray-600 transition-colors">
                      {/* رنگ آیکون همون سبز (emerald-600) موند */}
                      <span className="opacity-70 peer-checked:opacity-100 text-emerald-600 flex shrink-0">
                        {getAmenityIcon(amenity.name, "w-5 h-5")}
                      </span>
                      <span className="text-sm font-medium select-none">
                        {amenity.name}
                      </span>
                    </div>
                  </label>
                ))}
              </div>

              {hasMoreItems && (
                <div className="flex justify-start mt-2">
                  <button
                    type="button"
                    onClick={() => toggleCategoryExpand(category.categoryId)}
                    className="flex items-center gap-1 text-sm font-medium text-blue-800 hover:text-blue-700 transition-colors py-1 px-2 rounded-md hover:bg-blue-200"
                  >
                    {isExpanded ? (
                      <>
                        <span>Show Less</span>
                        <ChevronUp className="w-4 h-4" />
                      </>
                    ) : (
                      <>
                        <span>Show More ({category.items.length - INITIAL_ITEMS_LIMIT} more)</span>
                        <ChevronDown className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
