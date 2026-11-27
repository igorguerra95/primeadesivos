import React from 'react';
import { useStore } from '../context/StoreContext';
import { CheckCircle2 } from 'lucide-react';

export const Toast: React.FC = () => {
  const { toastMessage } = useStore();

  if (!toastMessage) return null;

  return (
    <div className="fixed top-20 right-4 sm:right-8 z-50 pointer-events-none max-w-sm">
      <div className="bg-[#121216] border border-[#F97316]/60 text-white py-3 px-4 rounded-lg shadow-2xl flex items-center gap-3">
        <CheckCircle2 className="w-4 h-4 text-[#F97316] shrink-0" />
        <span className="text-xs font-medium text-zinc-100 leading-snug">{toastMessage}</span>
      </div>
    </div>
  );
};
