'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

import { City } from '@/entities/hotel/model/types';
import { RegisterHostForm } from '@/features/auth/ui/registerHostForm';
import { HotelCreateForm } from '@/features/create-hotel/ui/CreateHotelForm';

// ✨ پراپ initialStep اضافه شد
interface RegisterHostClientProps {
  cities: City[];
  initialStep: 'register' | 'hotel';
   initialHostName?: string;
}

export default function RegisterHostClient({ cities, initialStep, initialHostName = '' }: RegisterHostClientProps) {
  const router = useRouter();
  const [isNavigating, setIsNavigating] = useState(false);
  
  // ✨ استیت مقدار اولیه‌اش رو از پراپ می‌گیره
  const [step, setStep] = useState<'register' | 'hotel'>(initialStep);

  const [isTransitioning, setIsTransitioning] = useState(false); 
    const [hostName, setHostName] = useState<string>(initialHostName); 
  

  const handleGoHome = () => {
    setIsNavigating(true);
    setTimeout(() => {
      router.push('/');
    }, 500);
  };

  const handleRegisterSuccess = (name: string) => {
    setIsTransitioning(true); 
    
    setTimeout(() => {
      setHostName(name);
      setStep('hotel');
      setIsTransitioning(false); 
    }, 500); 
  };

  return (
    <div 
      className={`fixed inset-0 z-[100] h-screen flex flex-col lg:flex-row bg-[#F8F8F7] transition-opacity duration-500 overflow-y-auto lg:overflow-hidden ${
        isNavigating ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* بخش تصویر */}
      <div className="absolute inset-0 z-0 lg:relative lg:w-3/5 lg:block">
        <Image
          src="/heroregister.webp"
          alt="Beautiful villa with a pool"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50 lg:hidden"></div>
        <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-[#F8F8F7]"></div>
        
        {/* متون روی تصویر */}
        <div className="hidden lg:block absolute bottom-[15%] left-16 max-w-lg z-10">
          <div className="mb-6">
            <button
              onClick={handleGoHome}
              className="group flex items-center gap-2 px-5 py-2 rounded-full bg-[#0A58CA] text-white hover:bg-blue-700 transition-all duration-300 font-medium shadow-lg w-fit"
            >
              <svg className="w-4 h-4 transform transition-transform duration-300 group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M7 16l-4-4m0 0l4-4m-4 4h18"></path>
              </svg>
              <span className="text-[14px] tracking-wide">Back to Home</span>
            </button>
          </div>
          
            <div className={`text-white/95 max-w-md transition-opacity duration-500 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}>
            {step === 'register' ? (
              <>
                <div className="flex items-center gap-3 mb-4">
                 
                </div>
              
                <p className="font-light tracking-wider text-white/90 text-2xl leading-relaxed border-l border-white/20 pl-4">
                  Turn your extra space into extra income. Millions of hosts are already earning.
                </p>
              </>
            ) : (
              <>
                <div className="flex items-center gap-3 mb-4">
                
                </div>
                <h2 className="font-light tracking-wide text-white text-2xl lg:text-3xl leading-tight mb-5">
                  Welcome aboard,
                  <span className="font-semibold">{hostName || 'Host'}</span>.
                </h2>
                <p className="font-light tracking-wider text-white/70 text-base leading-relaxed border-l border-white/20 pl-4">
                  Let craft your first property listing. Tell us a bit about your hotel to begin your journey.
                </p>
              </>
            )}
          </div>
        </div>
      </div>

      {/* بخش فرم */}
      <div className="relative z-10 w-full lg:w-2/5 flex items-center justify-center p-5 lg:p-8">
        <div 
          className={`w-full max-w-[350px] lg:max-w-[440px] bg-white/95 lg:bg-transparent backdrop-blur-md lg:backdrop-blur-none p-6 lg:p-0 rounded-3xl lg:rounded-none shadow-2xl lg:shadow-none transition-all duration-500 transform ${
            isTransitioning ? 'scale-95 opacity-0' : 'scale-100 opacity-100'
          }`}
        >
          
          {step === 'register' ? (
            <>
              <RegisterHostForm onSuccess={handleRegisterSuccess} />
              <p className="text-center text-sm lg:-mt-6 text-gray-600">
                Already have a host account?{' '}
                <Link href="/sign-in" className="text-[#0A58CA] font-semibold hover:underline">
                  Sign in
                </Link>
              </p>
            </>
          ) : (
             <div className="w-full animate-[scaleIn_0.5s_ease-out]">
               <HotelCreateForm cities={cities} />
             </div>
          )}

          <div className="mt-5 flex justify-center lg:hidden">
            <button
              onClick={handleGoHome}
              className="group flex items-center gap-1.5 text-gray-500 hover:text-[#0A58CA] transition-colors duration-300 font-medium"
            >
              <svg className="w-4 h-4 transform transition-transform duration-300 group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M7 16l-4-4m0 0l4-4m-4 4h18"></path>
              </svg>
              <span className="text-[13px] tracking-wide">Back to Home</span>
            </button>
          </div>

        </div>
      </div>

      <style jsx global>{`
        @keyframes scaleIn {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
