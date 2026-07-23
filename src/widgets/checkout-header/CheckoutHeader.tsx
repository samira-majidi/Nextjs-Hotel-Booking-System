import { CheckCircle, ShieldCheck } from 'lucide-react';

import Logo from '@/shared/ui/Logo';

// ۱. تعریف دقیق تایپ‌ها
interface StepProps {
  number: number;
  title: string;
  active?: boolean; // علامت سوال یعنی پاس دادن این پراپ اختیاریه
  done?: boolean;
}

// ۲. جایگزین کردن StepProps به جای any
const Step = ({ number, title, active = false, done = false }: StepProps) => (
  <div className="flex items-center gap-2.5">
    {done ? (
      <CheckCircle className="w-6 h-6 text-blue-600" />
    ) : (
      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold ${active ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
        {number}
      </div>
    )}
    <span className={`font-semibold ${active ? 'text-gray-900' : 'text-gray-500'}`}>{title}</span>
  </div>
);

// خط جداکننده بین مراحل
const Separator = () => <div className="w-12 h-px bg-gray-300 mx-4" />;

// کامپوننت هدر صفحه
export default function CheckoutHeader() {
  return (
    <header className="pt-4 pb-2 bg-transparent">
      <div className="max-w-[1400px] mx-auto px-8"> 
        <div className="flex justify-between items-center h-10">
          <div className="w-36 h-38 pt-4 rounded-lg"><Logo/></div>
          <div className="hidden lg:flex items-center justify-center flex-1 mx-5">
            <Step number={1} title="Select Hotel" done />
            <Separator />
            <Step number={2} title="Guest Details" done />
            <Separator />
            <Step number={3} title="Payment" active />
          </div>
          <div className="flex items-center gap-3 text-gray-700 w-45 justify-end animate-pulse">
             <ShieldCheck className="w-7 h-7 text-blue-600" />
            <div className="text-left">
              <p className="text-sm font-bold text-gray-800">Secure Booking</p>
              <p className="text-xs text-gray-500">256-bit SSL encrypted</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
