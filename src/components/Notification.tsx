import React, { useEffect } from 'react';
import { IoCheckmarkCircle, IoAlertCircle, IoInformationCircle, IoClose } from 'react-icons/io5';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  text: string;
}

interface NotificationProps {
  toasts: ToastMessage[];
  removeToast: (id: string) => void;
}

export const Notification: React.FC<NotificationProps> = ({ toasts, removeToast }) => {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3 max-w-sm w-full">
      {toasts.map((toast) => {
        const { id, type, text } = toast;
        
        let bgColor = 'bg-white dark:bg-slate-900 border-emerald-500';
        let textClr = 'text-slate-800 dark:text-slate-100';
        let Icon = IoCheckmarkCircle;
        let iconColor = 'text-emerald-500';

        if (type === 'error') {
          bgColor = 'bg-white dark:bg-slate-900 border-rose-500';
          Icon = IoAlertCircle;
          iconColor = 'text-rose-500';
        } else if (type === 'info') {
          bgColor = 'bg-white dark:bg-slate-900 border-indigo-500';
          Icon = IoInformationCircle;
          iconColor = 'text-indigo-500';
        }

        return (
          <ToastItem
            key={id}
            id={id}
            text={text}
            bgColor={bgColor}
            textClr={textClr}
            Icon={Icon}
            iconColor={iconColor}
            onClose={() => removeToast(id)}
          />
        );
      })}
    </div>
  );
};

interface ToastItemProps {
  id: string;
  text: string;
  bgColor: string;
  textClr: string;
  Icon: React.ComponentType<{ className?: string }>;
  iconColor: string;
  onClose: () => void;
}

const ToastItem: React.FC<ToastItemProps> = ({ text, bgColor, textClr, Icon, iconColor, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`flex items-start p-4 rounded-xl shadow-xl border-l-4 translate-x-0 transition-transform duration-300 ${bgColor} ${textClr} hover:scale-102 duration-200`}>
      <div className="flex-shrink-0 mr-3 mt-0.5">
        <Icon className={`w-5 h-5 ${iconColor}`} />
      </div>
      <div className="flex-1 text-sm font-medium pr-2">
        {text}
      </div>
      <button 
        onClick={onClose}
        className="flex-shrink-0 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
      >
        <IoClose className="w-4 h-4" />
      </button>
    </div>
  );
};
