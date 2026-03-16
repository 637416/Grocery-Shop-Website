import { toast } from 'react-toastify';

// Custom toast configurations
const toastConfig = {
  position: "top-right",
  autoClose: 4000,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
  progress: undefined,
  theme: "light",
  style: {
    borderRadius: '12px',
    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
    fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
    fontSize: '14px',
    fontWeight: '500'
  }
};

// Success toast
export const showSuccess = (message) => {
  toast.success(message, {
    ...toastConfig,
    style: {
      ...toastConfig.style,
      background: 'linear-gradient(135deg, #059669 0%, #047857 100%)',
      color: '#ffffff'
    }
  });
};

// Error toast
export const showError = (message) => {
  toast.error(message, {
    ...toastConfig,
    style: {
      ...toastConfig.style,
      background: 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)',
      color: '#ffffff'
    }
  });
};

// Warning toast
export const showWarning = (message) => {
  toast.warning(message, {
    ...toastConfig,
    style: {
      ...toastConfig.style,
      background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
      color: '#ffffff'
    }
  });
};

// Info toast
export const showInfo = (message) => {
  toast.info(message, {
    ...toastConfig,
    style: {
      ...toastConfig.style,
      background: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)',
      color: '#ffffff'
    }
  });
};

// Loading toast
export const showLoading = (message = 'Loading...') => {
  return toast.loading(message, {
    ...toastConfig,
    autoClose: false,
    style: {
      ...toastConfig.style,
      background: 'linear-gradient(135deg, #6B7280 0%, #4B5563 100%)',
      color: '#ffffff'
    }
  });
};

// Update loading toast
export const updateToast = (toastId, type, message) => {
  const updateConfig = {
    ...toastConfig,
    render: message,
    type: type,
    isLoading: false
  };

  switch (type) {
    case 'success':
      updateConfig.style = {
        ...toastConfig.style,
        background: 'linear-gradient(135deg, #059669 0%, #047857 100%)',
        color: '#ffffff'
      };
      break;
    case 'error':
      updateConfig.style = {
        ...toastConfig.style,
        background: 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)',
        color: '#ffffff'
      };
      break;
    default:
      break;
  }

  toast.update(toastId, updateConfig);
};

// Dismiss all toasts
export const dismissAll = () => {
  toast.dismiss();
};